import React, { useState } from 'react';
import {
  Compass,
  ShieldCheck,
  Mountain,
  Lock,
  ArrowRight,
  Sparkles,
  Star,
  MapPin,
  Calendar,
  Flame,
  Zap,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../types/auth';

// Instagram Icon
const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

interface GatewayLandingProps {
  onOpenAuth: (mode: 'LOGIN' | 'REGISTER', role?: UserRole) => void;
  onExploreSquads: () => void;
  onExploreAgencies: () => void;
}

export const GatewayLanding: React.FC<GatewayLandingProps> = ({
  onOpenAuth,
  onExploreSquads,
  onExploreAgencies,
}) => {
  const { quickDemoLogin } = useAuth();
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const handleDemoClick = async (role: UserRole) => {
    setDemoModalOpen(false);
    await quickDemoLogin(role);
  };

  return (
    <div className="min-h-screen bg-surface-950 text-slate-100 flex flex-col justify-between selection:bg-brand-500 selection:text-white">
      {/* Top Header Navigation */}
      <header className="border-b border-surface-800/80 bg-surface-900/80 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-brand-600/20 border border-brand-500/40 p-2 rounded-xl text-brand-400 shadow-md">
              <Compass className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="text-base sm:text-lg font-black tracking-tight text-white block">
                THE GREAT TREK LORES
              </span>
              <span className="text-[10px] text-surface-400 font-medium tracking-wider uppercase hidden sm:block">
                Alpine Community & Matchmaking Portal
              </span>
            </div>
          </div>

          {/* Nav Anchors */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-surface-300">
            <a href="#trending-treks" className="hover:text-brand-400 transition">
              Trending Summits
            </a>
            <a href="#community-lores" className="hover:text-brand-400 transition">
              Mountain Stories
            </a>
            <a href="#partner-agencies" className="hover:text-brand-400 transition">
              Verified Agencies
            </a>
          </nav>

          {/* Action Buttons: [🔒 Admin] [⚡ Try Demo] [Sign In] [Sign Up] */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              onClick={() => onOpenAuth('LOGIN', 'ADMIN')}
              className="flex items-center gap-1 text-xs text-surface-400 hover:text-white bg-surface-800/80 hover:bg-surface-750 border border-surface-700/80 px-2.5 py-1.5 rounded-lg transition"
              title="Platform Safety & Admin Portal"
            >
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Admin</span>
            </button>

            <button
              onClick={() => setDemoModalOpen(true)}
              className="flex items-center gap-1.5 text-xs text-amber-300 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 px-3 py-1.5 rounded-lg font-bold transition shadow-sm"
              title="Instant 1-Click Persona Previews"
            >
              <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>Try Demo</span>
            </button>

            <button
              onClick={() => onOpenAuth('LOGIN')}
              className="text-xs text-surface-200 hover:text-white bg-surface-800 hover:bg-surface-750 border border-surface-700 px-3 py-1.5 rounded-lg font-semibold transition"
            >
              Sign In
            </button>

            <button
              onClick={() => onOpenAuth('REGISTER')}
              className="text-xs bg-brand-600 hover:bg-brand-500 text-white font-bold px-3.5 py-1.5 rounded-lg transition shadow-md shadow-brand-950 flex items-center gap-1"
            >
              <span>Sign Up</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 md:py-24 px-4 sm:px-6">
        {/* Background Mountain Glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-950/20 via-surface-950 to-surface-950 -z-10" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-brand-500/10 rounded-full blur-3xl -z-10" />

        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/15 border border-brand-500/30 text-brand-300 text-xs font-bold shadow-sm">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span>Community-First Alpine Expeditions</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
            Find Companions For Wild Trails. <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-emerald-400 to-teal-300">
              Write Your Mountain Lore.
            </span>
          </h1>

          <p className="text-sm md:text-base text-surface-300 max-w-2xl mx-auto leading-relaxed">
            Solo trekkers connect, share authentic summit stories with 1 highlight photo & Instagram reels, form companion squads, and match with IMF-verified agencies for high-altitude support.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onOpenAuth('REGISTER', 'USER')}
              className="px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs sm:text-sm shadow-xl shadow-brand-950 flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
            >
              <Mountain className="w-4 h-4" />
              <span>Join as Trekker (Sign Up)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onOpenAuth('REGISTER', 'ORGANIZER')}
              className="px-5 py-3 rounded-xl bg-surface-850 hover:bg-surface-800 text-amber-300 border border-amber-500/40 text-xs sm:text-sm font-bold shadow transition-all flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Register as Agency</span>
            </button>

            <button
              onClick={() => setDemoModalOpen(true)}
              className="px-4 py-3 rounded-xl bg-surface-900 hover:bg-surface-800 border border-surface-700 text-surface-300 text-xs sm:text-sm font-semibold transition flex items-center gap-1.5"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>1-Click Instant Demo</span>
            </button>
          </div>
        </div>
      </section>

      {/* Live Active Squads Ticker */}
      <section className="border-y border-surface-800/80 bg-surface-900/60 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3 overflow-x-auto text-xs whitespace-nowrap scrollbar-none">
          <div className="flex items-center gap-1.5 font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20 shrink-0">
            <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>ACTIVE FORMING SQUADS:</span>
          </div>
          <span className="text-surface-300 shrink-0 flex items-center gap-1">
            🏔️ <strong>Kedarkantha Winter Push:</strong> 4 of 6 slots filled • Dec 20–25 • Led by Aarav Sharma
          </span>
          <span className="text-surface-500">•</span>
          <span className="text-surface-300 shrink-0 flex items-center gap-1">
            ❄️ <strong>Hampta Pass Crossover:</strong> 3 of 5 slots filled • July 12–17 • Led by Priya Patel
          </span>
          <span className="text-surface-500">•</span>
          <span className="text-surface-300 shrink-0 flex items-center gap-1">
            🌌 <strong>Roopkund Mystery Lake:</strong> 5 of 8 slots filled • Sept 15–22 • Seeking 3 more
          </span>
          <button
            onClick={onExploreSquads}
            className="ml-auto text-brand-400 hover:underline font-bold text-xs shrink-0 pl-4"
          >
            Browse All Squads →
          </button>
        </div>
      </section>

      {/* Section 1: Trending Summits & Top Treks */}
      <section id="trending-treks" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-400 block mb-1">
              Popular Alpine Summits
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Top Trending Treks & Active Departures
            </h2>
          </div>
          <button
            onClick={onExploreSquads}
            className="text-xs font-bold text-brand-400 hover:text-brand-300 flex items-center gap-1"
          >
            <span>Explore All Companion Squads</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Trek 1: Kedarkantha */}
          <div className="rounded-2xl bg-surface-900 border border-surface-800 hover:border-brand-500/50 overflow-hidden transition-all duration-300 flex flex-col justify-between group shadow-lg">
            <div className="relative h-48 overflow-hidden bg-surface-950">
              <img
                src="https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=800&q=80"
                alt="Kedarkantha"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-bold bg-black/60 text-emerald-400 backdrop-blur-md">
                MODERATE
              </div>
              <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded text-[10px] font-bold bg-brand-600 text-white">
                12,500 ft Summit
              </div>
            </div>

            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-brand-300 transition-colors">
                  Kedarkantha Winter Summit
                </h3>
                <div className="flex items-center gap-3 text-xs text-surface-400 mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-400" />
                    Sankri, Uttarakhand
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    5 Days
                  </span>
                </div>
                <p className="text-xs text-surface-300 mt-2 line-clamp-2 leading-relaxed">
                  Experience India's most celebrated winter summit. Knee-deep snow trails, frozen Juda Ka Talab, and 360° sunrise views of Swargarohini.
                </p>
              </div>

              <div className="pt-3 border-t border-surface-800 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-surface-400 block uppercase">Base Cost</span>
                  <span className="text-sm font-black text-emerald-400">₹8,500</span>
                </div>
                <button
                  onClick={() => onOpenAuth('REGISTER', 'USER')}
                  className="px-3.5 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow transition"
                >
                  Join Squad
                </button>
              </div>
            </div>
          </div>

          {/* Trek 2: Hampta Pass */}
          <div className="rounded-2xl bg-surface-900 border border-surface-800 hover:border-brand-500/50 overflow-hidden transition-all duration-300 flex flex-col justify-between group shadow-lg">
            <div className="relative h-48 overflow-hidden bg-surface-950">
              <img
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
                alt="Hampta Pass"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-bold bg-black/60 text-amber-400 backdrop-blur-md">
                MODERATE
              </div>
              <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded text-[10px] font-bold bg-brand-600 text-white">
                14,100 ft Crossover
              </div>
            </div>

            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-brand-300 transition-colors">
                  Hampta Pass & Chandratal Crossover
                </h3>
                <div className="flex items-center gap-3 text-xs text-surface-400 mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-400" />
                    Manali / Spiti, HP
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    5 Days
                  </span>
                </div>
                <p className="text-xs text-surface-300 mt-2 line-clamp-2 leading-relaxed">
                  A dramatic shift from Kullu's lush pine valleys to the stark lunar desert of Spiti, culminating by the crescent turquoise Chandratal lake.
                </p>
              </div>

              <div className="pt-3 border-t border-surface-800 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-surface-400 block uppercase">Base Cost</span>
                  <span className="text-sm font-black text-emerald-400">₹10,500</span>
                </div>
                <button
                  onClick={() => onOpenAuth('REGISTER', 'USER')}
                  className="px-3.5 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow transition"
                >
                  Join Squad
                </button>
              </div>
            </div>
          </div>

          {/* Trek 3: Roopkund */}
          <div className="rounded-2xl bg-surface-900 border border-surface-800 hover:border-brand-500/50 overflow-hidden transition-all duration-300 flex flex-col justify-between group shadow-lg">
            <div className="relative h-48 overflow-hidden bg-surface-950">
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80"
                alt="Roopkund"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-bold bg-black/60 text-rose-400 backdrop-blur-md">
                DIFFICULT
              </div>
              <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded text-[10px] font-bold bg-brand-600 text-white">
                15,750 ft Glacier
              </div>
            </div>

            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-brand-300 transition-colors">
                  Roopkund Mystery Lake Expedition
                </h3>
                <div className="flex items-center gap-3 text-xs text-surface-400 mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-400" />
                    Lohajung, Uttarakhand
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    7 Days
                  </span>
                </div>
                <p className="text-xs text-surface-300 mt-2 line-clamp-2 leading-relaxed">
                  High altitude classic passing through Ali & Bedni Bugyal meadows under Mt. Trishul, pushing to the snowbound glacial mystery lake.
                </p>
              </div>

              <div className="pt-3 border-t border-surface-800 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-surface-400 block uppercase">Base Cost</span>
                  <span className="text-sm font-black text-emerald-400">₹14,500</span>
                </div>
                <button
                  onClick={() => onOpenAuth('REGISTER', 'USER')}
                  className="px-3.5 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow transition"
                >
                  Join Squad
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Real Community Mountain Lores (Personal Stories + Instagram Reels) */}
      <section id="community-lores" className="py-16 px-4 sm:px-6 bg-surface-900/40 border-y border-surface-800/80">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
              Real Community Proof (1 Photo + Story + Instagram Reel)
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Mountain Lores Shared By Fellow Solo Trekkers
            </h2>
            <p className="text-xs text-surface-400 mt-1 max-w-2xl">
              Authentic stories logged by real community members. No fake reviews—just genuine mountain moments and linked Instagram reels.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Lore 1 */}
            <div className="p-5 rounded-2xl bg-surface-900 border border-surface-800 hover:border-brand-500/50 transition flex flex-col justify-between shadow-md">
              <div className="space-y-4">
                <div className="h-44 rounded-xl overflow-hidden bg-surface-950 relative border border-surface-800">
                  <img
                    src="https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=800&q=80"
                    alt="Kedarkantha Lore"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-black/60 text-white">
                    12,500 ft • Dec 2024
                  </div>
                </div>

                <div>
                  <h4 className="text-base font-bold text-white">Kedarkantha Winter Peak</h4>
                  <p className="text-xs text-surface-300 mt-2 leading-relaxed bg-surface-950/40 p-3 rounded-xl border border-surface-850">
                    "Pushed through knee-deep snow at 4 AM from basecamp in a -7°C blizzard. The 360° sunrise view of Swargarohini and Bandarpoonch made every single freezing step worth it."
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-surface-800 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white block">Aarav Sharma</span>
                  <span className="text-[10px] text-surface-400">Advanced Trekker • Bengaluru</span>
                </div>
                <a
                  href="https://www.instagram.com/reel/C8qY12345/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-pink-500/15 text-pink-300 border border-pink-500/30 flex items-center gap-1 hover:bg-pink-500/25 transition"
                >
                  <InstagramIcon className="w-3 h-3 text-pink-400" />
                  <span>Reel ↗</span>
                </a>
              </div>
            </div>

            {/* Lore 2 */}
            <div className="p-5 rounded-2xl bg-surface-900 border border-surface-800 hover:border-brand-500/50 transition flex flex-col justify-between shadow-md">
              <div className="space-y-4">
                <div className="h-44 rounded-xl overflow-hidden bg-surface-950 relative border border-surface-800">
                  <img
                    src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80"
                    alt="Triund Lore"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-black/60 text-white">
                    9,350 ft • May 2024
                  </div>
                </div>

                <div>
                  <h4 className="text-base font-bold text-white">Triund Ridge Camp</h4>
                  <p className="text-xs text-surface-300 mt-2 leading-relaxed bg-surface-950/40 p-3 rounded-xl border border-surface-850">
                    "Camped under the snowline of the Dhauladhar peaks with 3 solo companions I connected with on this platform. We split tent gear and made memories for life."
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-surface-800 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white block">Priya Patel</span>
                  <span className="text-[10px] text-surface-400">Squad Companion • Mumbai</span>
                </div>
                <a
                  href="https://www.instagram.com/reel/C5bA43210/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-pink-500/15 text-pink-300 border border-pink-500/30 flex items-center gap-1 hover:bg-pink-500/25 transition"
                >
                  <InstagramIcon className="w-3 h-3 text-pink-400" />
                  <span>Reel ↗</span>
                </a>
              </div>
            </div>

            {/* Lore 3 */}
            <div className="p-5 rounded-2xl bg-surface-900 border border-surface-800 hover:border-brand-500/50 transition flex flex-col justify-between shadow-md">
              <div className="space-y-4">
                <div className="h-44 rounded-xl overflow-hidden bg-surface-950 relative border border-surface-800">
                  <img
                    src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
                    alt="Hampta Lore"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-black/60 text-white">
                    14,100 ft • July 2023
                  </div>
                </div>

                <div>
                  <h4 className="text-base font-bold text-white">Hampta Pass & Chandratal</h4>
                  <p className="text-xs text-surface-300 mt-2 leading-relaxed bg-surface-950/40 p-3 rounded-xl border border-surface-850">
                    "Crossing the snow bridge into Spiti at dawn. Pitching tents beside Chandratal under the Milky Way was like camping on another planet."
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-surface-800 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white block">Vikram Negi</span>
                  <span className="text-[10px] text-surface-400">Certified Alpine Guide • Dehradun</span>
                </div>
                <a
                  href="https://www.instagram.com/reel/Cx9AbCdEfGh/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-pink-500/15 text-pink-300 border border-pink-500/30 flex items-center gap-1 hover:bg-pink-500/25 transition"
                >
                  <InstagramIcon className="w-3 h-3 text-pink-400" />
                  <span>Reel ↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Verified Partner Organizations (Prestigious Trust Showcase) */}
      <section id="partner-agencies" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Safety, Licenses & Fleet Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Verified Partner Trekking Organizations
            </h2>
            <p className="text-xs text-surface-400 mt-1 max-w-xl">
              We verify Indian Mountaineering Foundation (IMF) accreditations, 4-season tent fleets, and certified wilderness medical guides.
            </p>
          </div>
          <button
            onClick={onExploreAgencies}
            className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1"
          >
            <span>View All Partner Agencies</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Agency 1: Himalayan Escapes */}
          <div className="p-6 rounded-2xl bg-surface-900 border border-surface-800 hover:border-amber-500/50 transition-all flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-surface-800 border-2 border-amber-500/40 overflow-hidden flex items-center justify-center shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=300&q=80"
                      alt="Himalayan Escapes"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      Himalayan Escapes & Trails
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    </h3>
                    <span className="text-xs text-amber-300 font-medium block">
                      IMF Recognized • Dehradun, Uttarakhand
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex items-center gap-1 text-amber-400 font-bold text-sm">
                    <Star className="w-4 h-4 fill-amber-400" />
                    4.95
                  </div>
                  <span className="text-[10px] text-surface-400 uppercase">218 Reviews</span>
                </div>
              </div>

              <p className="text-xs text-surface-300 mt-4 leading-relaxed">
                Premier certified trekking agency with 12+ years of guiding through Garhwal and Himachal trails. Certified wilderness first-aid guides, 4-season tents, and high-altitude emergency gear included.
              </p>

              <div className="grid grid-cols-3 gap-2 mt-4 text-[11px] text-surface-300">
                <div className="p-2 rounded-lg bg-surface-800/60 border border-surface-700/60 text-center">
                  <strong className="block text-white text-xs">540+</strong>
                  Summits Led
                </div>
                <div className="p-2 rounded-lg bg-surface-800/60 border border-surface-700/60 text-center">
                  <strong className="block text-white text-xs">12+ Yrs</strong>
                  Experience
                </div>
                <div className="p-2 rounded-lg bg-surface-800/60 border border-surface-700/60 text-center">
                  <strong className="block text-emerald-400 text-xs">UK-GOVT</strong>
                  Licensed
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-surface-800 flex items-center justify-between">
              <span className="text-xs text-surface-400">
                Fleet: <strong className="text-surface-200">North Face VE-25 • Medical O₂</strong>
              </span>
              <button
                onClick={() => onOpenAuth('REGISTER', 'USER')}
                className="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow transition"
              >
                Enquire as Squad
              </button>
            </div>
          </div>

          {/* Agency 2: Alpine Nomad Expeditions */}
          <div className="p-6 rounded-2xl bg-surface-900 border border-surface-800 hover:border-amber-500/50 transition-all flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-surface-800 border-2 border-amber-500/40 overflow-hidden flex items-center justify-center shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=300&q=80"
                      alt="Alpine Nomad"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      Alpine Nomad Expeditions
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    </h3>
                    <span className="text-xs text-amber-300 font-medium block">
                      HP Tourism Certified • Manali, Himachal Pradesh
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex items-center gap-1 text-amber-400 font-bold text-sm">
                    <Star className="w-4 h-4 fill-amber-400" />
                    4.90
                  </div>
                  <span className="text-[10px] text-surface-400 uppercase">84 Reviews</span>
                </div>
              </div>

              <p className="text-xs text-surface-300 mt-4 leading-relaxed">
                Boutique expedition team specializing in Hampta Pass, Chandratal, and Pin Parvati crossover treks. Small intimate batches with locally sourced organic food and hyperbaric altitude chambers.
              </p>

              <div className="grid grid-cols-3 gap-2 mt-4 text-[11px] text-surface-300">
                <div className="p-2 rounded-lg bg-surface-800/60 border border-surface-700/60 text-center">
                  <strong className="block text-white text-xs">210+</strong>
                  Summits Led
                </div>
                <div className="p-2 rounded-lg bg-surface-800/60 border border-surface-700/60 text-center">
                  <strong className="block text-white text-xs">6+ Yrs</strong>
                  Experience
                </div>
                <div className="p-2 rounded-lg bg-surface-800/60 border border-surface-700/60 text-center">
                  <strong className="block text-emerald-400 text-xs">HP-TOURISM</strong>
                  Certified
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-surface-800 flex items-center justify-between">
              <span className="text-xs text-surface-400">
                Fleet: <strong className="text-surface-200">MSR Hubba Hubba • Gamow Bag</strong>
              </span>
              <button
                onClick={() => onOpenAuth('REGISTER', 'USER')}
                className="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow transition"
              >
                Enquire as Squad
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Footer Banner */}
      <section className="py-16 px-4 sm:px-6 bg-gradient-to-r from-surface-900 via-brand-950 to-surface-900 border-t border-surface-800 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Ready To Conquer Your Next Peak?
          </h2>
          <p className="text-xs sm:text-sm text-surface-300 leading-relaxed">
            Join thousands of solo trekkers forming squads or register your certified mountain agency to receive ready-made group leads.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => onOpenAuth('REGISTER', 'USER')}
              className="px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs sm:text-sm font-bold shadow-lg shadow-brand-950 transition"
            >
              Sign Up Free as Trekker
            </button>
            <button
              onClick={() => setDemoModalOpen(true)}
              className="px-5 py-3 bg-surface-800 hover:bg-surface-700 text-amber-300 border border-surface-700 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-1.5"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Try Instant Demo Account</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer Copyright */}
      <footer className="border-t border-surface-800 py-6 text-center text-xs text-surface-500 bg-surface-950">
        The Great Trek Lores • Built for Zero-Cost Permanent Portfolio Hosting
      </footer>

      {/* 1-Click Instant Demo Modal */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-surface-900 border border-surface-800 rounded-2xl w-full max-w-md p-6 shadow-2xl relative">
            <button
              onClick={() => setDemoModalOpen(false)}
              className="absolute top-4 right-4 text-surface-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2 text-amber-400">
              <Zap className="w-5 h-5 fill-amber-400" />
              <h3 className="text-lg font-bold text-white">Instant 1-Click Demo Evaluation</h3>
            </div>
            <p className="text-xs text-surface-400 mb-5">
              Select any pre-seeded persona to test the platform instantly with zero registration:
            </p>

            <div className="space-y-2.5">
              <button
                onClick={() => handleDemoClick('USER')}
                className="w-full p-3.5 rounded-xl bg-surface-800/80 hover:bg-brand-600/20 border border-surface-700 hover:border-brand-500/50 flex items-center justify-between text-left transition group"
              >
                <div>
                  <strong className="text-xs text-white group-hover:text-brand-300 block">
                    🧗 Aarav Sharma (Solo Trekker)
                  </strong>
                  <span className="text-[11px] text-surface-400">
                    Leader of Kedarkantha squad, verified summit lore, linked reels
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-surface-500 group-hover:text-brand-400" />
              </button>

              <button
                onClick={() => handleDemoClick('USER')}
                className="w-full p-3.5 rounded-xl bg-surface-800/80 hover:bg-emerald-600/20 border border-surface-700 hover:border-emerald-500/50 flex items-center justify-between text-left transition group"
              >
                <div>
                  <strong className="text-xs text-white group-hover:text-emerald-300 block">
                    🎒 Priya Patel (Companion)
                  </strong>
                  <span className="text-[11px] text-surface-400">
                    Confirmed squad companion, active in private group lounge
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-surface-500 group-hover:text-emerald-400" />
              </button>

              <button
                onClick={() => handleDemoClick('ORGANIZER')}
                className="w-full p-3.5 rounded-xl bg-surface-800/80 hover:bg-amber-600/20 border border-surface-700 hover:border-amber-500/50 flex items-center justify-between text-left transition group"
              >
                <div>
                  <strong className="text-xs text-white group-hover:text-amber-300 block">
                    🏔️ Vikram Negi (Himalayan Escapes Agency)
                  </strong>
                  <span className="text-[11px] text-surface-400">
                    IMF verified organizer, 4-season fleet, managing group leads
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-surface-500 group-hover:text-amber-400" />
              </button>

              <button
                onClick={() => handleDemoClick('ADMIN')}
                className="w-full p-3.5 rounded-xl bg-surface-800/80 hover:bg-rose-600/20 border border-surface-700 hover:border-rose-500/50 flex items-center justify-between text-left transition group"
              >
                <div>
                  <strong className="text-xs text-white group-hover:text-rose-300 block">
                    🛡️ Safety Officer (Platform Admin)
                  </strong>
                  <span className="text-[11px] text-surface-400">
                    Audit logs, content moderation, user safety verification
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-surface-500 group-hover:text-rose-400" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
