import React, { useEffect, useState } from 'react';
import { LeaderboardEntry, LeaderboardResponse, Participant } from '../types';
import { api } from '../api/client';
import { Trophy, Flame, Target, Award, RefreshCw, X, ShieldCheck, UserCheck, Sparkles, AlertCircle } from 'lucide-react';

interface Props {
  currentParticipant: Participant | null;
  onClose: () => void;
  onOpenAuth?: () => void;
}

const AVATAR_MAP: Record<string, string> = {
  MAYOR: '🎩',
  SLEUTH: '🕵️',
  GUARDIAN: '🛡️',
  HACKER: '💻',
  FOX: '🦊',
  COP: '👮',
  HERO: '🦸',
  ROBOT: '🤖',
  DETECTIVE: '🕵️',
};

const getAvatarEmoji = (avatar?: string): string => {
  if (!avatar) return '🕵️';
  if (AVATAR_MAP[avatar]) return AVATAR_MAP[avatar];
  return avatar;
};

export const LeaderboardModal: React.FC<Props> = ({
  currentParticipant,
  onClose,
  onOpenAuth,
}) => {
  const [data, setData] = useState<LeaderboardResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const fetchLeaderboard = async () => {
    try {
      setRefreshing(true);
      setError(null);
      const res = await api.getLeaderboard();
      setData(res);
    } catch (err: any) {
      console.error('Failed to fetch leaderboard:', err);
      setError(err?.message || 'Could not load live leaderboard.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const isGuest = !currentParticipant?.email;
  const players = data?.players || [];
  const top1 = players[0];
  const top2 = players[1];
  const top3 = players[2];

  return (
    <div className="fixed inset-0 z-50 bg-[#002452]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-fade-in">
      <div className="bg-[#FFF9ED] border-4 border-[#002452] shadow-[10px_10px_0px_#002452] rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        {/* HEADER */}
        <div className="bg-[#FFDB45] border-b-4 border-[#002452] p-4 sm:p-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#002452] text-[#FFDB45] rounded-2xl border-3 border-[#002452] flex items-center justify-center text-2xl shadow-[3px_3px_0px_#002452]">
              🏆
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-[#002452] uppercase tracking-tight">
                  LIVE GLOBAL LEADERBOARD
                </h2>
                <span className="hidden sm:inline-flex items-center gap-1 bg-[#002452] text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                  <Sparkles size={11} className="text-[#FFDB45]" /> LIVE
                </span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#002452]/80 flex items-center gap-1.5 mt-0.5">
                <ShieldCheck size={14} className="text-emerald-700" />
                Verified Registered Agents Only • Guests Excluded
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchLeaderboard}
              disabled={refreshing}
              className="bg-white hover:bg-slate-100 text-[#002452] border-2 border-[#002452] shadow-[2px_2px_0px_#002452] p-2.5 rounded-xl font-black transition-all hover:translate-y-0.5 active:translate-y-1 flex items-center gap-1.5 text-xs"
              title="Refresh Leaderboard"
            >
              <RefreshCw size={15} className={refreshing ? 'animate-spin text-amber-600' : ''} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              onClick={onClose}
              className="bg-[#002452] text-[#FFDB45] hover:bg-red-500 hover:text-white border-2 border-[#002452] shadow-[2px_2px_0px_#002452] p-2 rounded-xl font-black transition-colors"
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* GUEST BANNER PROMPT */}
        {isGuest && (
          <div className="bg-[#FFF3CD] border-b-3 border-[#002452] px-4 py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 font-bold text-[#002452]">
              <AlertCircle size={16} className="text-amber-600 flex-shrink-0" />
              <span>
                Playing as <strong>Guest</strong>. Scores are not listed on the public board.
              </span>
            </div>
            {onOpenAuth && (
              <button
                onClick={() => {
                  onClose();
                  onOpenAuth();
                }}
                className="bg-[#002452] text-[#FFDB45] hover:bg-amber-500 hover:text-[#002452] px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border border-[#002452] transition-colors whitespace-nowrap"
              >
                Sign In / Sign Up →
              </button>
            )}
          </div>
        )}

        {/* CONTENT BODY */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center text-center">
              <div className="w-14 h-14 border-4 border-[#002452] border-t-[#FFDB45] rounded-full animate-spin mb-4" />
              <p className="font-black text-[#002452] uppercase text-sm tracking-wider">
                Decrypting Global Agent Scores...
              </p>
            </div>
          ) : error ? (
            <div className="py-12 bg-red-50 border-3 border-red-400 rounded-2xl p-6 text-center">
              <p className="text-red-700 font-bold mb-3">{error}</p>
              <button
                onClick={fetchLeaderboard}
                className="bg-[#002452] text-[#FFDB45] font-black px-5 py-2 rounded-xl text-sm border-2 border-[#002452]"
              >
                Retry Connection
              </button>
            </div>
          ) : players.length === 0 ? (
            <div className="py-16 text-center bg-white border-3 border-[#002452] shadow-[6px_6px_0px_#002452] rounded-3xl p-8">
              <div className="text-6xl mb-4">🏆</div>
              <h3 className="text-2xl font-black text-[#002452] uppercase mb-2">No Verified Agents Yet</h3>
              <p className="text-sm font-bold text-[#002452]/70 max-w-md mx-auto mb-6">
                Be the first citizen defender to sign up, conquer scam districts, and claim the #1 spot on the global leaderboard!
              </p>
              {onOpenAuth && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenAuth();
                  }}
                  className="bg-[#002452] text-[#FFDB45] font-black px-6 py-3 rounded-full text-sm uppercase tracking-wide border-2 border-[#002452] hover:scale-105 transition-transform"
                >
                  Create Your Agent Profile →
                </button>
              )}
            </div>
          ) : (
            <>
              {/* PODIUM TOP 3 */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 items-end pt-4 pb-2">
                {/* 2nd Place */}
                {top2 ? (
                  <div className="bg-slate-100 border-3 border-[#002452] shadow-[4px_4px_0px_#002452] rounded-2xl p-3 sm:p-4 text-center flex flex-col items-center">
                    <div className="text-2xl sm:text-3xl mb-1">🥈</div>
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white border-2 border-[#002452] rounded-2xl flex items-center justify-center text-2xl sm:text-3xl mb-2 shadow-[2px_2px_0px_#002452]">
                      {getAvatarEmoji(top2.avatar)}
                    </div>
                    <span className="font-black text-[#002452] text-xs sm:text-sm truncate max-w-full">
                      {top2.name}
                    </span>
                    <span className="text-xs font-bold text-slate-500 uppercase mt-0.5">Rank #2</span>
                    <div className="mt-2 bg-[#002452] text-[#FFDB45] font-black text-xs sm:text-sm px-2.5 py-1 rounded-full border border-[#002452]">
                      {top2.high_score} pts
                    </div>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-[#002452]/30 rounded-2xl p-4 text-center text-xs font-bold text-slate-400">
                    Rank #2 Open
                  </div>
                )}

                {/* 1st Place */}
                {top1 ? (
                  <div className="bg-[#FFDB45] border-4 border-[#002452] shadow-[6px_6px_0px_#002452] rounded-3xl p-4 sm:p-5 text-center flex flex-col items-center -translate-y-2">
                    <div className="text-3xl sm:text-4xl mb-1">👑</div>
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white border-3 border-[#002452] rounded-2xl flex items-center justify-center text-3xl sm:text-4xl mb-2 shadow-[3px_3px_0px_#002452]">
                      {getAvatarEmoji(top1.avatar)}
                    </div>
                    <span className="font-black text-[#002452] text-sm sm:text-base truncate max-w-full">
                      {top1.name}
                    </span>
                    <span className="text-[10px] sm:text-xs font-black text-[#002452]/70 uppercase tracking-widest mt-0.5">
                      Champion Detective
                    </span>
                    <div className="mt-2.5 bg-[#002452] text-[#FFDB45] font-black text-sm sm:text-base px-3.5 py-1.5 rounded-full border-2 border-[#002452] shadow-[2px_2px_0px_#002452]">
                      {top1.high_score} pts
                    </div>
                  </div>
                ) : null}

                {/* 3rd Place */}
                {top3 ? (
                  <div className="bg-amber-100 border-3 border-[#002452] shadow-[4px_4px_0px_#002452] rounded-2xl p-3 sm:p-4 text-center flex flex-col items-center">
                    <div className="text-2xl sm:text-3xl mb-1">🥉</div>
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white border-2 border-[#002452] rounded-2xl flex items-center justify-center text-2xl sm:text-3xl mb-2 shadow-[2px_2px_0px_#002452]">
                      {getAvatarEmoji(top3.avatar)}
                    </div>
                    <span className="font-black text-[#002452] text-xs sm:text-sm truncate max-w-full">
                      {top3.name}
                    </span>
                    <span className="text-xs font-bold text-amber-800 uppercase mt-0.5">Rank #3</span>
                    <div className="mt-2 bg-[#002452] text-[#FFDB45] font-black text-xs sm:text-sm px-2.5 py-1 rounded-full border border-[#002452]">
                      {top3.high_score} pts
                    </div>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-[#002452]/30 rounded-2xl p-4 text-center text-xs font-bold text-slate-400">
                    Rank #3 Open
                  </div>
                )}
              </div>

              {/* FULL TABLE OF PLAYERS */}
              <div className="bg-white border-3 border-[#002452] shadow-[6px_6px_0px_#002452] rounded-2xl overflow-hidden">
                <div className="bg-[#002452] text-white px-4 py-3 flex items-center justify-between text-xs font-black uppercase tracking-wider">
                  <div className="flex items-center gap-3">
                    <span className="w-8 text-center">Rank</span>
                    <span>Agent Codename</span>
                  </div>
                  <div className="flex items-center gap-4 sm:gap-8 pr-2">
                    <span className="hidden sm:inline-block w-16 text-center">Streak</span>
                    <span className="hidden sm:inline-block w-16 text-center">Solved</span>
                    <span className="hidden md:inline-block w-14 text-center">Badges</span>
                    <span className="w-18 text-right">High Score</span>
                  </div>
                </div>

                <div className="divide-y-2 divide-[#002452]/10 max-h-72 overflow-y-auto">
                  {players.map((p: LeaderboardEntry) => {
                    const isSelf = currentParticipant?.id === p.participant_id;
                    return (
                      <div
                        key={p.participant_id}
                        className={`px-4 py-3 flex items-center justify-between transition-colors ${
                          isSelf
                            ? 'bg-[#FFDB45]/30 border-l-6 border-[#002452]'
                            : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-8 h-8 rounded-xl font-black text-xs flex items-center justify-center border-2 border-[#002452] ${
                              p.rank === 1
                                ? 'bg-[#FFDB45] text-[#002452]'
                                : p.rank === 2
                                ? 'bg-slate-200 text-[#002452]'
                                : p.rank === 3
                                ? 'bg-amber-200 text-amber-900'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            #{p.rank}
                          </span>

                          <div className="text-xl flex-shrink-0">
                            {getAvatarEmoji(p.avatar)}
                          </div>

                          <div className="min-w-0 truncate">
                            <div className="flex items-center gap-1.5">
                              <span className="font-black text-sm text-[#002452] truncate">
                                {p.name}
                              </span>
                              {isSelf && (
                                <span className="bg-[#002452] text-[#FFDB45] text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider flex-shrink-0">
                                  YOU
                                </span>
                              )}
                              <span title="Verified Registered Agent">
                                <UserCheck size={13} className="text-emerald-600 flex-shrink-0" />
                              </span>
                            </div>
                            {p.joined_at && (
                              <p className="text-[10px] font-bold text-slate-400">
                                Active since {p.joined_at}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-4 sm:gap-8 pr-2 flex-shrink-0 font-black text-xs sm:text-sm">
                          <span className="hidden sm:inline-flex items-center justify-center gap-1 w-16 text-orange-600">
                            <Flame size={14} className="fill-orange-500" />
                            {p.best_streak}
                          </span>
                          <span className="hidden sm:inline-flex items-center justify-center gap-1 w-16 text-blue-700">
                            <Target size={14} />
                            {p.total_solved}
                          </span>
                          <span className="hidden md:inline-flex items-center justify-center gap-1 w-14 text-purple-700">
                            <Award size={14} />
                            {p.badge_count}
                          </span>
                          <span className="w-18 text-right font-black text-[#002452] text-sm sm:text-base">
                            {p.high_score.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>

        {/* FOOTER */}
        <div className="bg-[#FFF9ED] border-t-3 border-[#002452] p-4 px-6 flex items-center justify-between text-xs font-bold text-[#002452]/70">
          <span>
            {players.length} Registered Agent{players.length === 1 ? '' : 's'} Ranked
          </span>
          <button
            onClick={onClose}
            className="bg-[#002452] text-[#FFDB45] hover:bg-slate-800 px-6 py-2 rounded-full font-black uppercase text-xs tracking-wider border-2 border-[#002452] shadow-[2px_2px_0px_#002452]"
          >
            Back to Mission
          </button>
        </div>
      </div>
    </div>
  );
};
