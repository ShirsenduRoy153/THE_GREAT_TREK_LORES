import { useEffect, useState } from 'react';
import {
  Users,
  MapPin,
  Mountain,
  User,
  LogOut,
  LogIn,
  Plus,
  Search,
  Calendar,
  Inbox,
  MessageSquare,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import { checkHealth, apiClient, type ApiResponse } from './api/client';
import { useAuth } from './context/AuthContext';
import { GatewayLanding } from './components/GatewayLanding';
import { TrekkerLorePage } from './components/TrekkerLorePage';
import { OrganizerBusinessPage } from './components/OrganizerBusinessPage';
import { AuthModal } from './components/AuthModal';
import { ProfileModal } from './components/ProfileModal';
import { OrganizerProfileModal } from './components/OrganizerProfileModal';
import { CreateGroupModal } from './components/CreateGroupModal';
import { GroupDetailsModal } from './components/GroupDetailsModal';
import { TrekDetailsModal } from './components/TrekDetailsModal';
import { OrganizerInboxModal } from './components/OrganizerInboxModal';
import { ChatModal } from './components/ChatModal';
import { NotificationDropdown } from './components/NotificationDropdown';
import type { TripGroupSummary, TrekListingSummary } from './types/trek';
import type { UserRole } from './types/auth';

export function App() {
  const { user, isAuthenticated, logout } = useAuth();

  // Guest explore mode state
  const [guestRole, setGuestRole] = useState<'TREKKER' | 'ORGANIZER' | null>(null);

  // Active view: 'LORE' | 'SQUADS' | 'AGENCIES' | 'AGENCY_OPS'
  const [currentView, setCurrentView] = useState<'LORE' | 'SQUADS' | 'AGENCIES' | 'AGENCY_OPS'>('LORE');
  const [searchDestination, setSearchDestination] = useState('');

  // Data states
  const [groups, setGroups] = useState<TripGroupSummary[]>([]);
  const [treks, setTreks] = useState<TrekListingSummary[]>([]);

  // Modal States
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authInitialRole, setAuthInitialRole] = useState<UserRole>('USER');
  const [authInitialMode, setAuthInitialMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [profileModalUserId, setProfileModalUserId] = useState<string | null>(null);
  const [createGroupModalOpen, setCreateGroupModalOpen] = useState(false);
  const [organizerInboxOpen, setOrganizerInboxOpen] = useState(false);
  const [organizerProfileOpen, setOrganizerProfileOpen] = useState(false);
  const [selectedOrganizerId, setSelectedOrganizerId] = useState<string | null>(null);
  const [chatModalOpen, setChatModalOpen] = useState(false);
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [selectedTrekId, setSelectedTrekId] = useState<string | null>(null);

  useEffect(() => {
    checkHealth().catch(console.error);
    loadData();
  }, [searchDestination]);

  // Adjust default view when user logs in
  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'ORGANIZER') {
        setCurrentView('AGENCY_OPS');
      } else {
        setCurrentView('LORE');
      }
    }
  }, [isAuthenticated, user?.role]);

  const loadData = async () => {
    try {
      const groupRes = await apiClient.get<ApiResponse<TripGroupSummary[]>>('/groups', {
        params: { destination: searchDestination || undefined },
      });
      if (groupRes.data.success) {
        setGroups(groupRes.data.data);
      }

      const trekRes = await apiClient.get<ApiResponse<TrekListingSummary[]>>('/treks', {
        params: { destination: searchDestination || undefined },
      });
      if (trekRes.data.success) {
        setTreks(trekRes.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // If not logged in and not in guest exploration mode -> Show Gateway Landing
  if (!isAuthenticated && !guestRole) {
    return (
      <>
        <GatewayLanding
          onOpenAuth={(mode, role) => {
            setAuthInitialMode(mode);
            if (role) setAuthInitialRole(role);
            setAuthModalOpen(true);
          }}
          onExploreSquads={() => {
            setGuestRole('TREKKER');
            setCurrentView('SQUADS');
          }}
          onExploreAgencies={() => {
            setGuestRole('TREKKER');
            setCurrentView('AGENCIES');
          }}
        />
        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          initialRole={authInitialRole}
          initialMode={authInitialMode}
        />
      </>
    );
  }

  const isOrganizerMode = user?.role === 'ORGANIZER' || guestRole === 'ORGANIZER';

  return (
    <div className="min-h-screen bg-surface-950 text-slate-100 flex flex-col font-sans selection:bg-brand-500 selection:text-white">
      {/* Header / Navbar */}
      <header className="border-b border-surface-800/80 bg-surface-900/90 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo & Platform Tagline */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (isOrganizerMode) {
                  setCurrentView('AGENCY_OPS');
                } else {
                  setCurrentView('LORE');
                }
              }}
              className="flex items-center gap-2.5 text-left group"
            >
              <div className="p-1.5 rounded-xl bg-brand-600/20 border border-brand-500/40 text-brand-400 group-hover:scale-105 transition-transform">
                <Mountain className="w-5 h-5" />
              </div>
              <div>
                <span className="font-black text-base md:text-lg tracking-tight text-white block">
                  THE GREAT TREK LORES
                </span>
                <span className="text-[10px] text-surface-400 font-medium hidden sm:block">
                  {isOrganizerMode ? 'Agency Operations Portal' : 'Alpine Community & Lore Portfolio'}
                </span>
              </div>
            </button>
          </div>

          {/* Primary View Switcher Tabs in Navbar */}
          <nav className="hidden md:flex items-center gap-1 bg-surface-950/80 p-1 rounded-xl border border-surface-800">
            {!isOrganizerMode ? (
              <>
                <button
                  onClick={() => setCurrentView('LORE')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                    currentView === 'LORE'
                      ? 'bg-brand-600 text-white shadow'
                      : 'text-surface-400 hover:text-white'
                  }`}
                >
                  <Mountain className="w-3.5 h-3.5" />
                  <span>My Mountain Lore</span>
                </button>
                <button
                  onClick={() => setCurrentView('SQUADS')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                    currentView === 'SQUADS'
                      ? 'bg-brand-600 text-white shadow'
                      : 'text-surface-400 hover:text-white'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Find Squads ({groups.length})</span>
                </button>
                <button
                  onClick={() => setCurrentView('AGENCIES')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                    currentView === 'AGENCIES'
                      ? 'bg-brand-600 text-white shadow'
                      : 'text-surface-400 hover:text-white'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>Verified Agencies ({treks.length})</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setCurrentView('AGENCY_OPS')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                    currentView === 'AGENCY_OPS'
                      ? 'bg-amber-600 text-white shadow'
                      : 'text-surface-400 hover:text-white'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Agency Operations</span>
                </button>
                <button
                  onClick={() => setCurrentView('SQUADS')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                    currentView === 'SQUADS'
                      ? 'bg-amber-600 text-white shadow'
                      : 'text-surface-400 hover:text-white'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Companion Squads Seeking Support ({groups.length})</span>
                </button>
                <button
                  onClick={() => setCurrentView('AGENCIES')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                    currentView === 'AGENCIES'
                      ? 'bg-amber-600 text-white shadow'
                      : 'text-surface-400 hover:text-white'
                  }`}
                >
                  <Mountain className="w-3.5 h-3.5" />
                  <span>Published Treks ({treks.length})</span>
                </button>
              </>
            )}
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2.5">
            {/* Exit Guest View */}
            {!isAuthenticated && guestRole && (
              <button
                onClick={() => setGuestRole(null)}
                className="flex items-center gap-1 text-xs text-surface-400 hover:text-white bg-surface-800 hover:bg-surface-700 px-2.5 py-1.5 rounded-lg transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Gateway</span>
              </button>
            )}

            {/* Chat Trigger */}
            <button
              onClick={() => setChatModalOpen(true)}
              className="flex items-center gap-1.5 text-xs bg-surface-800 hover:bg-surface-750 border border-surface-700 text-emerald-400 px-3 py-1.5 rounded-lg transition shadow-sm"
              title="Dual-Room Expedition Chat"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Chats</span>
            </button>

            {/* Organizer Inquiries Trigger */}
            {user?.role === 'ORGANIZER' && (
              <button
                onClick={() => setOrganizerInboxOpen(true)}
                className="flex items-center gap-1.5 text-xs bg-surface-800 hover:bg-surface-750 border border-surface-700 text-sky-400 px-3 py-1.5 rounded-lg transition shadow-sm"
              >
                <Inbox className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Inquiries</span>
              </button>
            )}

            {/* Authenticated User Menu */}
            {isAuthenticated && user ? (
              <div className="flex items-center gap-2">
                <NotificationDropdown />
                <button
                  onClick={() => {
                    setProfileModalUserId(null);
                    setProfileModalOpen(true);
                  }}
                  className="flex items-center gap-1.5 text-xs bg-surface-800 hover:bg-surface-750 border border-surface-700 text-white px-3 py-1.5 rounded-lg transition shadow-sm"
                >
                  <User className="w-3.5 h-3.5 text-brand-400" />
                  <span className="hidden md:inline font-semibold">{user.displayName || user.email}</span>
                  <span className="text-[10px] bg-brand-500/15 text-brand-400 border border-brand-500/30 px-1.5 py-0.2 rounded font-bold">
                    {user.role}
                  </span>
                </button>
                <button
                  onClick={logout}
                  className="text-surface-400 hover:text-rose-400 p-1.5 rounded-lg hover:bg-surface-800 transition"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setAuthInitialRole(isOrganizerMode ? 'ORGANIZER' : 'USER');
                  setAuthModalOpen(true);
                }}
                className="text-xs bg-brand-600 hover:bg-brand-500 text-white font-bold px-3.5 py-1.5 rounded-lg transition flex items-center gap-1.5 shadow-md shadow-brand-950"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In / Join</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile View Switcher */}
        <div className="md:hidden flex items-center justify-around border-t border-surface-800 bg-surface-950 px-2 py-2 text-xs">
          {!isOrganizerMode ? (
            <>
              <button
                onClick={() => setCurrentView('LORE')}
                className={`px-3 py-1 rounded-md font-bold ${currentView === 'LORE' ? 'text-brand-400' : 'text-surface-400'}`}
              >
                My Lore
              </button>
              <button
                onClick={() => setCurrentView('SQUADS')}
                className={`px-3 py-1 rounded-md font-bold ${currentView === 'SQUADS' ? 'text-brand-400' : 'text-surface-400'}`}
              >
                Find Squads
              </button>
              <button
                onClick={() => setCurrentView('AGENCIES')}
                className={`px-3 py-1 rounded-md font-bold ${currentView === 'AGENCIES' ? 'text-brand-400' : 'text-surface-400'}`}
              >
                Agencies
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setCurrentView('AGENCY_OPS')}
                className={`px-3 py-1 rounded-md font-bold ${currentView === 'AGENCY_OPS' ? 'text-amber-400' : 'text-surface-400'}`}
              >
                Operations
              </button>
              <button
                onClick={() => setCurrentView('SQUADS')}
                className={`px-3 py-1 rounded-md font-bold ${currentView === 'SQUADS' ? 'text-amber-400' : 'text-surface-400'}`}
              >
                Squad Leads
              </button>
              <button
                onClick={() => setCurrentView('AGENCIES')}
                className={`px-3 py-1 rounded-md font-bold ${currentView === 'AGENCIES' ? 'text-amber-400' : 'text-surface-400'}`}
              >
                Treks
              </button>
            </>
          )}
        </div>
      </header>

      {/* Main View Area */}
      <main className="flex-1 w-full pb-12">
        {/* VIEW 1: MY MOUNTAIN LORE (Primary View for Trekkers) */}
        {currentView === 'LORE' && (
          <TrekkerLorePage
            userId={profileModalUserId}
            onOpenEditProfile={() => setProfileModalOpen(true)}
            onExploreSquads={() => setCurrentView('SQUADS')}
          />
        )}

        {/* VIEW 2: AGENCY OPERATIONS (Primary View for Organizers) */}
        {currentView === 'AGENCY_OPS' && (
          <OrganizerBusinessPage
            organizerId={selectedOrganizerId}
            onSelectTrek={(id) => setSelectedTrekId(id)}
            onOpenInbox={() => setOrganizerInboxOpen(true)}
          />
        )}

        {/* VIEW 3: COMPANION SQUADS DISCOVERY ("Find Friends & Form Squads") */}
        {currentView === 'SQUADS' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            {/* Search & Create Squad Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-surface-900 border border-surface-800 p-4 rounded-2xl shadow-md">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-surface-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search companion squads by destination (e.g. Kedarkantha, Hampta, Rupin)..."
                  value={searchDestination}
                  onChange={(e) => setSearchDestination(e.target.value)}
                  className="w-full bg-surface-950 border border-surface-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-surface-500 focus:outline-none focus:border-brand-500 transition"
                />
              </div>
              <button
                onClick={() => {
                  if (!isAuthenticated) {
                    setAuthInitialRole('USER');
                    setAuthModalOpen(true);
                  } else {
                    setCreateGroupModalOpen(true);
                  }
                }}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-md shadow-brand-950 flex items-center justify-center gap-1.5 transition"
              >
                <Plus className="w-4 h-4" />
                <span>Form New Squad</span>
              </button>
            </div>

            {/* Squads Grid */}
            {groups.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {groups.map((group) => (
                  <div
                    key={group.id}
                    onClick={() => setSelectedGroupId(group.id)}
                    className="bg-surface-900 border border-surface-800 hover:border-brand-500/60 rounded-2xl p-6 transition-all duration-200 cursor-pointer flex flex-col justify-between group shadow-md"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] bg-brand-500/15 text-brand-300 border border-brand-500/30 px-2 py-0.5 rounded-full font-bold">
                          {group.status}
                        </span>
                        <span className="text-xs text-surface-400 flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-brand-400" />
                          {group.currentMemberCount} / {group.maxMembers} Companions
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-white group-hover:text-brand-300 transition line-clamp-1">
                        {group.name}
                      </h3>

                      <div className="space-y-1.5 text-xs text-surface-400">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-brand-400 shrink-0" />
                          <span className="font-semibold text-surface-200">{group.destination}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-brand-400 shrink-0" />
                          <span>
                            {group.preferredStartDate || 'Flexible Dates'} to {group.preferredEndDate || 'Flexible'}
                            {group.datesFlexible && ' (±3 Days)'}
                          </span>
                        </div>
                      </div>

                      {group.description && (
                        <p className="text-xs text-surface-400 line-clamp-2 leading-relaxed">
                          {group.description}
                        </p>
                      )}
                    </div>

                    <div className="border-t border-surface-800 pt-4 mt-4 flex items-center justify-between text-xs text-surface-400">
                      <span>Led by <strong className="text-surface-200">{group.createdByName}</strong></span>
                      <span className="text-brand-400 font-bold group-hover:underline">
                        View Squad →
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-surface-900/40 border border-dashed border-surface-800 rounded-3xl">
                <Users className="w-10 h-10 text-surface-600 mx-auto mb-3" />
                <h4 className="text-base font-bold text-white">No companion squads found for this destination</h4>
                <p className="text-xs text-surface-400 mt-1 max-w-sm mx-auto">
                  Be the first to form a companion group and find fellow solo trekkers to share tents and guide costs!
                </p>
              </div>
            )}
          </div>
        )}

        {/* VIEW 4: VERIFIED AGENCIES & PUBLISHED TREKS */}
        {currentView === 'AGENCIES' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
            <div className="bg-surface-900 border border-surface-800 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-amber-400" />
                  Verified Mountain Agencies & Published Departures
                </h2>
                <p className="text-xs text-surface-400 mt-0.5">
                  IMF accredited operators with 4-season tents, certified mountain guides, and high-altitude emergency fleet.
                </p>
              </div>
            </div>

            {treks.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {treks.map((trek) => (
                  <div
                    key={trek.id}
                    onClick={() => setSelectedTrekId(trek.id)}
                    className="bg-surface-900 border border-surface-800 hover:border-amber-500/60 rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer flex flex-col justify-between group shadow-md"
                  >
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] bg-amber-500/15 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full font-bold">
                          {trek.difficulty}
                        </span>
                        <span className="text-xs text-surface-400">
                          {trek.durationDays} Days Itinerary
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition">
                        {trek.title}
                      </h3>

                      <div className="flex items-center justify-between text-xs text-surface-400">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span className="font-semibold text-surface-200">{trek.destination}</span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedOrganizerId(trek.organizerId);
                            setOrganizerProfileOpen(true);
                          }}
                          className="flex items-center gap-1 text-[11px] font-bold text-amber-400 hover:underline"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{trek.organizerName}</span>
                        </button>
                      </div>

                      <p className="text-xs text-surface-400 line-clamp-2 leading-relaxed">
                        {trek.description || 'Verified departure batch offered with certified mountain guides.'}
                      </p>
                    </div>

                    <div className="p-4 bg-surface-950/60 border-t border-surface-800 flex items-center justify-between">
                      <div>
                        <span className="block text-[10px] text-surface-500 uppercase">Starting Price</span>
                        <span className="text-sm font-black text-white">
                          ₹{trek.startingPrice?.toLocaleString() || 'N/A'}
                        </span>
                      </div>
                      <span className="text-xs text-amber-400 font-bold group-hover:underline">
                        {trek.upcomingDepartureCount} Batches →
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-surface-900/40 border border-dashed border-surface-800 rounded-3xl">
                <Mountain className="w-10 h-10 text-surface-600 mx-auto mb-3" />
                <h4 className="text-base font-bold text-white">No published trek packages found</h4>
                <p className="text-xs text-surface-400 mt-1 max-w-sm mx-auto">
                  Verified agencies will schedule departure batches here soon.
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-surface-800 py-6 text-center text-xs text-surface-500 bg-surface-950">
        The Great Trek Lores • Built for Zero-Cost Permanent Portfolio Hosting
      </footer>

      {/* Modals & Overlays */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialRole={authInitialRole}
        initialMode={authInitialMode}
      />
      <ProfileModal
        isOpen={profileModalOpen}
        onClose={() => {
          setProfileModalOpen(false);
          setProfileModalUserId(null);
        }}
        targetUserId={profileModalUserId}
      />
      <CreateGroupModal
        isOpen={createGroupModalOpen}
        onClose={() => setCreateGroupModalOpen(false)}
        onSuccess={loadData}
      />
      <GroupDetailsModal
        groupId={selectedGroupId}
        onClose={() => setSelectedGroupId(null)}
        onRefresh={loadData}
        onOpenChat={() => setChatModalOpen(true)}
        onViewProfile={(userId) => {
          setProfileModalUserId(userId);
          setCurrentView('LORE');
        }}
        onViewOrganizer={(orgId) => {
          setSelectedGroupId(null);
          setSelectedOrganizerId(orgId);
          setOrganizerProfileOpen(true);
        }}
      />
      <TrekDetailsModal
        trekId={selectedTrekId}
        onClose={() => setSelectedTrekId(null)}
        onViewOrganizer={(orgId) => {
          setSelectedTrekId(null);
          setSelectedOrganizerId(orgId);
          setOrganizerProfileOpen(true);
        }}
      />
      <OrganizerProfileModal
        isOpen={organizerProfileOpen}
        onClose={() => {
          setOrganizerProfileOpen(false);
          setSelectedOrganizerId(null);
        }}
        organizerId={selectedOrganizerId || undefined}
        onSelectTrek={(trekId) => {
          setOrganizerProfileOpen(false);
          setSelectedTrekId(trekId);
        }}
      />
      <OrganizerInboxModal
        isOpen={organizerInboxOpen}
        onClose={() => setOrganizerInboxOpen(false)}
      />
      <ChatModal
        isOpen={chatModalOpen}
        onClose={() => setChatModalOpen(false)}
      />
    </div>
  );
}

export default App;
