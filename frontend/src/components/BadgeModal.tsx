import React, { useEffect, useState } from 'react';
import { BadgeItem } from '../types';
import { api } from '../api/client';
import { X, Award, ShieldCheck, KeyRound, QrCode, Search } from 'lucide-react';

interface Props {
  participantId: string;
  onClose: () => void;
}

export const BadgeModal: React.FC<Props> = ({ participantId, onClose }) => {
  const [earnedBadges, setEarnedBadges] = useState<string[]>([]);

  const ALL_BADGES = [
    {
      key: 'SCAM_SPOTTER',
      title: 'Scam Spotter',
      description: 'Completed your first 3 cyber scam simulations successfully.',
      icon: ShieldCheck,
      color: '#38BDF8',
    },
    {
      key: 'OTP_PROTECTOR',
      title: 'OTP Protector',
      description: 'Safely detected and neutralized high-pressure OTP theft calls.',
      icon: KeyRound,
      color: '#20C997',
    },
    {
      key: 'SAFE_SHOPPER',
      title: 'Safe Shopper',
      description: 'Mastered marketplace reverse QR-code fraud prevention.',
      icon: QrCode,
      color: '#F5B942',
    },
    {
      key: 'FRAUD_DETECTIVE',
      title: 'Fraud Detective',
      description: 'Achieved a 5-scenario correct decision streak without mistakes.',
      icon: Search,
      color: '#F06464',
    },
    {
      key: 'CYBER_GUARDIAN',
      title: 'Cyber Guardian',
      description: 'Reached 80%+ mastery across all cyber fraud categories in the city.',
      icon: Award,
      color: '#A78BFA',
    },
  ];

  useEffect(() => {
    api.getParticipant(participantId).then((data) => {
      const keys = (data.badges || []).map((b: BadgeItem) => b.badge_key);
      setEarnedBadges(keys);
    });
  }, [participantId]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative max-w-xl w-full bg-slate-900 border border-sky-500/30 rounded-3xl shadow-2xl p-6 md:p-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800/80 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-cyber-amber">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-white">Achievements & Badges</h3>
            <p className="text-xs text-slate-400">Unlock credentials through cyber defense mastery</p>
          </div>
        </div>

        <div className="space-y-3 mt-6">
          {ALL_BADGES.map((b) => {
            const isUnlocked = earnedBadges.includes(b.key);
            const Icon = b.icon;

            return (
              <div
                key={b.key}
                className={`p-4 rounded-2xl border transition flex items-center gap-4 ${
                  isUnlocked
                    ? 'bg-slate-850/90 border-sky-500/30 shadow-cyber-card'
                    : 'bg-slate-900/40 border-slate-800 opacity-50 grayscale'
                }`}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${b.color}25`, color: b.color }}
                >
                  <Icon className="w-6 h-6" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-sm text-white">{b.title}</h5>
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${
                        isUnlocked
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {isUnlocked ? 'UNLOCKED' : 'LOCKED'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{b.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
