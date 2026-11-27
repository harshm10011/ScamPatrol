import React from 'react';
import { GameSession, Participant } from '../types';
import { Trophy, Flame, Map, Award, ShieldCheck, BookOpen, User, LogOut, ShieldAlert, Target } from 'lucide-react';
import { ScamPatrolLogo } from './ScamPatrolLogo';

interface Props {
  participant: Participant | null;
  session: GameSession | null;
  currentScreen: string;
  isAdmin?: boolean;
  onNavigate: (screen: string) => void;
  onOpenBadges: () => void;
  onOpenLeaderboard?: () => void;
  onOpenAuth: () => void;
  onOpenProfile?: () => void;
  onOpenAdmin?: () => void;
  onLogout?: () => void;
}

export const CityHUD: React.FC<Props> = ({
  participant,
  session,
  currentScreen,
  isAdmin = false,
  onNavigate,
  onOpenBadges,
  onOpenLeaderboard,
  onOpenAuth,
  onOpenProfile,
  onOpenAdmin,
  onLogout,
}) => {
  const navItems = [
    { id: 'CITY', label: 'City Map', icon: Map },
    { id: 'PRE_TEST', label: 'Quiz', icon: Target },
    { id: 'PROTECT', label: 'Protect Yourself', icon: ShieldCheck },
    { id: 'BLOG', label: 'Scam Library', icon: BookOpen },
    ...(isAdmin ? [{ id: 'ADMIN', label: 'Admin Console', icon: ShieldAlert }] : []),
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#002452] border-b-4 border-[#FFDB45] px-4 lg:px-8 py-3 shadow-md select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
        {/* Left: Brand Logo & Participant Badge */}
        <div className="flex items-center gap-3">
          <div
            onClick={() => onNavigate('LANDING')}
            className="cursor-pointer select-none group"
            title="ScamPatrol — Return to Home"
          >
            <ScamPatrolLogo size="md" variant="light" />
          </div>

          {participant && (
            <button
              onClick={onOpenProfile || onOpenAuth}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border-2 border-white/20 text-xs font-bold text-[#FFDB45] transition cursor-pointer"
            >
              <span className="text-sm">{participant.avatar || '🕵️'}</span>
              <span>{participant.name || `Agent #${participant.id.slice(0, 6)}`}</span>
            </button>
          )}
        </div>

        {/* Center: Playful Comic Navigation Pills (Public view: City, Protect, Scam Library) */}
        <nav className="flex items-center gap-2 flex-wrap" aria-label="Primary navigation">
          {navItems.map(({ id, label, icon: Icon }) => {
            const isActive = currentScreen === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className={`px-4 py-1.5 rounded-full text-xs font-black tracking-wide uppercase flex items-center gap-1.5 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FFDB45] text-[#002452] border-2 border-[#002452] shadow-[2px_2px_0_#002452] scale-105'
                    : 'text-white hover:text-[#FFDB45] hover:bg-white/10 border border-transparent'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0 stroke-[2.5]" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Score, Streak, Badges & Profile Auth */}
        <div className="flex items-center gap-2.5">
          {session && (
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFDB45] text-[#002452] border-2 border-[#002452] shadow-[2px_2px_0_#002452] text-xs font-black tabular-nums">
              <Trophy className="w-3.5 h-3.5 text-[#002452] shrink-0 stroke-[2.8]" />
              <span>{session.total_score}</span>
              <span className="text-[10px] opacity-80">PTS</span>
            </div>
          )}

          {session && session.current_streak > 0 && (
            <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-orange-500 text-white border-2 border-[#002452] shadow-[2px_2px_0_#002452] text-xs font-black tabular-nums animate-pulse">
              <Flame className="w-3.5 h-3.5 text-white shrink-0 fill-current" />
              <span>{session.current_streak}</span>
            </div>
          )}

          <button
            type="button"
            onClick={onOpenBadges}
            className="px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wide flex items-center gap-1.5 bg-white text-[#002452] border-2 border-[#002452] shadow-[2px_2px_0_#002452] hover:bg-[#FFDB45] transition-all cursor-pointer"
          >
            <Award className="w-3.5 h-3.5 text-[#002452] stroke-[2.8]" />
            <span className="hidden sm:inline">Badges</span>
          </button>

          {onOpenLeaderboard && (
            <button
              type="button"
              onClick={onOpenLeaderboard}
              className="px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wide flex items-center gap-1.5 bg-[#FFDB45] text-[#002452] border-2 border-[#002452] shadow-[2px_2px_0_#002452] hover:bg-white hover:scale-105 transition-all cursor-pointer"
            >
              <Trophy className="w-3.5 h-3.5 text-[#002452] stroke-[2.8]" />
              <span className="hidden sm:inline">Leaderboard</span>
            </button>
          )}

          {participant ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenProfile || onOpenAuth}
                className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white hover:bg-[#FFDB45] border-2 border-[#002452] shadow-[2px_2px_0_#002452] text-[#002452] text-xs font-black uppercase flex items-center gap-1.5 transition cursor-pointer"
              >
                <span className="text-sm">{participant.avatar || '🕵️'}</span>
                <span className="hidden sm:inline">Profile</span>
              </button>
              {onLogout && (
                <button
                  type="button"
                  onClick={onLogout}
                  title="Sign Out"
                  className="p-1.5 rounded-full bg-white/10 text-white hover:text-red-400 hover:bg-white/20 transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4 stroke-[2.5]" />
                </button>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenAuth}
                className="px-4 sm:px-5 py-1.5 rounded-full bg-[#FFDB45] text-[#002452] font-black text-xs uppercase tracking-wider border-2 border-[#002452] shadow-[2px_2px_0_#002452] hover:scale-105 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5 stroke-[2.8]" />
                <span>Sign In / Profile</span>
              </button>
              {onOpenAdmin && !isAdmin && (
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  title="Admin Access"
                  className="text-[11px] font-bold text-white/50 hover:text-white px-1.5 py-1 transition cursor-pointer"
                >
                  Admin
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default CityHUD;
