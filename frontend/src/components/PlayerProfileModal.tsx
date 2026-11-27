import React, { useState } from 'react';
import { Participant, GameSession } from '../types';
import { api } from '../api/client';
import { X, Trophy, Flame, Award, Shield, Check, Edit2, LogOut, Sparkles } from 'lucide-react';

interface Props {
  participant: Participant;
  session: GameSession | null;
  onClose: () => void;
  onUpdateParticipant: (updated: Participant) => void;
  onLogout: () => void;
  onOpenBadges: () => void;
  onOpenAuth: () => void;
}

const AVATAR_OPTIONS = [
  { id: 'MAYOR', label: 'Mayor Detective', emoji: '🎩' },
  { id: 'SLEUTH', label: 'Cyber Sleuth', emoji: '🕵️' },
  { id: 'GUARDIAN', label: 'Shield Warden', emoji: '🛡️' },
  { id: 'HACKER', label: 'Ethical Hunter', emoji: '💻' },
  { id: 'FOX', label: 'Cyber Fox', emoji: '🦊' },
  { id: 'COP', label: 'Cyber Cop', emoji: '👮' },
  { id: 'HERO', label: 'Scam Slayer', emoji: '🦸' },
  { id: 'ROBOT', label: 'Sentinel Bot', emoji: '🤖' },
];

export const PlayerProfileModal: React.FC<Props> = ({
  participant,
  session,
  onClose,
  onUpdateParticipant,
  onLogout,
  onOpenBadges,
  onOpenAuth,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [codename, setCodename] = useState(participant.name || '');
  const [selectedAvatar, setSelectedAvatar] = useState(participant.avatar || '🕵️');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const getRank = (score: number) => {
    if (score >= 400) return { title: 'Legendary Scam Slayer', icon: '👑', color: 'bg-amber-400' };
    if (score >= 250) return { title: 'Security Sentinel', icon: '🛡️', color: 'bg-blue-400' };
    if (score >= 100) return { title: 'Cyber Detective', icon: '🔍', color: 'bg-emerald-400' };
    return { title: 'Rookie Investigator', icon: '🌱', color: 'bg-yellow-300' };
  };

  const rank = getRank(session?.total_score || 0);

  const handleSaveProfile = async () => {
    if (!codename.trim()) return;
    setIsSaving(true);
    try {
      const updated = await api.updateProfile(participant.id, {
        name: codename.trim(),
        avatar: selectedAvatar,
      });
      onUpdateParticipant(updated);
      setIsEditing(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2500);
    } catch (err) {
      console.error('Failed to update profile:', err);
      // Fallback update in state
      onUpdateParticipant({
        ...participant,
        name: codename.trim(),
        avatar: selectedAvatar,
      });
      setIsEditing(false);
    } finally {
      setIsSaving(false);
    }
  };

  const isGuest = !participant.email;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm select-none">
      <div className="relative max-w-lg w-full bg-white border-4 border-[#002452] rounded-3xl shadow-[10px_10px_0_#002452] text-[#002452] p-6 sm:p-8 max-h-[92vh] overflow-y-auto animate-modal-pop">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white hover:bg-red-500 hover:text-white text-[#002452] border-2 border-[#002452] shadow-[2px_2px_0_#002452] flex items-center justify-center transition font-black cursor-pointer"
        >
          <X className="w-4 h-4 stroke-[3]" />
        </button>

        {/* Header Badge */}
        <div className="flex items-center gap-2 mb-4">
          <span className="px-3 py-1 rounded-full bg-[#FFDB45] text-[#002452] border-2 border-[#002452] text-xs font-black uppercase tracking-wider shadow-[2px_2px_0_#002452]">
            Player Dossier
          </span>
          <span className="text-xs font-mono font-bold text-[#002452]/60">
            ID: {participant.id}
          </span>
        </div>

        {/* Profile Card Header */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FFF9ED] border-3 border-[#002452] shadow-[3px_3px_0_#002452] mb-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-16 h-16 rounded-2xl bg-[#FFDB45] border-3 border-[#002452] flex items-center justify-center text-3xl shadow-[2px_2px_0_#002452] shrink-0">
                {selectedAvatar.length <= 2 ? selectedAvatar : '🕵️'}
              </div>
              <div>
                <h3 className="text-xl font-black text-[#002452] uppercase leading-tight">
                  {participant.name || 'Anonymous Agent'}
                </h3>
                <p className="text-xs font-semibold text-[#002452]/70 mt-0.5">
                  {participant.email ? participant.email : 'Guest Cadet Account'}
                </p>
                <div className="inline-flex items-center gap-1.5 mt-1.5 px-2.5 py-0.5 rounded-full bg-white border border-[#002452] text-[11px] font-black text-[#002452]">
                  <span>{rank.icon}</span>
                  <span>{rank.title}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-3 py-1.5 rounded-full bg-white hover:bg-[#FFDB45] border-2 border-[#002452] text-xs font-black uppercase text-[#002452] shadow-[2px_2px_0_#002452] transition cursor-pointer flex items-center gap-1 shrink-0"
            >
              <Edit2 className="w-3 h-3 stroke-[2.5]" />
              <span>{isEditing ? 'Cancel' : 'Edit'}</span>
            </button>
          </div>

          {/* Edit Form */}
          {isEditing && (
            <div className="mt-4 pt-4 border-t-2 border-[#002452]/20 space-y-3">
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#002452] mb-1">
                  Choose Avatar:
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {AVATAR_OPTIONS.map((av) => (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => setSelectedAvatar(av.emoji)}
                      className={`p-2 rounded-xl border-2 flex flex-col items-center gap-0.5 transition cursor-pointer ${
                        selectedAvatar === av.emoji
                          ? 'bg-[#FFDB45] border-[#002452] shadow-[2px_2px_0_#002452] scale-105'
                          : 'bg-white border-[#002452]/40 hover:border-[#002452]'
                      }`}
                    >
                      <span className="text-2xl">{av.emoji}</span>
                      <span className="text-[10px] font-black truncate max-w-full text-[#002452]">
                        {av.label.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#002452] mb-1">
                  Agent Codename:
                </label>
                <input
                  type="text"
                  value={codename}
                  onChange={(e) => setCodename(e.target.value)}
                  placeholder="e.g. Inspector Cyber"
                  className="w-full px-3.5 py-2 rounded-xl bg-white border-2 border-[#002452] font-bold text-xs text-[#002452] focus:outline-none shadow-inner"
                />
              </div>

              <button
                onClick={handleSaveProfile}
                disabled={isSaving || !codename.trim()}
                className="w-full py-2.5 rounded-full bg-[#002452] text-[#FFDB45] hover:bg-[#FFDB45] hover:text-[#002452] border-2 border-[#002452] font-black text-xs uppercase tracking-wider shadow-[2px_2px_0_#002452] transition cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {isSaving ? (
                  <span>Saving Changes...</span>
                ) : (
                  <>
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Save Profile Changes</span>
                  </>
                )}
              </button>
            </div>
          )}

          {saveSuccess && (
            <div className="mt-2 text-xs font-black text-emerald-700 bg-emerald-100 p-2 rounded-xl border border-emerald-400 text-center animate-fade-in">
              ✓ Profile successfully updated!
            </div>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2.5 mb-6">
          <div className="p-3.5 rounded-2xl bg-white border-2 border-[#002452] shadow-[2px_2px_0_#002452] text-center">
            <Trophy className="w-5 h-5 text-[#002452] mx-auto mb-1 stroke-[2.5]" />
            <div className="text-lg font-black text-[#002452]">{session?.total_score || 0}</div>
            <div className="text-[10px] font-black uppercase text-[#002452]/60">Total XP</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#FFDB45] border-2 border-[#002452] shadow-[2px_2px_0_#002452] text-center">
            <Flame className="w-5 h-5 text-[#002452] mx-auto mb-1 fill-current" />
            <div className="text-lg font-black text-[#002452]">{session?.best_streak || 0}</div>
            <div className="text-[10px] font-black uppercase text-[#002452]">Best Streak</div>
          </div>

          <div
            onClick={onOpenBadges}
            className="p-3.5 rounded-2xl bg-white border-2 border-[#002452] shadow-[2px_2px_0_#002452] text-center hover:bg-[#FFDB45] transition cursor-pointer group"
          >
            <Award className="w-5 h-5 text-[#002452] mx-auto mb-1 stroke-[2.5]" />
            <div className="text-lg font-black text-[#002452]">View</div>
            <div className="text-[10px] font-black uppercase text-[#002452]/60 group-hover:text-[#002452]">Badges →</div>
          </div>
        </div>

        {/* Guest Warning / Upgrade CTA */}
        {isGuest && (
          <div className="p-4 rounded-2xl bg-[#FFDB45] border-3 border-[#002452] shadow-[3px_3px_0_#002452] mb-6 flex items-center justify-between gap-3">
            <div>
              <h4 className="text-xs font-black uppercase text-[#002452]">Guest Cadet Account</h4>
              <p className="text-[11px] font-bold text-[#002452]/80 mt-0.5">
                Save your scores across devices by creating a registered account.
              </p>
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenAuth();
              }}
              className="px-3.5 py-1.5 rounded-full bg-[#002452] text-[#FFDB45] hover:bg-white hover:text-[#002452] border-2 border-[#002452] text-xs font-black uppercase tracking-wider shrink-0 shadow-[2px_2px_0_#002452] transition cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-3 border-t-2 border-[#002452]/15">
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-2 border-[#002452] bg-white hover:bg-red-500 hover:text-white text-[#002452] text-xs font-black uppercase shadow-[2px_2px_0_#002452] transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Sign Out</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-full border-2 border-[#002452] bg-[#002452] text-[#FFDB45] hover:bg-[#FFDB45] hover:text-[#002452] text-xs font-black uppercase shadow-[2px_2px_0_#002452] transition cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerProfileModal;
