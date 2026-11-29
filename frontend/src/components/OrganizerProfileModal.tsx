import React, { useState, useEffect } from 'react';
import {
  X,
  ShieldCheck,
  Award,
  Compass,
  Mountain,
  Phone,
  Mail,
  Globe,
  Star,
  Users,
  Tent,
  HeartPulse,
  Radio,
  CheckCircle,
  ExternalLink,
  Edit3,
  Plus,
  Trash2,
  Loader2,
} from 'lucide-react';
import { apiClient, type ApiResponse } from '../api/client';
import { useAuth } from '../context/AuthContext';
import type { OrganizerProfileDetail } from '../types/trek';

interface OrganizerProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  organizerId?: string; // If omitted, views currentUser's organizer profile
  onSelectTrek?: (trekId: string) => void;
}

export const OrganizerProfileModal: React.FC<OrganizerProfileModalProps> = ({
  isOpen,
  onClose,
  organizerId,
  onSelectTrek,
}) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [organizer, setOrganizer] = useState<OrganizerProfileDetail | null>(null);
  const [activeTab, setActiveTab] = useState<'TREKS' | 'GUIDES' | 'GEAR' | 'CERTS' | 'EDIT'>('TREKS');

  // Edit form state
  const [formData, setFormData] = useState({
    organizerName: '',
    tagline: '',
    description: '',
    location: '',
    websiteUrl: '',
    contactPhone: '',
    contactEmail: '',
    licenseNumber: '',
    bannerUrl: '',
    logoUrl: '',
    yearsInOperation: 1,
    successfulSummits: 0,
  });

  // New Guide form
  const [newGuide, setNewGuide] = useState({
    name: '',
    roleTitle: '',
    certificationDetails: '',
    experienceYears: 2,
    photoUrl: '',
  });

  // New Gear form
  const [newGear, setNewGear] = useState({
    gearName: '',
    category: 'SAFETY',
    description: '',
    isIncluded: true,
  });

  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchProfile = async () => {
    setLoading(true);
    setMessage(null);
    try {
      let res;
      if (organizerId) {
        res = await apiClient.get<ApiResponse<OrganizerProfileDetail>>(`/organizers/${organizerId}/public-profile`);
      } else {
        // Fetch current user's organizer profile
        const myOrgRes = await apiClient.get<ApiResponse<any>>('/organizers/me');
        if (myOrgRes.data?.data?.id) {
          res = await apiClient.get<ApiResponse<OrganizerProfileDetail>>(`/organizers/${myOrgRes.data.data.id}/public-profile`);
        }
      }

      if (res?.data?.data) {
        const data: OrganizerProfileDetail = res.data.data;
        setOrganizer(data);
        setFormData({
          organizerName: data.organizerName || '',
          tagline: data.tagline || '',
          description: data.description || '',
          location: data.location || '',
          websiteUrl: data.websiteUrl || '',
          contactPhone: data.contactPhone || '',
          contactEmail: data.contactEmail || '',
          licenseNumber: data.licenseNumber || '',
          bannerUrl: data.bannerUrl || '',
          logoUrl: data.logoUrl || '',
          yearsInOperation: data.yearsInOperation || 1,
          successfulSummits: data.successfulSummits || 0,
        });
      }
    } catch (err: any) {
      console.error('Failed to load organizer profile:', err);
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to load organizer profile' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchProfile();
      setActiveTab('TREKS');
    }
  }, [isOpen, organizerId]);

  if (!isOpen) return null;

  const isOwner = user?.role === 'ORGANIZER' && organizer && user.userId === organizer.ownerUserId;

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      await apiClient.post('/organizers', formData);
      setMessage({ type: 'success', text: 'Organizer profile successfully updated!' });
      await fetchProfile();
      setActiveTab('TREKS');
    } catch (err: any) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to save changes.' });
    } finally {
      setSaving(false);
    }
  };

  const handleAddGuide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuide.name.trim()) return;
    try {
      await apiClient.post('/organizers/me/guides', newGuide);
      setNewGuide({ name: '', roleTitle: '', certificationDetails: '', experienceYears: 2, photoUrl: '' });
      await fetchProfile();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to add guide.');
    }
  };

  const handleDeleteGuide = async (guideId: string) => {
    if (!confirm('Are you sure you want to remove this mountain guide?')) return;
    try {
      await apiClient.delete(`/organizers/me/guides/${guideId}`);
      await fetchProfile();
    } catch (err: any) {
      alert('Failed to delete guide.');
    }
  };

  const handleAddGear = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGear.gearName.trim()) return;
    try {
      await apiClient.post('/organizers/me/gear', newGear);
      setNewGear({ gearName: '', category: 'SAFETY', description: '', isIncluded: true });
      await fetchProfile();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to add gear.');
    }
  };

  const handleDeleteGear = async (gearId: string) => {
    if (!confirm('Remove this gear item from your fleet?')) return;
    try {
      await apiClient.delete(`/organizers/me/gear/${gearId}`);
      await fetchProfile();
    } catch (err: any) {
      alert('Failed to delete gear.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-surface-900 border border-surface-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 hover:bg-black/80 text-surface-300 hover:text-white transition-all shadow-md"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 text-surface-400">
            <Loader2 className="w-10 h-10 animate-spin text-brand-500 mb-3" />
            <p className="text-sm font-medium">Loading verified organizer profile...</p>
          </div>
        ) : organizer ? (
          <div className="flex-1 overflow-y-auto">
            {/* Header Banner */}
            <div className="relative h-48 md:h-60 w-full overflow-hidden bg-gradient-to-r from-surface-950 via-brand-950 to-surface-950">
              <img
                src={
                  organizer.bannerUrl ||
                  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80'
                }
                alt={organizer.organizerName}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-900 via-transparent to-transparent" />
            </div>

            {/* Profile Overview Card */}
            <div className="px-6 md:px-8 -mt-16 relative z-10">
              <div className="flex flex-col md:flex-row items-start md:items-end gap-5">
                {/* Logo with Shield */}
                <div className="relative group">
                  <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl bg-surface-800 border-4 border-surface-900 shadow-xl overflow-hidden flex items-center justify-center">
                    {organizer.logoUrl ? (
                      <img
                        src={organizer.logoUrl}
                        alt={organizer.organizerName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Compass className="w-12 h-12 text-brand-400" />
                    )}
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-emerald-600 text-white p-1 rounded-full border-2 border-surface-900 shadow" title="Govt & IMF Verified Agency">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                </div>

                {/* Name, Tagline & Location */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                      {organizer.organizerName}
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      VERIFIED AGENCY
                    </span>
                  </div>
                  {organizer.tagline && (
                    <p className="text-sm font-medium text-brand-300 mt-1">
                      {organizer.tagline}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-4 text-xs text-surface-400 mt-2">
                    {organizer.location && (
                      <span className="flex items-center gap-1">
                        <Mountain className="w-3.5 h-3.5 text-surface-400" />
                        {organizer.location}
                      </span>
                    )}
                    {organizer.licenseNumber && (
                      <span className="flex items-center gap-1 font-mono text-surface-300">
                        <Award className="w-3.5 h-3.5 text-brand-400" />
                        Reg: {organizer.licenseNumber}
                      </span>
                    )}
                    {organizer.websiteUrl && (
                      <a
                        href={organizer.websiteUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 text-brand-400 hover:text-brand-300 hover:underline"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        Official Site
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Trust Metric Counters */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
                <div className="p-3 rounded-xl bg-surface-800/80 border border-surface-700/60 text-center">
                  <div className="flex items-center justify-center gap-1 text-amber-400 font-bold text-lg">
                    <Star className="w-4 h-4 fill-amber-400" />
                    {organizer.rating?.toFixed(1) || '4.9'}
                  </div>
                  <span className="text-[11px] text-surface-400 uppercase tracking-wider">
                    {organizer.reviewCount || 0} Verified Reviews
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-surface-800/80 border border-surface-700/60 text-center">
                  <div className="text-white font-bold text-lg">
                    {organizer.successfulSummits || 0}+
                  </div>
                  <span className="text-[11px] text-surface-400 uppercase tracking-wider">
                    Successful Summits
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-surface-800/80 border border-surface-700/60 text-center">
                  <div className="text-white font-bold text-lg">
                    {organizer.yearsInOperation || 1}+ Yrs
                  </div>
                  <span className="text-[11px] text-surface-400 uppercase tracking-wider">
                    Alpine Experience
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-surface-800/80 border border-surface-700/60 text-center">
                  <div className="text-emerald-400 font-bold text-lg flex items-center justify-center gap-1">
                    <ShieldCheck className="w-4 h-4" />
                    IMF & Govt
                  </div>
                  <span className="text-[11px] text-surface-400 uppercase tracking-wider">
                    Certified Operator
                  </span>
                </div>
              </div>

              {/* Bio & Description */}
              {organizer.description && (
                <div className="mt-4 p-4 rounded-xl bg-surface-950/40 border border-surface-800 text-sm text-surface-300 leading-relaxed">
                  {organizer.description}
                </div>
              )}

              {/* Navigation Tabs */}
              <div className="flex items-center gap-1 mt-6 border-b border-surface-800">
                <button
                  onClick={() => setActiveTab('TREKS')}
                  className={`px-4 py-2.5 text-xs font-semibold rounded-t-lg transition-all flex items-center gap-2 border-b-2 ${
                    activeTab === 'TREKS'
                      ? 'border-brand-500 text-brand-400 bg-surface-800/40'
                      : 'border-transparent text-surface-400 hover:text-surface-200'
                  }`}
                >
                  <Mountain className="w-3.5 h-3.5" />
                  EXPEDITIONS ({organizer.activeTreks?.length || 0})
                </button>

                <button
                  onClick={() => setActiveTab('GUIDES')}
                  className={`px-4 py-2.5 text-xs font-semibold rounded-t-lg transition-all flex items-center gap-2 border-b-2 ${
                    activeTab === 'GUIDES'
                      ? 'border-brand-500 text-brand-400 bg-surface-800/40'
                      : 'border-transparent text-surface-400 hover:text-surface-200'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  GUIDE ROSTER ({organizer.guides?.length || 0})
                </button>

                <button
                  onClick={() => setActiveTab('GEAR')}
                  className={`px-4 py-2.5 text-xs font-semibold rounded-t-lg transition-all flex items-center gap-2 border-b-2 ${
                    activeTab === 'GEAR'
                      ? 'border-brand-500 text-brand-400 bg-surface-800/40'
                      : 'border-transparent text-surface-400 hover:text-surface-200'
                  }`}
                >
                  <Tent className="w-3.5 h-3.5" />
                  GEAR & FLEET ({organizer.gearItems?.length || 0})
                </button>

                <button
                  onClick={() => setActiveTab('CERTS')}
                  className={`px-4 py-2.5 text-xs font-semibold rounded-t-lg transition-all flex items-center gap-2 border-b-2 ${
                    activeTab === 'CERTS'
                      ? 'border-brand-500 text-brand-400 bg-surface-800/40'
                      : 'border-transparent text-surface-400 hover:text-surface-200'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  CREDENTIALS ({organizer.certifications?.length || 0})
                </button>

                {isOwner && (
                  <button
                    onClick={() => setActiveTab('EDIT')}
                    className={`ml-auto px-4 py-2.5 text-xs font-semibold rounded-t-lg transition-all flex items-center gap-2 border-b-2 ${
                      activeTab === 'EDIT'
                        ? 'border-brand-500 text-brand-400 bg-surface-800/40'
                        : 'border-transparent text-surface-400 hover:text-surface-200'
                    }`}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    EDIT AGENCY
                  </button>
                )}
              </div>

              {/* Tab Contents */}
              <div className="py-6">
                {/* 1. EXPEDITIONS TAB */}
                {activeTab === 'TREKS' && (
                  <div>
                    {organizer.activeTreks && organizer.activeTreks.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {organizer.activeTreks.map((trek) => (
                          <div
                            key={trek.id}
                            className="group p-4 rounded-xl bg-surface-800/60 border border-surface-700/60 hover:border-brand-500/50 transition-all flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-2">
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-500/15 text-brand-400">
                                  {trek.difficulty}
                                </span>
                                <span className="text-xs text-surface-400 flex items-center gap-1">
                                  <Mountain className="w-3 h-3" />
                                  {trek.durationDays} Days
                                </span>
                              </div>
                              <h4 className="text-base font-bold text-white group-hover:text-brand-300 transition-colors">
                                {trek.title}
                              </h4>
                              <p className="text-xs text-surface-400 mt-0.5">
                                Destination: <span className="text-surface-300">{trek.destination}</span>
                              </p>
                              {trek.description && (
                                <p className="text-xs text-surface-400 mt-2 line-clamp-2">
                                  {trek.description}
                                </p>
                              )}
                            </div>

                            <div className="flex items-center justify-between mt-4 pt-3 border-t border-surface-700/50">
                              <div>
                                <span className="text-[10px] text-surface-400 block uppercase">Starting from</span>
                                <span className="text-sm font-bold text-emerald-400">
                                  ₹{trek.startingPrice?.toLocaleString()}
                                </span>
                              </div>
                              {onSelectTrek && (
                                <button
                                  onClick={() => {
                                    onClose();
                                    onSelectTrek(trek.id);
                                  }}
                                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white shadow transition-all"
                                >
                                  View Departures
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 text-surface-400">
                        <Mountain className="w-10 h-10 mx-auto text-surface-600 mb-2" />
                        <p className="text-sm">No active public departures published yet.</p>
                      </div>
                    )}
                  </div>
                )}

                {/* 2. GUIDE ROSTER TAB */}
                {activeTab === 'GUIDES' && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                          Certified Alpine Guides & Medical Crew
                        </h3>
                        <p className="text-xs text-surface-400">
                          All departures are led by certified mountaineers and wilderness emergency responders.
                        </p>
                      </div>
                    </div>

                    {organizer.guides && organizer.guides.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {organizer.guides.map((guide) => (
                          <div
                            key={guide.id}
                            className="p-4 rounded-xl bg-surface-800/60 border border-surface-700/60 flex flex-col items-center text-center relative group"
                          >
                            {isOwner && (
                              <button
                                onClick={() => handleDeleteGuide(guide.id)}
                                className="absolute top-2 right-2 p-1 text-surface-500 hover:text-red-400 transition-colors"
                                title="Remove guide"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-brand-500/40 shadow-lg mb-3 bg-surface-900">
                              <img
                                src={
                                  guide.photoUrl ||
                                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
                                }
                                alt={guide.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <h4 className="text-sm font-bold text-white">{guide.name}</h4>
                            <span className="text-xs text-brand-400 font-medium mt-0.5">
                              {guide.roleTitle || 'Mountain Guide'}
                            </span>
                            <span className="px-2 py-0.5 rounded text-[10px] bg-surface-700/80 text-surface-300 mt-2">
                              {guide.experienceYears}+ Years Alpine Exp
                            </span>
                            {guide.certificationDetails && (
                              <p className="text-[11px] text-surface-400 mt-2 line-clamp-2">
                                {guide.certificationDetails}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 text-surface-400">
                        <Users className="w-10 h-10 mx-auto text-surface-600 mb-2" />
                        <p className="text-sm">No mountain guides listed yet.</p>
                      </div>
                    )}

                    {/* Inline Add Guide for Owner */}
                    {isOwner && (
                      <form onSubmit={handleAddGuide} className="mt-6 p-4 rounded-xl bg-surface-950/60 border border-surface-800">
                        <h4 className="text-xs font-bold text-brand-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                          <Plus className="w-3.5 h-3.5" /> Add Guide to Roster
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                          <input
                            type="text"
                            placeholder="Guide Full Name (e.g. Tenzing Negi)"
                            value={newGuide.name}
                            onChange={(e) => setNewGuide({ ...newGuide, name: e.target.value })}
                            className="bg-surface-800 border border-surface-700 rounded-lg p-2 text-white"
                            required
                          />
                          <input
                            type="text"
                            placeholder="Role (e.g. Lead Expedition Leader)"
                            value={newGuide.roleTitle}
                            onChange={(e) => setNewGuide({ ...newGuide, roleTitle: e.target.value })}
                            className="bg-surface-800 border border-surface-700 rounded-lg p-2 text-white"
                          />
                          <input
                            type="text"
                            placeholder="Certifications (e.g. AMC NIM / WFR NOLS)"
                            value={newGuide.certificationDetails}
                            onChange={(e) => setNewGuide({ ...newGuide, certificationDetails: e.target.value })}
                            className="bg-surface-800 border border-surface-700 rounded-lg p-2 text-white"
                          />
                          <input
                            type="number"
                            placeholder="Years Experience"
                            value={newGuide.experienceYears}
                            onChange={(e) => setNewGuide({ ...newGuide, experienceYears: parseInt(e.target.value) || 1 })}
                            className="bg-surface-800 border border-surface-700 rounded-lg p-2 text-white"
                          />
                          <input
                            type="url"
                            placeholder="Photo URL"
                            value={newGuide.photoUrl}
                            onChange={(e) => setNewGuide({ ...newGuide, photoUrl: e.target.value })}
                            className="bg-surface-800 border border-surface-700 rounded-lg p-2 text-white md:col-span-2"
                          />
                        </div>
                        <button
                          type="submit"
                          className="mt-3 px-4 py-1.5 bg-brand-600 hover:bg-brand-500 text-white rounded-lg text-xs font-bold transition-all"
                        >
                          Save Guide
                        </button>
                      </form>
                    )}
                  </div>
                )}

                {/* 3. GEAR & FLEET TAB */}
                {activeTab === 'GEAR' && (
                  <div>
                    <div className="mb-4">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                        Expedition Grade Gear & Fleet Safety
                      </h3>
                      <p className="text-xs text-surface-400">
                        Tested 4-season shelter, high-altitude oxygen supplies, and satellite SOS telemetry.
                      </p>
                    </div>

                    {organizer.gearItems && organizer.gearItems.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {organizer.gearItems.map((gear) => (
                          <div
                            key={gear.id}
                            className="p-3.5 rounded-xl bg-surface-800/60 border border-surface-700/60 flex items-start justify-between gap-3 relative group"
                          >
                            <div className="flex items-start gap-3">
                              <div className="p-2 rounded-lg bg-surface-900 border border-surface-700 text-brand-400 mt-0.5">
                                {gear.category === 'SHELTER' ? (
                                  <Tent className="w-4 h-4" />
                                ) : gear.category === 'SAFETY' ? (
                                  <HeartPulse className="w-4 h-4 text-rose-400" />
                                ) : (
                                  <Radio className="w-4 h-4 text-amber-400" />
                                )}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <h4 className="text-xs font-bold text-white">{gear.gearName}</h4>
                                  <span className="px-1.5 py-0.2 rounded text-[9px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                    INCLUDED
                                  </span>
                                </div>
                                {gear.description && (
                                  <p className="text-xs text-surface-400 mt-1 leading-relaxed">
                                    {gear.description}
                                  </p>
                                )}
                              </div>
                            </div>
                            {isOwner && (
                              <button
                                onClick={() => handleDeleteGear(gear.id)}
                                className="text-surface-500 hover:text-red-400 transition-colors p-1"
                                title="Remove gear item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 text-surface-400">
                        <Tent className="w-10 h-10 mx-auto text-surface-600 mb-2" />
                        <p className="text-sm">No gear listed yet.</p>
                      </div>
                    )}

                    {/* Inline Add Gear for Owner */}
                    {isOwner && (
                      <form onSubmit={handleAddGear} className="mt-6 p-4 rounded-xl bg-surface-950/60 border border-surface-800">
                        <h4 className="text-xs font-bold text-brand-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                          <Plus className="w-3.5 h-3.5" /> Add Gear to Fleet
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                          <input
                            type="text"
                            placeholder="Gear Name (e.g. North Face 4-Season Tents)"
                            value={newGear.gearName}
                            onChange={(e) => setNewGear({ ...newGear, gearName: e.target.value })}
                            className="bg-surface-800 border border-surface-700 rounded-lg p-2 text-white md:col-span-2"
                            required
                          />
                          <select
                            value={newGear.category}
                            onChange={(e) => setNewGear({ ...newGear, category: e.target.value })}
                            className="bg-surface-800 border border-surface-700 rounded-lg p-2 text-white"
                          >
                            <option value="SHELTER">SHELTER</option>
                            <option value="SAFETY">SAFETY</option>
                            <option value="TECHNICAL">TECHNICAL</option>
                            <option value="COOKING">COOKING</option>
                          </select>
                          <input
                            type="text"
                            placeholder="Description / Specs"
                            value={newGear.description}
                            onChange={(e) => setNewGear({ ...newGear, description: e.target.value })}
                            className="bg-surface-800 border border-surface-700 rounded-lg p-2 text-white md:col-span-3"
                          />
                        </div>
                        <button
                          type="submit"
                          className="mt-3 px-4 py-1.5 bg-brand-600 hover:bg-brand-500 text-white rounded-lg text-xs font-bold transition-all"
                        >
                          Save Gear Item
                        </button>
                      </form>
                    )}
                  </div>
                )}

                {/* 4. CREDENTIALS & CONTACT TAB */}
                {activeTab === 'CERTS' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
                        Government & Alpine Accreditations
                      </h3>
                      {organizer.certifications && organizer.certifications.length > 0 ? (
                        <div className="space-y-2.5">
                          {organizer.certifications.map((cert) => (
                            <div
                              key={cert.id}
                              className="p-3.5 rounded-xl bg-surface-800/60 border border-surface-700/60 flex items-center justify-between"
                            >
                              <div className="flex items-center gap-3">
                                <Award className="w-5 h-5 text-amber-400" />
                                <div>
                                  <h4 className="text-xs font-bold text-white">{cert.name}</h4>
                                  <span className="text-[11px] text-surface-400">
                                    {cert.issuingBody} • Accredited {cert.issuedYear || 'N/A'}
                                  </span>
                                </div>
                              </div>
                              <span className="px-2.5 py-1 rounded text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" />
                                ACTIVE
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-surface-400">No external certifications recorded.</p>
                      )}
                    </div>

                    {/* Official Contact Card */}
                    <div className="p-4 rounded-xl bg-surface-950/60 border border-surface-800">
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
                        Official Agency Inquiries & Helpline
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-surface-300">
                        {organizer.contactPhone && (
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-brand-400" />
                            <span>Emergency / Booking: <strong className="text-white">{organizer.contactPhone}</strong></span>
                          </div>
                        )}
                        {organizer.contactEmail && (
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-brand-400" />
                            <span>Official Email: <strong className="text-white">{organizer.contactEmail}</strong></span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. EDIT AGENCY PROFILE TAB (OWNER ONLY) */}
                {isOwner && activeTab === 'EDIT' && (
                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    {message && (
                      <div
                        className={`p-3 rounded-lg text-xs font-medium ${
                          message.type === 'success'
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            : 'bg-red-500/15 text-red-400 border border-red-500/30'
                        }`}
                      >
                        {message.text}
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="block text-surface-400 mb-1">Agency Name</label>
                        <input
                          type="text"
                          value={formData.organizerName}
                          onChange={(e) => setFormData({ ...formData, organizerName: e.target.value })}
                          className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-surface-400 mb-1">Tagline</label>
                        <input
                          type="text"
                          value={formData.tagline}
                          onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                          className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-surface-400 mb-1">Agency Bio & Safety Protocols</label>
                        <textarea
                          rows={3}
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-surface-400 mb-1">Headquarters / Location</label>
                        <input
                          type="text"
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-surface-400 mb-1">Official Website URL</label>
                        <input
                          type="url"
                          value={formData.websiteUrl}
                          onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                          className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-surface-400 mb-1">Helpline / Inquiry Phone</label>
                        <input
                          type="text"
                          value={formData.contactPhone}
                          onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                          className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-surface-400 mb-1">Official Contact Email</label>
                        <input
                          type="email"
                          value={formData.contactEmail}
                          onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                          className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-surface-400 mb-1">Tourism / IMF License Number</label>
                        <input
                          type="text"
                          value={formData.licenseNumber}
                          onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                          className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-surface-400 mb-1">Years Operating</label>
                          <input
                            type="number"
                            value={formData.yearsInOperation}
                            onChange={(e) => setFormData({ ...formData, yearsInOperation: parseInt(e.target.value) || 1 })}
                            className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-surface-400 mb-1">Summits Completed</label>
                          <input
                            type="number"
                            value={formData.successfulSummits}
                            onChange={(e) => setFormData({ ...formData, successfulSummits: parseInt(e.target.value) || 0 })}
                            className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                          />
                        </div>
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-surface-400 mb-1">Banner Image URL</label>
                        <input
                          type="url"
                          value={formData.bannerUrl}
                          onChange={(e) => setFormData({ ...formData, bannerUrl: e.target.value })}
                          className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-surface-400 mb-1">Logo URL</label>
                        <input
                          type="url"
                          value={formData.logoUrl}
                          onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                          className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-surface-800">
                      <button
                        type="button"
                        onClick={() => setActiveTab('TREKS')}
                        className="px-4 py-2 rounded-lg text-xs font-semibold bg-surface-800 hover:bg-surface-700 text-surface-300"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={saving}
                        className="px-5 py-2 rounded-lg text-xs font-bold bg-brand-600 hover:bg-brand-500 text-white shadow flex items-center gap-1.5"
                      >
                        {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                        Save Changes
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-24 text-surface-400">
            <p>Organizer profile not found.</p>
          </div>
        )}
      </div>
    </div>
  );
};
