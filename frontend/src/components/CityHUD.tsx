import React from 'react';
import { GameSession } from '../types';
import { Shield, Flame, Map, BarChart3, Award, FileCheck2, UserCheck, Lock } from 'lucide-react';

interface Props {
  participantId: string | null;
  session: GameSession | null;
  currentScreen: string;
  onNavigate: (screen: string) => void;
  onOpenBadges: () => void;
}

export const CityHUD: React.FC<Props> = ({
  participantId,
  session,
  currentScreen,
  onNavigate,
  onOpenBadges,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full bg-slate-900/90 backdrop-blur-md border-b border-sky-500/20 px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
        {/* Brand & Participant ID */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyber-teal to-cyber-blue p-0.5 flex items-center justify-center shadow-teal-glow">
            <div className="w-full h-full bg-midnight rounded-[10px] flex items-center justify-center">
              <Shield className="w-5 h-5 text-cyber-teal" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-base tracking-wide text-white">CYBER SCAM CITY</h1>
              <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">
                DSN3099
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <UserCheck className="w-3.5 h-3.5 text-cyber-teal" />
              <span>{participantId || 'ANONYMOUS'}</span>
            </div>
          </div>
        </div>

        {/* Stats: Score & Streaks */}
        {session && (
          <div className="flex items-center gap-3">
            {/* Score */}
            <div className="flex items-center gap-2 bg-slate-850 border border-sky-500/25 px-3.5 py-1.5 rounded-xl">
              <Shield className="w-4 h-4 text-cyber-blue" />
              <div>
                <div className="text-[10px] uppercase text-slate-400 font-bold">Shield XP</div>
                <div className="text-sm font-extrabold text-cyber-teal">{session.total_score} PTS</div>
              </div>
            </div>

            {/* Streak */}
            <div className="flex items-center gap-2 bg-slate-850 border border-amber-500/30 px-3.5 py-1.5 rounded-xl">
              <Flame className="w-4 h-4 text-cyber-amber animate-pulse" />
              <div>
                <div className="text-[10px] uppercase text-slate-400 font-bold">Streak</div>
                <div className="text-sm font-extrabold text-cyber-amber">{session.current_streak} SAFE</div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Pills */}
        <nav className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('CITY')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              currentScreen === 'CITY'
                ? 'bg-cyber-blue text-slate-900 shadow-cyber-glow'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            City Map
          </button>

          <button
            onClick={() => onNavigate('DASHBOARD')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              currentScreen === 'DASHBOARD'
                ? 'bg-cyber-blue text-slate-900 shadow-cyber-glow'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            Mastery
          </button>

          <button
            onClick={onOpenBadges}
            className="px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 text-cyber-amber hover:bg-amber-500/10 transition border border-amber-500/30"
          >
            <Award className="w-3.5 h-3.5" />
            Badges
          </button>

          <button
            onClick={() => onNavigate('POST_TEST')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              currentScreen === 'POST_TEST'
                ? 'bg-cyber-teal text-slate-900 shadow-teal-glow'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            Post-Test
          </button>

          <button
            onClick={() => onNavigate('ADMIN')}
            className="px-2.5 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition flex items-center gap-1"
            title="Academic Research Portal"
          >
            <Lock className="w-3 h-3" />
            Admin
          </button>
        </nav>
      </div>
    </header>
  );
};
