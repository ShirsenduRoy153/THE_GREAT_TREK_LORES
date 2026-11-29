import React from 'react';
import {
  Compass,
  Users,
  ShieldCheck,
  Mountain,
  Lock,
  ArrowRight,
  Sparkles,
  Tent,
  HeartPulse,
  Award,
  Camera,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface GatewayLandingProps {
  onSelectRole: (role: 'TREKKER' | 'ORGANIZER', action: 'EXPLORE' | 'LOGIN') => void;
  onAdminLogin: () => void;
}

export const GatewayLanding: React.FC<GatewayLandingProps> = ({
  onSelectRole,
  onAdminLogin,
}) => {
  const { quickDemoLogin } = useAuth();

  return (
    <div className="min-h-screen bg-surface-950 text-slate-100 flex flex-col justify-between selection:bg-brand-500 selection:text-white">
      {/* Top Header */}
      <header className="border-b border-surface-800/80 bg-surface-900/60 backdrop-blur-md sticky top-0 z-40 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-brand-600/20 border border-brand-500/40 p-2 rounded-xl text-brand-400 shadow-md">
              <Compass className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-white block">
                THE GREAT TREK LORES
              </span>
              <span className="text-[10px] text-surface-400 font-medium tracking-wider uppercase">
                Zero-Cost Alpine Community & Matchmaking Portal
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onAdminLogin}
              className="flex items-center gap-1.5 text-xs text-surface-400 hover:text-white bg-surface-800/80 hover:bg-surface-750 border border-surface-700/80 px-3 py-1.5 rounded-lg transition-all shadow-sm"
              title="Platform Safety & Admin Portal"
            >
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span>Admin Portal</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col justify-center px-6 py-12 md:py-16 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            First Find Your Tribe, Then Conquer The Summit
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
            Connect With Companions. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-emerald-400 to-teal-300">
              Form Your Squad. Match With Verified Agencies.
            </span>
          </h1>
          <p className="mt-4 text-sm md:text-base text-surface-300 max-w-2xl mx-auto leading-relaxed">
            Solo trekkers build their authentic mountain lore with 1 highlight photo & linked Instagram reels, form companion squads, and only then approach verified IMF agencies with 4-season tents and certified guides.
          </p>
        </div>

        {/* Dual Bifurcated Cards (Trekker vs Organizer) */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto w-full">
          {/* 1. FOR TREKKERS */}
          <div className="group relative rounded-3xl bg-gradient-to-b from-surface-900 to-surface-925 border border-surface-800 hover:border-brand-500/60 p-8 shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-3xl group-hover:bg-brand-500/20 transition-all" />
            
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-500/15 border border-brand-500/30 flex items-center justify-center text-brand-400">
                  <Mountain className="w-7 h-7" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brand-500/15 text-brand-300 border border-brand-500/30">
                  Community & Companions
                </span>
              </div>

              <h2 className="text-2xl font-black text-white tracking-tight group-hover:text-brand-300 transition-colors">
                I am a Trekker / Backpacker
              </h2>
              <p className="text-xs text-surface-400 mt-2 leading-relaxed">
                Build your personal Mountain Lore book, log your conquered peaks with 1 highlight photo and linked Instagram reels, and find verified companion squads for high-altitude expeditions.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-2.5 text-xs text-surface-300">
                  <Camera className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                  <span><strong>Zero Storage Lore Book:</strong> 1 highlight picture + story + Instagram reel link per trek.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-surface-300">
                  <Users className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                  <span><strong>Companion Squads:</strong> Form cohorts of 4–6 solo friends with date flexibility.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-surface-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Private Squad Chat:</strong> Safe planning space without agency intrusion.</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-surface-800 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onSelectRole('TREKKER', 'LOGIN')}
                className="flex-1 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-lg shadow-brand-950 flex items-center justify-center gap-2 transition-all"
              >
                <span>Trekker Sign In / Register</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onSelectRole('TREKKER', 'EXPLORE')}
                className="px-4 py-3 rounded-xl bg-surface-800 hover:bg-surface-750 border border-surface-700 text-surface-200 text-xs font-semibold transition-all"
              >
                Explore Squads First
              </button>
            </div>
          </div>

          {/* 2. FOR ORGANIZERS */}
          <div className="group relative rounded-3xl bg-gradient-to-b from-surface-900 to-surface-925 border border-surface-800 hover:border-amber-500/60 p-8 shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-all" />
            
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  Business & Operations
                </span>
              </div>

              <h2 className="text-2xl font-black text-white tracking-tight group-hover:text-amber-300 transition-colors">
                I am a Trekking Agency / Guide
              </h2>
              <p className="text-xs text-surface-400 mt-2 leading-relaxed">
                Operate a verified mountain business profile. Showcase your IMF licenses, 4-season tents, high-altitude oxygen fleet, and certified guides to receive ready-formed companion squad pitches.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-2.5 text-xs text-surface-300">
                  <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Accreditation Crest:</strong> IMF & State Tourism verified badges and public license.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-surface-300">
                  <Tent className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Safety Fleet & Equipment:</strong> 4-season geodesic tents, medical oxygen, satellite SOS.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-surface-300">
                  <HeartPulse className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span><strong>Ready Squad Inquiries:</strong> Receive pre-formed groups of 4–8 ready-to-book friends.</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-surface-800 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onSelectRole('ORGANIZER', 'LOGIN')}
                className="flex-1 px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow-lg shadow-amber-950 flex items-center justify-center gap-2 transition-all"
              >
                <span>Agency Sign In / Register</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onSelectRole('ORGANIZER', 'EXPLORE')}
                className="px-4 py-3 rounded-xl bg-surface-800 hover:bg-surface-750 border border-surface-700 text-surface-200 text-xs font-semibold transition-all"
              >
                Explore Agency Portal
              </button>
            </div>
          </div>
        </div>

        {/* Recruiter 1-Click Demo Bar */}
        <div className="mt-12 p-4 rounded-2xl bg-surface-900/60 border border-surface-800/80 max-w-4xl mx-auto w-full text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-surface-400 block mb-3">
            ⚡ Quick 1-Click Persona Previews (Instant Recruiter Logins)
          </span>
          <div className="flex flex-wrap justify-center gap-2.5">
            <button
              onClick={() => quickDemoLogin('USER')}
              className="px-3.5 py-1.5 rounded-lg bg-surface-800 hover:bg-surface-700 border border-surface-700 text-xs text-brand-300 font-medium transition"
            >
              🧗 Aarav Sharma (Solo Trekker)
            </button>
            <button
              onClick={() => quickDemoLogin('USER')}
              className="px-3.5 py-1.5 rounded-lg bg-surface-800 hover:bg-surface-700 border border-surface-700 text-xs text-emerald-300 font-medium transition"
            >
              🎒 Priya Patel (Squad Companion)
            </button>
            <button
              onClick={() => quickDemoLogin('ORGANIZER')}
              className="px-3.5 py-1.5 rounded-lg bg-surface-800 hover:bg-surface-700 border border-surface-700 text-xs text-amber-300 font-medium transition"
            >
              🏔️ Vikram Negi (Himalayan Escapes Agency)
            </button>
            <button
              onClick={() => quickDemoLogin('ADMIN')}
              className="px-3.5 py-1.5 rounded-lg bg-surface-800 hover:bg-surface-700 border border-surface-700 text-xs text-rose-300 font-medium transition"
            >
              🛡️ Safety Officer (Admin)
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-surface-800 py-6 text-center text-xs text-surface-500 bg-surface-950">
        The Great Trek Lores • Built for Zero-Cost Permanent Portfolio Hosting
      </footer>
    </div>
  );
};
