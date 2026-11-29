import React, { useState, useEffect } from 'react';
import {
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
  CheckCircle,
  Edit3,
  Plus,
  Trash2,
  Loader2,
  Inbox,
} from 'lucide-react';
import { apiClient, type ApiResponse } from '../api/client';
import { useAuth } from '../context/AuthContext';
import type { OrganizerProfileDetail } from '../types/trek';

interface OrganizerBusinessPageProps {
  organizerId?: string | null;
  onSelectTrek?: (trekId: string) => void;
  onOpenInbox?: () => void;
}

export const OrganizerBusinessPage: React.FC<OrganizerBusinessPageProps> = ({
  organizerId,
  onSelectTrek,
  onOpenInbox,
}) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [organizer, setOrganizer] = useState<OrganizerProfileDetail | null>(null);
  const [activeTab, setActiveTab] = useState<'PACKAGES' | 'GUIDES' | 'GEAR' | 'CERTS' | 'EDIT'>('PACKAGES');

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
      console.error('Failed to load organizer business profile:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [organizerId, user?.userId]);

  const isOwner = user?.role === 'ORGANIZER' && organizer && user.userId === organizer.ownerUserId;

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      await apiClient.post('/organizers', formData);
      setMessage({ type: 'success', text: 'Agency business profile updated successfully!' });
      await fetchProfile();
      setActiveTab('PACKAGES');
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
    if (!confirm('Remove this certified mountain guide?')) return;
    try {
      await apiClient.delete(`/organizers/me/guides/${guideId}`);
      await fetchProfile();
    } catch (err) {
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
    } catch (err) {
      alert('Failed to delete gear.');
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-surface-400">
        <Loader2 className="w-10 h-10 animate-spin text-amber-500 mb-3" />
        <p className="text-sm font-medium">Loading agency business profile...</p>
      </div>
    );
  }

  if (!organizer) {
    return (
      <div className="text-center py-24 text-surface-400">
        <p>Agency profile not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-8 animate-fade-in">
      {/* 1. Header Banner & Business Identity Card */}
      <div className="rounded-3xl bg-surface-900 border border-surface-800 overflow-hidden shadow-2xl relative">
        <div className="relative h-48 md:h-64 w-full overflow-hidden bg-gradient-to-r from-surface-950 via-amber-950 to-surface-950">
          <img
            src={
              organizer.bannerUrl ||
              'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80'
            }
            alt={organizer.organizerName}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-900 via-transparent to-transparent" />
        </div>

        <div className="px-6 md:px-8 pb-6 -mt-16 md:-mt-20 relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-5">
            <div className="flex flex-col md:flex-row items-start md:items-end gap-5">
              {/* Agency Crest Logo */}
              <div className="relative group">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-surface-800 border-4 border-amber-500/40 shadow-xl overflow-hidden flex items-center justify-center">
                  {organizer.logoUrl ? (
                    <img
                      src={organizer.logoUrl}
                      alt={organizer.organizerName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Compass className="w-12 h-12 text-amber-400" />
                  )}
                </div>
                <div className="absolute -bottom-1 -right-1 bg-emerald-600 text-white p-1 rounded-full border-2 border-surface-900 shadow" title="IMF & Govt Verified Agency">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </div>

              {/* Name, Tagline, License */}
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                    {organizer.organizerName}
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    IMF & GOVT VERIFIED AGENCY
                  </span>
                </div>

                {organizer.tagline && (
                  <p className="text-xs md:text-sm font-medium text-amber-300 mt-1">
                    {organizer.tagline}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4 text-xs text-surface-400 mt-2">
                  {organizer.location && (
                    <span className="flex items-center gap-1 text-surface-300">
                      <Mountain className="w-3.5 h-3.5 text-amber-400" />
                      HQ: {organizer.location}
                    </span>
                  )}
                  {organizer.licenseNumber && (
                    <span className="flex items-center gap-1 font-mono text-amber-300">
                      <Award className="w-3.5 h-3.5 text-amber-400" />
                      Reg #{organizer.licenseNumber}
                    </span>
                  )}
                  {organizer.websiteUrl && (
                    <a
                      href={organizer.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 text-brand-400 hover:underline"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      Website ↗
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Action Buttons for Owner */}
            {isOwner && onOpenInbox && (
              <button
                onClick={onOpenInbox}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold shadow-lg shadow-amber-950 transition"
              >
                <Inbox className="w-4 h-4" />
                <span>Squad Inquiries Inbox</span>
              </button>
            )}
          </div>

          {/* Trust Metric Counters */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-6 border-t border-surface-800/80">
            <div className="p-3 rounded-xl bg-surface-800/60 border border-surface-700/60 text-center">
              <div className="flex items-center justify-center gap-1 text-amber-400 font-bold text-lg">
                <Star className="w-4 h-4 fill-amber-400" />
                {organizer.rating?.toFixed(1) || '4.9'}
              </div>
              <span className="text-[10px] text-surface-400 uppercase tracking-wider font-bold">
                {organizer.reviewCount || 0} Verified Reviews
              </span>
            </div>

            <div className="p-3 rounded-xl bg-surface-800/60 border border-surface-700/60 text-center">
              <div className="text-white font-bold text-lg">
                {organizer.successfulSummits || 0}+
              </div>
              <span className="text-[10px] text-surface-400 uppercase tracking-wider font-bold">
                Summits Led
              </span>
            </div>

            <div className="p-3 rounded-xl bg-surface-800/60 border border-surface-700/60 text-center">
              <div className="text-white font-bold text-lg">
                {organizer.yearsInOperation || 1}+ Yrs
              </div>
              <span className="text-[10px] text-surface-400 uppercase tracking-wider font-bold">
                Alpine Operations
              </span>
            </div>

            <div className="p-3 rounded-xl bg-surface-800/60 border border-surface-700/60 text-center">
              <div className="text-emerald-400 font-bold text-lg flex items-center justify-center gap-1">
                <ShieldCheck className="w-4 h-4" />
                Certified
              </div>
              <span className="text-[10px] text-surface-400 uppercase tracking-wider font-bold">
                IMF Recognized
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-surface-800">
        <button
          onClick={() => setActiveTab('PACKAGES')}
          className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all flex items-center gap-2 border-b-2 ${
            activeTab === 'PACKAGES'
              ? 'border-amber-500 text-amber-400 bg-surface-800/50'
              : 'border-transparent text-surface-400 hover:text-white'
          }`}
        >
          <Mountain className="w-3.5 h-3.5" />
          ACTIVE PACKAGES ({organizer.activeTreks?.length || 0})
        </button>

        <button
          onClick={() => setActiveTab('GUIDES')}
          className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all flex items-center gap-2 border-b-2 ${
            activeTab === 'GUIDES'
              ? 'border-amber-500 text-amber-400 bg-surface-800/50'
              : 'border-transparent text-surface-400 hover:text-white'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          CERTIFIED GUIDES ({organizer.guides?.length || 0})
        </button>

        <button
          onClick={() => setActiveTab('GEAR')}
          className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all flex items-center gap-2 border-b-2 ${
            activeTab === 'GEAR'
              ? 'border-amber-500 text-amber-400 bg-surface-800/50'
              : 'border-transparent text-surface-400 hover:text-white'
          }`}
        >
          <Tent className="w-3.5 h-3.5" />
          SAFETY FLEET & GEAR ({organizer.gearItems?.length || 0})
        </button>

        <button
          onClick={() => setActiveTab('CERTS')}
          className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all flex items-center gap-2 border-b-2 ${
            activeTab === 'CERTS'
              ? 'border-amber-500 text-amber-400 bg-surface-800/50'
              : 'border-transparent text-surface-400 hover:text-white'
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          ACCREDITATIONS ({organizer.certifications?.length || 0})
        </button>

        {isOwner && (
          <button
            onClick={() => setActiveTab('EDIT')}
            className={`ml-auto px-4 py-2.5 text-xs font-bold rounded-t-xl transition-all flex items-center gap-2 border-b-2 ${
              activeTab === 'EDIT'
                ? 'border-amber-500 text-amber-400 bg-surface-800/50'
                : 'border-transparent text-surface-400 hover:text-white'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            EDIT AGENCY
          </button>
        )}
      </div>

      {/* 3. Tab Contents */}
      <div>
        {activeTab === 'PACKAGES' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {organizer.activeTreks && organizer.activeTreks.length > 0 ? (
              organizer.activeTreks.map((trek) => (
                <div
                  key={trek.id}
                  className="p-5 rounded-2xl bg-surface-900 border border-surface-800 hover:border-amber-500/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-400">
                        {trek.difficulty}
                      </span>
                      <span className="text-xs text-surface-400">{trek.durationDays} Days</span>
                    </div>
                    <h3 className="text-base font-bold text-white">{trek.title}</h3>
                    <p className="text-xs text-surface-400 mt-0.5">{trek.destination}</p>
                    {trek.description && (
                      <p className="text-xs text-surface-300 mt-2 line-clamp-2">
                        {trek.description}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-surface-800">
                    <div>
                      <span className="text-[10px] text-surface-400 block uppercase">Starting from</span>
                      <span className="text-sm font-black text-emerald-400">
                        ₹{trek.startingPrice?.toLocaleString()}
                      </span>
                    </div>
                    {onSelectTrek && (
                      <button
                        onClick={() => onSelectTrek(trek.id)}
                        className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white transition shadow"
                      >
                        View Departures
                      </button>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-surface-400 py-12 text-center col-span-2">
                No active departures published yet.
              </p>
            )}
          </div>
        )}

        {activeTab === 'GUIDES' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {organizer.guides?.map((guide) => (
                <div
                  key={guide.id}
                  className="p-4 rounded-2xl bg-surface-900 border border-surface-800 text-center flex flex-col items-center relative group"
                >
                  {isOwner && (
                    <button
                      onClick={() => handleDeleteGuide(guide.id)}
                      className="absolute top-2 right-2 text-surface-500 hover:text-red-400 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <div className="w-20 h-20 rounded-full overflow-hidden mb-3 border-2 border-amber-500/40">
                    <img
                      src={guide.photoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'}
                      alt={guide.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="text-sm font-bold text-white">{guide.name}</h4>
                  <span className="text-xs text-amber-400 font-medium">{guide.roleTitle}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-surface-800 text-surface-300 mt-2">
                    {guide.experienceYears}+ Yrs Alpine Exp
                  </span>
                  {guide.certificationDetails && (
                    <p className="text-[11px] text-surface-400 mt-2 line-clamp-2">
                      {guide.certificationDetails}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {isOwner && (
              <form onSubmit={handleAddGuide} className="p-4 rounded-2xl bg-surface-950/60 border border-surface-800">
                <h4 className="text-xs font-bold text-amber-400 uppercase mb-3 flex items-center gap-1.5">
                  <Plus className="w-3.5 h-3.5" /> Add Guide to Team
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <input
                    type="text"
                    placeholder="Guide Full Name"
                    value={newGuide.name}
                    onChange={(e) => setNewGuide({ ...newGuide, name: e.target.value })}
                    className="bg-surface-800 border border-surface-700 rounded-lg p-2 text-white"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Role (e.g. Chief Expedition Leader)"
                    value={newGuide.roleTitle}
                    onChange={(e) => setNewGuide({ ...newGuide, roleTitle: e.target.value })}
                    className="bg-surface-800 border border-surface-700 rounded-lg p-2 text-white"
                  />
                  <input
                    type="text"
                    placeholder="Certification (e.g. Advance Mountaineering NIM / WFR)"
                    value={newGuide.certificationDetails}
                    onChange={(e) => setNewGuide({ ...newGuide, certificationDetails: e.target.value })}
                    className="bg-surface-800 border border-surface-700 rounded-lg p-2 text-white"
                  />
                  <input
                    type="number"
                    placeholder="Years Exp"
                    value={newGuide.experienceYears}
                    onChange={(e) => setNewGuide({ ...newGuide, experienceYears: parseInt(e.target.value) || 1 })}
                    className="bg-surface-800 border border-surface-700 rounded-lg p-2 text-white"
                  />
                </div>
                <button type="submit" className="mt-3 px-4 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-bold">
                  Save Guide
                </button>
              </form>
            )}
          </div>
        )}

        {activeTab === 'GEAR' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {organizer.gearItems?.map((gear) => (
                <div
                  key={gear.id}
                  className="p-4 rounded-xl bg-surface-900 border border-surface-800 flex items-start justify-between gap-3 relative"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-surface-800 text-amber-400 mt-0.5">
                      {gear.category === 'SHELTER' ? <Tent className="w-4 h-4" /> : <HeartPulse className="w-4 h-4 text-rose-400" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-bold text-white">{gear.gearName}</h4>
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          INCLUDED
                        </span>
                      </div>
                      {gear.description && (
                        <p className="text-xs text-surface-400 mt-1">{gear.description}</p>
                      )}
                    </div>
                  </div>
                  {isOwner && (
                    <button onClick={() => handleDeleteGear(gear.id)} className="text-surface-500 hover:text-red-400 p-1">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {isOwner && (
              <form onSubmit={handleAddGear} className="p-4 rounded-2xl bg-surface-950/60 border border-surface-800">
                <h4 className="text-xs font-bold text-amber-400 uppercase mb-3 flex items-center gap-1.5">
                  <Plus className="w-3.5 h-3.5" /> Add Equipment to Fleet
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
                    placeholder="Description & specs"
                    value={newGear.description}
                    onChange={(e) => setNewGear({ ...newGear, description: e.target.value })}
                    className="bg-surface-800 border border-surface-700 rounded-lg p-2 text-white md:col-span-3"
                  />
                </div>
                <button type="submit" className="mt-3 px-4 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-bold">
                  Save Equipment
                </button>
              </form>
            )}
          </div>
        )}

        {activeTab === 'CERTS' && (
          <div className="space-y-4">
            <div className="space-y-3">
              {organizer.certifications?.map((c) => (
                <div key={c.id} className="p-4 rounded-xl bg-surface-900 border border-surface-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-amber-400" />
                    <div>
                      <h4 className="text-xs font-bold text-white">{c.name}</h4>
                      <span className="text-[11px] text-surface-400">{c.issuingBody} • Accredited {c.issuedYear || 'Active'}</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> VERIFIED
                  </span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-surface-950/60 border border-surface-800 text-xs">
              <h4 className="font-bold text-white uppercase mb-2">Agency Emergency Line & Direct Booking</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-surface-300">
                {organizer.contactPhone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-amber-400" />
                    <span>Helpline: <strong className="text-white">{organizer.contactPhone}</strong></span>
                  </div>
                )}
                {organizer.contactEmail && (
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-amber-400" />
                    <span>Email: <strong className="text-white">{organizer.contactEmail}</strong></span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {isOwner && activeTab === 'EDIT' && (
          <form onSubmit={handleUpdateProfile} className="space-y-4 bg-surface-900 p-6 rounded-2xl border border-surface-800">
            {message && (
              <div className={`p-3 rounded-lg text-xs font-semibold ${message.type === 'success' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'}`}>
                {message.text}
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-surface-400 mb-1">Agency Name</label>
                <input
                  type="text"
                  value={formData.organizerName}
                  onChange={(e) => setFormData({ ...formData, organizerName: e.target.value })}
                  className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2 text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-surface-400 mb-1">Tagline</label>
                <input
                  type="text"
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2 text-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-surface-400 mb-1">Agency Ethos & Safety Standards</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2 text-white"
                />
              </div>
              <div>
                <label className="block text-surface-400 mb-1">Headquarters / Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2 text-white"
                />
              </div>
              <div>
                <label className="block text-surface-400 mb-1">Government License Number</label>
                <input
                  type="text"
                  value={formData.licenseNumber}
                  onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                  className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2 text-white"
                />
              </div>
              <div>
                <label className="block text-surface-400 mb-1">Emergency Phone</label>
                <input
                  type="text"
                  value={formData.contactPhone}
                  onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                  className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2 text-white"
                />
              </div>
              <div>
                <label className="block text-surface-400 mb-1">Contact Email</label>
                <input
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                  className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2 text-white"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-surface-800">
              <button type="submit" disabled={saving} className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-bold shadow flex items-center gap-1.5">
                {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Save Changes
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
