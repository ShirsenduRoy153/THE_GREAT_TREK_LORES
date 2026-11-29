import React, { useEffect, useState } from 'react';
import {
  X,
  Plus,
  Trash2,
  Save,
  Check,
  Camera,
  Image as ImageIcon,
  Video,
  ExternalLink,
  MapPin,
  Mountain,
  Sparkles,
  Edit3,
} from 'lucide-react';
import { apiClient, type ApiResponse } from '../api/client';
import { useAuth } from '../context/AuthContext';
import type {
  UserProfileData,
  ExperienceLevel,
  SocialPlatform,
  VisibilityLevel,
  ShowcasePhoto,
} from '../types/auth';

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetUserId?: string | null;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose, targetUserId }) => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'SHOWCASE' | 'REELS' | 'TREKS' | 'EDIT'>('SHOWCASE');

  // Lightbox modal for enlarged showcase photo
  const [lightboxPhoto, setLightboxPhoto] = useState<ShowcasePhoto | null>(null);

  // Form states for profile editing
  const [displayName, setDisplayName] = useState('');
  const [profilePhotoUrl, setProfilePhotoUrl] = useState('');
  const [coverPhotoUrl, setCoverPhotoUrl] = useState('');
  const [location, setLocation] = useState('');
  const [occupation, setOccupation] = useState('');
  const [bio, setBio] = useState('');
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>('BEGINNER');

  // New showcase photo input
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newPhotoCaption, setNewPhotoCaption] = useState('');
  const [showcaseError, setShowcaseError] = useState<string | null>(null);

  // New Instagram post/reel input
  const [newInstaUrl, setNewInstaUrl] = useState('');
  const [newInstaCaption, setNewInstaCaption] = useState('');
  const [instaError, setInstaError] = useState<string | null>(null);

  // New social link state
  const [newPlatform, setNewPlatform] = useState<SocialPlatform>('INSTAGRAM');
  const [newUrl, setNewUrl] = useState('');
  const [newVisibility, setNewVisibility] = useState<VisibilityLevel>('PUBLIC');

  // New trek history state
  const [newTrekName, setNewTrekName] = useState('');
  const [newTrekLocation, setNewTrekLocation] = useState('');
  const [newStartDate, setNewStartDate] = useState('');
  const [newEndDate, setNewEndDate] = useState('');

  const isOwnProfile = !targetUserId || targetUserId === user?.userId;

  useEffect(() => {
    if (isOpen) {
      loadProfile();
    }
  }, [isOpen, targetUserId]);

  const loadProfile = async () => {
    setLoading(true);
    try {
      const endpoint = isOwnProfile ? '/users/me/profile' : `/users/${targetUserId}/profile`;
      const res = await apiClient.get<ApiResponse<UserProfileData>>(endpoint);
      if (res.data.success) {
        const data = res.data.data;
        setProfile(data);
        setDisplayName(data.displayName || '');
        setProfilePhotoUrl(data.profilePhotoUrl || '');
        setCoverPhotoUrl(data.coverPhotoUrl || '');
        setLocation(data.location || '');
        setOccupation(data.occupation || '');
        setBio(data.bio || '');
        setExperienceLevel(data.trekkingExperienceLevel || 'BEGINNER');
      }
    } catch (err) {
      console.error('Error loading profile', err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiClient.put('/users/me/profile', {
        displayName,
        profilePhotoUrl,
        coverPhotoUrl,
        location,
        occupation,
        bio,
        trekkingExperienceLevel: experienceLevel,
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2500);
      loadProfile();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleAddShowcasePhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    setShowcaseError(null);
    if (!newPhotoUrl) return;

    try {
      await apiClient.post('/users/me/showcase-photos', {
        photoUrl: newPhotoUrl,
        caption: newPhotoCaption,
      });
      setNewPhotoUrl('');
      setNewPhotoCaption('');
      loadProfile();
    } catch (err: any) {
      setShowcaseError(err.response?.data?.message || 'Failed to add showcase photo');
    }
  };

  const handleDeleteShowcasePhoto = async (photoId: string) => {
    try {
      await apiClient.delete(`/users/me/showcase-photos/${photoId}`);
      loadProfile();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddInstagramPost = async (e: React.FormEvent) => {
    e.preventDefault();
    setInstaError(null);
    if (!newInstaUrl) return;

    try {
      await apiClient.post('/users/me/instagram-posts', {
        postUrl: newInstaUrl,
        caption: newInstaCaption,
      });
      setNewInstaUrl('');
      setNewInstaCaption('');
      loadProfile();
    } catch (err: any) {
      setInstaError(err.response?.data?.message || 'Failed to link Instagram post/reel');
    }
  };

  const handleDeleteInstagramPost = async (postId: string) => {
    try {
      await apiClient.delete(`/users/me/instagram-posts/${postId}`);
      loadProfile();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddSocialLink = async () => {
    if (!newUrl) return;
    try {
      await apiClient.post('/users/me/social-links', {
        platform: newPlatform,
        url: newUrl,
        visibility: newVisibility,
      });
      setNewUrl('');
      loadProfile();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteSocialLink = async (id?: string) => {
    if (!id) return;
    try {
      await apiClient.delete(`/users/me/social-links/${id}`);
      loadProfile();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddTrek = async () => {
    if (!newTrekName) return;
    try {
      await apiClient.post('/users/me/trek-history', {
        trekName: newTrekName,
        location: newTrekLocation,
        startDate: newStartDate || null,
        endDate: newEndDate || null,
      });
      setNewTrekName('');
      setNewTrekLocation('');
      setNewStartDate('');
      setNewEndDate('');
      loadProfile();
    } catch (err) {
      console.error(err);
    }
  };

  const defaultCover =
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80';
  const defaultAvatar =
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl relative">
        {/* Close Button Floating on Banner */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-slate-950/70 hover:bg-slate-900 text-slate-300 hover:text-white p-2 rounded-full border border-slate-700/60 backdrop-blur transition shadow-lg"
        >
          <X className="w-5 h-5" />
        </button>

        {loading ? (
          <div className="p-20 text-center text-slate-400">Loading trekker profile...</div>
        ) : (
          <div className="flex-1 overflow-y-auto">
            {/* 1. Cover Photo Banner */}
            <div className="relative h-44 sm:h-56 w-full bg-slate-800 overflow-hidden">
              <img
                src={profile?.coverPhotoUrl || defaultCover}
                alt="Cover Banner"
                className="w-full h-full object-cover object-center filter brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-black/30" />
            </div>

            {/* 2. Avatar & Header Info */}
            <div className="px-6 sm:px-8 -mt-16 sm:-mt-20 relative z-10 pb-4 border-b border-slate-800/80">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="flex items-end gap-4">
                  {/* Avatar DP with Experience Ring */}
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full ring-4 ring-slate-900 overflow-hidden shadow-2xl bg-slate-800 shrink-0">
                    <img
                      src={profile?.profilePhotoUrl || defaultAvatar}
                      alt={profile?.displayName}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-1 mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {profile?.displayName}
                      </h2>
                      <span className="text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/80">
                        {profile?.trekkingExperienceLevel || 'BEGINNER'}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-slate-400 flex-wrap">
                      {profile?.occupation && <span>{profile.occupation}</span>}
                      {profile?.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-emerald-400" />
                          {profile.location}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Edit Button if viewing own profile */}
                {isOwnProfile && (
                  <button
                    onClick={() => setActiveTab(activeTab === 'EDIT' ? 'SHOWCASE' : 'EDIT')}
                    className="py-1.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-medium transition flex items-center justify-center gap-1.5 shadow"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{activeTab === 'EDIT' ? 'View Profile' : 'Edit Profile & Media'}</span>
                  </button>
                )}
              </div>

              {/* Bio & Philosophy */}
              {profile?.bio && (
                <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                  {profile.bio}
                </p>
              )}

              {/* Trail Stats Bar */}
              <div className="mt-4 flex items-center gap-6 text-xs text-slate-400 pt-3 border-t border-slate-800/60">
                <div>
                  <span className="font-bold text-white text-sm mr-1">
                    {profile?.trekHistory?.length || 0}
                  </span>
                  <span>Treks Summited</span>
                </div>
                <div>
                  <span className="font-bold text-emerald-400 text-sm mr-1">
                    {profile?.showcasePhotos?.length || 0} / 6
                  </span>
                  <span>Showcase Photos</span>
                </div>
                <div>
                  <span className="font-bold text-sky-400 text-sm mr-1">
                    {profile?.instagramPosts?.length || 0}
                  </span>
                  <span>Linked Reels</span>
                </div>
              </div>
            </div>

            {/* 3. Navigation Tabs */}
            <div className="flex border-b border-slate-800 px-6 sm:px-8 bg-slate-950/40 sticky top-0 z-10 backdrop-blur">
              <button
                onClick={() => setActiveTab('SHOWCASE')}
                className={`py-3.5 px-4 text-xs font-semibold border-b-2 transition flex items-center gap-2 ${
                  activeTab === 'SHOWCASE'
                    ? 'border-emerald-400 text-emerald-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Camera className="w-4 h-4" />
                <span>Showcase Gallery ({profile?.showcasePhotos?.length || 0}/6)</span>
              </button>

              <button
                onClick={() => setActiveTab('REELS')}
                className={`py-3.5 px-4 text-xs font-semibold border-b-2 transition flex items-center gap-2 ${
                  activeTab === 'REELS'
                    ? 'border-emerald-400 text-emerald-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <InstagramIcon className="w-4 h-4 text-rose-400" />
                <span>Instagram Reels & Posts ({profile?.instagramPosts?.length || 0})</span>
              </button>

              <button
                onClick={() => setActiveTab('TREKS')}
                className={`py-3.5 px-4 text-xs font-semibold border-b-2 transition flex items-center gap-2 ${
                  activeTab === 'TREKS'
                    ? 'border-emerald-400 text-emerald-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Mountain className="w-4 h-4" />
                <span>Trek History & Socials</span>
              </button>
            </div>

            {/* 4. Tab Content */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* TAB 1: 5-6 SHOWCASE PHOTOS */}
              {activeTab === 'SHOWCASE' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-emerald-400" />
                        <span>Curated Trail & Summit Highlights</span>
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        A personal portfolio of up to 6 best mountain and summit photographs.
                      </p>
                    </div>

                    {isOwnProfile && (profile?.showcasePhotos?.length || 0) < 6 && (
                      <span className="text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-800/80 px-2.5 py-1 rounded-full">
                        {6 - (profile?.showcasePhotos?.length || 0)} slots remaining
                      </span>
                    )}
                  </div>

                  {/* Photo Grid */}
                  {profile?.showcasePhotos && profile.showcasePhotos.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                      {profile.showcasePhotos.map((photo) => (
                        <div
                          key={photo.id}
                          onClick={() => setLightboxPhoto(photo)}
                          className="group relative h-48 sm:h-52 rounded-2xl overflow-hidden bg-slate-800 border border-slate-800/80 cursor-pointer shadow-md hover:border-emerald-500/50 transition-all"
                        >
                          <img
                            src={photo.photoUrl}
                            alt={photo.caption || 'Showcase Photo'}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition p-3 flex flex-col justify-end">
                            <p className="text-xs text-white font-medium line-clamp-2">
                              {photo.caption || 'Summit Highlight'}
                            </p>
                          </div>

                          {isOwnProfile && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteShowcasePhoto(photo.id);
                              }}
                              className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 hover:bg-rose-950/80 text-slate-300 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition"
                              title="Delete Photo"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 border border-dashed border-slate-800 rounded-2xl bg-slate-900/40">
                      <ImageIcon className="w-10 h-10 text-slate-600 mx-auto mb-2" />
                      <p className="text-xs text-slate-400">No showcase photos added yet.</p>
                      {isOwnProfile && (
                        <p className="text-[11px] text-slate-500 mt-1">
                          Add up to 6 of your favorite summit, campsite, and ridge photos below!
                        </p>
                      )}
                    </div>
                  )}

                  {/* Add Showcase Photo Form (If Own Profile & < 6 photos) */}
                  {isOwnProfile && (profile?.showcasePhotos?.length || 0) < 6 && (
                    <form
                      onSubmit={handleAddShowcasePhoto}
                      className="p-4 bg-slate-800/50 border border-slate-800 rounded-2xl space-y-3"
                    >
                      <h5 className="text-xs font-semibold text-white flex items-center gap-1.5">
                        <Plus className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Add Showcase Photo ({profile?.showcasePhotos?.length || 0}/6)</span>
                      </h5>

                      {showcaseError && (
                        <p className="text-xs text-rose-400 bg-rose-950/50 border border-rose-800/50 p-2 rounded-lg">
                          {showcaseError}
                        </p>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="url"
                          placeholder="Image URL (e.g. Unsplash or Cloudinary)"
                          value={newPhotoUrl}
                          onChange={(e) => setNewPhotoUrl(e.target.value)}
                          className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                        />
                        <input
                          type="text"
                          placeholder="Caption (e.g. Kedarkantha Sunrise Summit 12,500 ft)"
                          value={newPhotoCaption}
                          onChange={(e) => setNewPhotoCaption(e.target.value)}
                          className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>

                      <div className="text-right">
                        <button
                          type="submit"
                          className="py-1.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-medium transition"
                        >
                          Add to Showcase
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* TAB 2: LINKED INSTAGRAM REELS & POSTS */}
              {activeTab === 'REELS' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white flex items-center gap-2">
                        <InstagramIcon className="w-4 h-4 text-rose-400" />
                        <span>Linked Instagram Reels & Trail Posts</span>
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Authentic trail moments and summit videos streamed directly from Instagram.
                      </p>
                    </div>
                  </div>

                  {/* Reels Grid */}
                  {profile?.instagramPosts && profile.instagramPosts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {profile.instagramPosts.map((post) => (
                        <div
                          key={post.id}
                          className="bg-slate-800/60 border border-slate-700/60 hover:border-rose-500/50 rounded-2xl p-4 flex flex-col justify-between transition shadow-md group"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5 text-[11px] font-bold px-2 py-0.5 rounded-full bg-gradient-to-r from-purple-900/60 to-rose-900/60 text-rose-300 border border-rose-700/50">
                                {post.isReel ? <Video className="w-3 h-3" /> : <InstagramIcon className="w-3 h-3" />}
                                {post.isReel ? 'Instagram Reel' : 'Instagram Post'}
                              </span>

                              {isOwnProfile && (
                                <button
                                  onClick={() => handleDeleteInstagramPost(post.id)}
                                  className="text-slate-400 hover:text-rose-400 p-1 rounded-lg hover:bg-slate-800 transition"
                                  title="Unlink Post"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>

                            {post.caption && (
                              <p className="text-xs text-slate-200 leading-relaxed font-medium">
                                "{post.caption}"
                              </p>
                            )}

                            <p className="text-[11px] text-slate-400 truncate font-mono">
                              {post.postUrl}
                            </p>
                          </div>

                          <div className="pt-4 mt-2 border-t border-slate-700/40">
                            <a
                              href={post.postUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="w-full py-2 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 hover:from-purple-500 hover:to-rose-500 text-white font-medium rounded-xl text-xs transition flex items-center justify-center gap-1.5 shadow"
                            >
                              <span>Watch on Instagram</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 border border-dashed border-slate-800 rounded-2xl bg-slate-900/40">
                      <InstagramIcon className="w-10 h-10 text-slate-600 mx-auto mb-2" />
                      <p className="text-xs text-slate-400">No Instagram posts or reels linked yet.</p>
                      {isOwnProfile && (
                        <p className="text-[11px] text-slate-500 mt-1">
                          Paste your Instagram trail reel links to show your real mountain adventures!
                        </p>
                      )}
                    </div>
                  )}

                  {/* Add Instagram Post Form (If Own Profile) */}
                  {isOwnProfile && (
                    <form
                      onSubmit={handleAddInstagramPost}
                      className="p-4 bg-slate-800/50 border border-slate-800 rounded-2xl space-y-3"
                    >
                      <h5 className="text-xs font-semibold text-white flex items-center gap-1.5">
                        <Plus className="w-3.5 h-3.5 text-rose-400" />
                        <span>Link an Instagram Reel or Trail Post</span>
                      </h5>

                      {instaError && (
                        <p className="text-xs text-rose-400 bg-rose-950/50 border border-rose-800/50 p-2 rounded-lg">
                          {instaError}
                        </p>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="url"
                          placeholder="https://www.instagram.com/reel/Cxyz..."
                          value={newInstaUrl}
                          onChange={(e) => setNewInstaUrl(e.target.value)}
                          className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500"
                        />
                        <input
                          type="text"
                          placeholder="Caption / Trek Tag (e.g. Kedarkantha Summit Push)"
                          value={newInstaCaption}
                          onChange={(e) => setNewInstaCaption(e.target.value)}
                          className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500"
                        />
                      </div>

                      <div className="text-right">
                        <button
                          type="submit"
                          className="py-1.5 px-4 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-medium transition"
                        >
                          Link to Profile
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* TAB 3: TREK HISTORY & SOCIALS */}
              {activeTab === 'TREKS' && (
                <div className="space-y-6">
                  {/* Verified Trek History */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Verified Completed Expeditions
                    </h4>
                    {profile?.trekHistory && profile.trekHistory.length > 0 ? (
                      <div className="space-y-2">
                        {profile.trekHistory.map((trek) => (
                          <div
                            key={trek.id}
                            className="bg-slate-800/50 border border-slate-800 p-3.5 rounded-xl space-y-1"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold text-white">{trek.trekName}</span>
                              <span className="text-xs text-slate-400">
                                {trek.startDate} {trek.endDate && `to ${trek.endDate}`}
                              </span>
                            </div>
                            {trek.location && (
                              <p className="text-xs text-emerald-400 flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {trek.location}
                              </p>
                            )}
                            {trek.description && (
                              <p className="text-xs text-slate-300 leading-relaxed mt-1">
                                {trek.description}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 italic">No trek history logged yet.</p>
                    )}

                    {isOwnProfile && (
                      <div className="p-4 bg-slate-800/40 border border-slate-800 rounded-xl space-y-3">
                        <h5 className="text-xs font-medium text-slate-300">Log a Past Trek</h5>
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="text"
                            placeholder="Trek Name"
                            value={newTrekName}
                            onChange={(e) => setNewTrekName(e.target.value)}
                            className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
                          />
                          <input
                            type="text"
                            placeholder="Location / Region"
                            value={newTrekLocation}
                            onChange={(e) => setNewTrekLocation(e.target.value)}
                            className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="date"
                            value={newStartDate}
                            onChange={(e) => setNewStartDate(e.target.value)}
                            className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
                          />
                          <input
                            type="date"
                            value={newEndDate}
                            onChange={(e) => setNewEndDate(e.target.value)}
                            className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={handleAddTrek}
                          className="py-1 px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs"
                        >
                          + Add Trek Log
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Social Handles */}
                  <div className="space-y-3 pt-4 border-t border-slate-800/60">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Connected Handles & Links
                    </h4>
                    {profile?.socialLinks && profile.socialLinks.length > 0 ? (
                      <div className="space-y-2">
                        {profile.socialLinks.map((link) => (
                          <div
                            key={link.id}
                            className="flex items-center justify-between p-3 bg-slate-800/40 border border-slate-800 rounded-xl text-xs"
                          >
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-white">{link.platform}</span>
                              <a
                                href={link.url}
                                target="_blank"
                                rel="noreferrer"
                                className="text-emerald-400 hover:underline truncate max-w-xs"
                              >
                                {link.url}
                              </a>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-400">
                                {link.visibility}
                              </span>
                              {isOwnProfile && (
                                <button
                                  onClick={() => handleDeleteSocialLink(link.id)}
                                  className="text-slate-400 hover:text-rose-400"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 italic">No social links shared.</p>
                    )}

                    {isOwnProfile && (
                      <div className="p-4 bg-slate-800/40 border border-slate-800 rounded-xl space-y-3">
                        <h5 className="text-xs font-medium text-slate-300">Add Social Link</h5>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <select
                            value={newPlatform}
                            onChange={(e) => setNewPlatform(e.target.value as SocialPlatform)}
                            className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white"
                          >
                            <option value="INSTAGRAM">Instagram</option>
                            <option value="WHATSAPP">WhatsApp</option>
                            <option value="FACEBOOK">Facebook</option>
                            <option value="LINKEDIN">LinkedIn</option>
                            <option value="SPOTIFY">Spotify</option>
                            <option value="OTHER">Other</option>
                          </select>
                          <input
                            type="text"
                            placeholder="Profile URL or Phone"
                            value={newUrl}
                            onChange={(e) => setNewUrl(e.target.value)}
                            className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
                          />
                          <select
                            value={newVisibility}
                            onChange={(e) => setNewVisibility(e.target.value as VisibilityLevel)}
                            className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white"
                          >
                            <option value="PUBLIC">Public</option>
                            <option value="GROUP_MEMBERS">Companions Only</option>
                            <option value="PRIVATE">Private</option>
                          </select>
                        </div>
                        <button
                          type="button"
                          onClick={handleAddSocialLink}
                          className="py-1 px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs"
                        >
                          + Save Social Link
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 4: EDIT PROFILE FORM */}
              {activeTab === 'EDIT' && isOwnProfile && (
                <form onSubmit={handleUpdateProfile} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        Profile Photo URL (DP)
                      </label>
                      <input
                        type="url"
                        placeholder="https://..."
                        value={profilePhotoUrl}
                        onChange={(e) => setProfilePhotoUrl(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        Cover Photo URL (Mountain Banner)
                      </label>
                      <input
                        type="url"
                        placeholder="https://..."
                        value={coverPhotoUrl}
                        onChange={(e) => setCoverPhotoUrl(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">Display Name</label>
                      <input
                        type="text"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">Experience Level</label>
                      <select
                        value={experienceLevel}
                        onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                      >
                        <option value="BEGINNER">Beginner (1-2 easy treks)</option>
                        <option value="INTERMEDIATE">Intermediate (Moderate altitudes)</option>
                        <option value="ADVANCED">Advanced (High pass / Snow)</option>
                        <option value="EXPERT">Expert (Mountaineer / Technical)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">Location</label>
                      <input
                        type="text"
                        placeholder="e.g. Dehradun, India"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">Occupation</label>
                      <input
                        type="text"
                        placeholder="e.g. Outdoor Photographer"
                        value={occupation}
                        onChange={(e) => setOccupation(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Bio / Trekking Style</label>
                    <textarea
                      rows={3}
                      placeholder="Tell companion trekkers about your pace, gear, and travel preferences..."
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="submit"
                      disabled={saving}
                      className="py-2 px-5 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-xl text-xs transition flex items-center gap-1.5 shadow"
                    >
                      {savedSuccess ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                      <span>{savedSuccess ? 'Changes Saved!' : 'Save Profile Changes'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 5. Lightbox for High-Res Showcase Photo View */}
      {lightboxPhoto && (
        <div
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-60 bg-black/95 flex flex-col items-center justify-center p-4 animate-in fade-in"
        >
          <button
            onClick={() => setLightboxPhoto(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 transition"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightboxPhoto.photoUrl}
              alt={lightboxPhoto.caption || 'Enlarged Showcase Photo'}
              className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl border border-slate-800"
            />
            {lightboxPhoto.caption && (
              <p className="text-sm font-semibold text-slate-200 mt-4 text-center bg-slate-900/90 px-4 py-2 rounded-xl border border-slate-800/80">
                {lightboxPhoto.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
