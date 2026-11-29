import React, { useState, useEffect } from 'react';
import {
  Mountain,
  MapPin,
  Calendar,
  Plus,
  Trash2,
  Edit3,
  Loader2,
  X,
  ShieldCheck,
  Camera,
} from 'lucide-react';
import { apiClient, type ApiResponse } from '../api/client';
import { useAuth } from '../context/AuthContext';
import type { UserProfileData } from '../types/auth';

// Instagram Icon
const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

interface TrekkerLorePageProps {
  userId?: string | null; // If null, displays logged-in user
  onOpenEditProfile?: () => void;
  onExploreSquads?: () => void;
}

export const TrekkerLorePage: React.FC<TrekkerLorePageProps> = ({
  userId,
  onOpenEditProfile,
  onExploreSquads,
}) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState<boolean>(true);
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [addLoreModalOpen, setAddLoreModalOpen] = useState<boolean>(false);
  const [savingLore, setSavingLore] = useState<boolean>(false);

  // New Trek Lore Form State
  const [newLore, setNewLore] = useState({
    trekName: '',
    location: '',
    startDate: '',
    endDate: '',
    altitudeFt: 12500,
    highlightPhotoUrl: '',
    instagramUrl: '',
    description: '',
  });

  const isSelf = !userId || (user && user.userId === userId);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const endpoint = isSelf ? '/users/me/profile' : `/users/${userId}/profile`;
      const res = await apiClient.get<ApiResponse<UserProfileData>>(endpoint);
      if (res.data?.data) {
        setProfile(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load trekker lore profile:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [userId, user?.userId]);

  const handleCreateLore = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLore.trekName.trim()) return;
    setSavingLore(true);
    try {
      await apiClient.post('/users/me/trek-history', {
        ...newLore,
        startDate: newLore.startDate || null,
        endDate: newLore.endDate || null,
      });
      setNewLore({
        trekName: '',
        location: '',
        startDate: '',
        endDate: '',
        altitudeFt: 12500,
        highlightPhotoUrl: '',
        instagramUrl: '',
        description: '',
      });
      setAddLoreModalOpen(false);
      await fetchProfile();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to save trek lore.');
    } finally {
      setSavingLore(false);
    }
  };

  const handleDeleteLore = async (trekId: string) => {
    if (!confirm('Are you sure you want to delete this trek lore entry?')) return;
    try {
      await apiClient.delete(`/users/me/trek-history/${trekId}`);
      await fetchProfile();
    } catch (err) {
      alert('Failed to remove trek lore entry.');
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-surface-400">
        <Loader2 className="w-10 h-10 animate-spin text-brand-500 mb-3" />
        <p className="text-sm font-medium">Loading mountain lore book...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-24 text-surface-400">
        <p>Trekker profile not found.</p>
      </div>
    );
  }

  const experienceRingColor =
    profile.trekkingExperienceLevel === 'EXPERT'
      ? 'border-violet-500 shadow-violet-500/30'
      : profile.trekkingExperienceLevel === 'ADVANCED'
      ? 'border-brand-500 shadow-brand-500/30'
      : profile.trekkingExperienceLevel === 'INTERMEDIATE'
      ? 'border-amber-500 shadow-amber-500/30'
      : 'border-emerald-500 shadow-emerald-500/30';

  const highestAlt = profile.trekHistory?.reduce(
    (max, t) => Math.max(max, t.altitudeFt || 0),
    0
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-8 animate-fade-in">
      {/* 1. Header Mountain Banner & Identity Card */}
      <div className="rounded-3xl bg-surface-900 border border-surface-800 overflow-hidden shadow-2xl relative">
        {/* Cover Banner */}
        <div className="relative h-48 md:h-64 w-full overflow-hidden bg-gradient-to-r from-surface-950 via-brand-950 to-surface-950">
          <img
            src={
              profile.coverPhotoUrl ||
              'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80'
            }
            alt="Mountain Banner"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-900 via-transparent to-transparent" />
        </div>

        {/* Profile Identity Bar */}
        <div className="px-6 md:px-8 pb-6 -mt-16 md:-mt-20 relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-5">
            <div className="flex flex-col md:flex-row items-start md:items-end gap-5">
              {/* Avatar with Dynamic Experience Ring */}
              <div className="relative group">
                <div
                  className={`w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-surface-800 border-4 ${experienceRingColor} shadow-xl overflow-hidden`}
                >
                  <img
                    src={
                      profile.profilePhotoUrl ||
                      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
                    }
                    alt={profile.displayName}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Name, Bio, Location */}
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                    {profile.displayName || profile.email}
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-brand-500/15 text-brand-400 border border-brand-500/30">
                    {profile.trekkingExperienceLevel || 'INTERMEDIATE'} TREKKER
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-surface-400 mt-2">
                  {profile.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-400" />
                      {profile.location}
                    </span>
                  )}
                  {profile.occupation && (
                    <span className="flex items-center gap-1 text-surface-300">
                      • {profile.occupation}
                    </span>
                  )}
                  {profile.socialLinks && profile.socialLinks.length > 0 && (
                    <div className="flex items-center gap-2">
                      {profile.socialLinks.map((s, idx) => (
                        <a
                          key={idx}
                          href={s.url.startsWith('http') ? s.url : `https://${s.url}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-surface-400 hover:text-brand-400 transition"
                        >
                          <InstagramIcon className="w-3.5 h-3.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {profile.bio && (
                  <p className="text-xs md:text-sm text-surface-300 mt-2 max-w-2xl leading-relaxed">
                    "{profile.bio}"
                  </p>
                )}
              </div>
            </div>

            {/* Profile Action Buttons */}
            {isSelf && (
              <div className="flex items-center gap-2.5 self-stretch md:self-auto">
                {onOpenEditProfile && (
                  <button
                    onClick={onOpenEditProfile}
                    className="flex-1 md:flex-initial px-4 py-2 rounded-xl bg-surface-800 hover:bg-surface-750 border border-surface-700 text-xs font-bold text-surface-200 transition-all flex items-center justify-center gap-1.5 shadow"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Profile</span>
                  </button>
                )}
                <button
                  onClick={() => setAddLoreModalOpen(true)}
                  className="flex-1 md:flex-initial px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-lg shadow-brand-950 transition-all flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Log New Trek Lore</span>
                </button>
              </div>
            )}
          </div>

          {/* Quick Alpine Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-6 border-t border-surface-800/80">
            <div className="p-3 rounded-xl bg-surface-800/60 border border-surface-700/60 text-center">
              <div className="text-xl font-black text-white">
                {profile.trekHistory?.length || 0}
              </div>
              <span className="text-[10px] text-surface-400 font-bold uppercase tracking-wider">
                Summits Conquered
              </span>
            </div>

            <div className="p-3 rounded-xl bg-surface-800/60 border border-surface-700/60 text-center">
              <div className="text-xl font-black text-brand-400">
                {highestAlt ? `${highestAlt.toLocaleString()} ft` : '12,500 ft'}
              </div>
              <span className="text-[10px] text-surface-400 font-bold uppercase tracking-wider">
                Max Altitude
              </span>
            </div>

            <div className="p-3 rounded-xl bg-surface-800/60 border border-surface-700/60 text-center">
              <div className="text-xl font-black text-emerald-400">
                {profile.showcasePhotos?.length || 0} / 6
              </div>
              <span className="text-[10px] text-surface-400 font-bold uppercase tracking-wider">
                Summit Highlights
              </span>
            </div>

            <div className="p-3 rounded-xl bg-surface-800/60 border border-surface-700/60 text-center">
              <div className="text-xl font-black text-violet-400 flex items-center justify-center gap-1">
                <ShieldCheck className="w-4 h-4" />
                Verified
              </div>
              <span className="text-[10px] text-surface-400 font-bold uppercase tracking-wider">
                Companion Ready
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. CORE SECTION: "Conquered Treks & Trail Lores" (The Lore Book) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
              <Mountain className="w-5 h-5 text-brand-400" />
              Conquered Treks & Trail Lores
            </h2>
            <p className="text-xs text-surface-400">
              Personal logbook of summits: 1 highlight photo, trail lore story, and linked Instagram reels for authentic proof.
            </p>
          </div>
          {onExploreSquads && (
            <button
              onClick={onExploreSquads}
              className="px-3.5 py-1.5 rounded-lg bg-surface-800 hover:bg-surface-700 text-xs font-semibold text-brand-400 hover:text-brand-300 transition flex items-center gap-1.5"
            >
              <span>Find Companion Squads →</span>
            </button>
          )}
        </div>

        {profile.trekHistory && profile.trekHistory.length > 0 ? (
          <div className="space-y-4">
            {profile.trekHistory.map((trek) => (
              <div
                key={trek.id}
                className="group rounded-2xl bg-surface-900 border border-surface-800 hover:border-brand-500/50 p-5 transition-all shadow-md flex flex-col md:flex-row gap-5 relative overflow-hidden"
              >
                {/* 1 Highlight Photo */}
                <div className="w-full md:w-56 h-48 md:h-44 rounded-xl overflow-hidden bg-surface-950 shrink-0 relative border border-surface-800 shadow">
                  <img
                    src={
                      trek.highlightPhotoUrl ||
                      'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=800&q=80'
                    }
                    alt={trek.trekName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-black/60 text-white backdrop-blur-md">
                    {trek.altitudeFt ? `${trek.altitudeFt.toLocaleString()} ft` : 'Summit'}
                  </div>
                </div>

                {/* Lore Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-brand-300 transition-colors">
                          {trek.trekName}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-surface-400 mt-1">
                          {trek.location && (
                            <span className="flex items-center gap-1 text-surface-300 font-medium">
                              <MapPin className="w-3.5 h-3.5 text-brand-400" />
                              {trek.location}
                            </span>
                          )}
                          {(trek.startDate || trek.endDate) && (
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {trek.startDate || 'Trek date'}
                            </span>
                          )}
                        </div>
                      </div>

                      {isSelf && (
                        <button
                          onClick={() => handleDeleteLore(trek.id!)}
                          className="text-surface-500 hover:text-red-400 p-1.5 transition-colors"
                          title="Remove trek lore"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {trek.description && (
                      <p className="text-xs text-surface-300 mt-3 leading-relaxed whitespace-pre-line bg-surface-950/40 p-3 rounded-xl border border-surface-850">
                        "{trek.description}"
                      </p>
                    )}
                  </div>

                  {/* Zero-Cost Instagram Story Link */}
                  {trek.instagramUrl && (
                    <div className="mt-4 pt-3 border-t border-surface-800/80 flex items-center justify-between">
                      <a
                        href={trek.instagramUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-pink-600/20 via-purple-600/20 to-amber-600/20 text-pink-300 hover:text-white border border-pink-500/30 hover:border-pink-500/60 transition-all shadow-sm"
                      >
                        <InstagramIcon className="w-3.5 h-3.5 text-pink-400" />
                        <span>View Reel & Video Story on Instagram ↗</span>
                      </a>
                      <span className="text-[10px] text-surface-500">Zero Server Media Load</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-surface-900/60 border border-dashed border-surface-800 rounded-2xl">
            <Mountain className="w-10 h-10 text-surface-600 mx-auto mb-2" />
            <h4 className="text-sm font-bold text-white">No conquered trek lores logged yet</h4>
            <p className="text-xs text-surface-400 mt-1 max-w-sm mx-auto">
              Add your first mountain expedition with 1 highlight photo, personal story, and linked Instagram reel!
            </p>
            {isSelf && (
              <button
                onClick={() => setAddLoreModalOpen(true)}
                className="mt-4 px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold transition shadow"
              >
                Log Your First Trek
              </button>
            )}
          </div>
        )}
      </div>

      {/* 3. Curated 5–6 Summit Highlights Strip */}
      {profile.showcasePhotos && profile.showcasePhotos.length > 0 && (
        <div className="rounded-2xl bg-surface-900 border border-surface-800 p-6 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Camera className="w-4 h-4 text-brand-400" />
            Curated Summit Gallery (Top Highlights)
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {profile.showcasePhotos.map((photo) => (
              <div
                key={photo.id}
                className="aspect-square rounded-xl overflow-hidden bg-surface-950 border border-surface-800 relative group"
              >
                <img
                  src={photo.photoUrl}
                  alt={photo.caption || 'Summit Highlight'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                {photo.caption && (
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-2 flex items-end text-[10px] text-white">
                    {photo.caption}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Modal: Add New Trek Lore */}
      {addLoreModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-surface-900 border border-surface-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative">
            <button
              onClick={() => setAddLoreModalOpen(false)}
              className="absolute top-4 right-4 text-surface-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-1">
              <Mountain className="w-5 h-5 text-brand-400" />
              Log Conquered Mountain Lore
            </h3>
            <p className="text-xs text-surface-400 mb-4">
              Add 1 highlight photo, personal story, and Instagram reel to build your trek portfolio with zero cloud cost.
            </p>

            <form onSubmit={handleCreateLore} className="space-y-3 text-xs">
              <div>
                <label className="block text-surface-300 mb-1 font-medium">Trek Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Kedarkantha Winter Peak"
                  value={newLore.trekName}
                  onChange={(e) => setNewLore({ ...newLore, trekName: e.target.value })}
                  className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-surface-300 mb-1 font-medium">Location / State</label>
                  <input
                    type="text"
                    placeholder="e.g. Sankri, Uttarakhand"
                    value={newLore.location}
                    onChange={(e) => setNewLore({ ...newLore, location: e.target.value })}
                    className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-surface-300 mb-1 font-medium">Altitude (ft)</label>
                  <input
                    type="number"
                    placeholder="12500"
                    value={newLore.altitudeFt}
                    onChange={(e) => setNewLore({ ...newLore, altitudeFt: parseInt(e.target.value) || 0 })}
                    className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-surface-300 mb-1 font-medium">When Completed</label>
                <input
                  type="date"
                  value={newLore.startDate}
                  onChange={(e) => setNewLore({ ...newLore, startDate: e.target.value })}
                  className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-surface-300 mb-1 font-medium">1 Highlight Photo URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/... or Cloudinary URL"
                  value={newLore.highlightPhotoUrl}
                  onChange={(e) => setNewLore({ ...newLore, highlightPhotoUrl: e.target.value })}
                  className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-surface-300 mb-1 font-medium">Linked Instagram Reel / Post URL</label>
                <input
                  type="url"
                  placeholder="https://www.instagram.com/reel/..."
                  value={newLore.instagramUrl}
                  onChange={(e) => setNewLore({ ...newLore, instagramUrl: e.target.value })}
                  className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-surface-300 mb-1 font-medium">Personal Story / Lore</label>
                <textarea
                  rows={3}
                  placeholder="What was the summit push like? -5°C blizzard? Camping under the Milky Way?"
                  value={newLore.description}
                  onChange={(e) => setNewLore({ ...newLore, description: e.target.value })}
                  className="w-full bg-surface-800 border border-surface-700 rounded-lg p-2.5 text-white"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-surface-800">
                <button
                  type="button"
                  onClick={() => setAddLoreModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-surface-800 hover:bg-surface-750 text-surface-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingLore}
                  className="px-5 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold flex items-center gap-1.5 shadow"
                >
                  {savingLore && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Save Trek Lore
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
