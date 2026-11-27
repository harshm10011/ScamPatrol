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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm select-none">
      <div className="relative max-w-xl w-full bg-white border-4 border-[#002452] rounded-3xl shadow-[10px_10px_0_#002452] text-[#002452] p-6 md:p-8 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white hover:bg-red-500 hover:text-white text-[#002452] border-2 border-[#002452] shadow-[2px_2px_0_#002452] flex items-center justify-center transition font-black cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        <div className="flex items-center gap-3.5 mb-2">
          <div className="w-12 h-12 rounded-2xl bg-[#FFDB45] border-3 border-[#002452] text-[#002452] flex items-center justify-center text-2xl shadow-[3px_3px_0_#002452]">
            🏆
          </div>
          <div>
            <h3 className="text-2xl font-black text-[#002452] uppercase tracking-tight">Achievements & Badges</h3>
            <p className="text-xs font-bold text-[#002452]/70">Unlock credentials through scam defense mastery</p>
          </div>
        </div>

        <div className="space-y-3 mt-6">
          {ALL_BADGES.map((b) => {
            const isUnlocked = earnedBadges.includes(b.key);
            const Icon = b.icon;

            return (
              <div
                key={b.key}
                className={`p-4 rounded-2xl border-2 transition flex items-center gap-4 ${
                  isUnlocked
                    ? 'bg-[#FFF9ED] border-[#002452] shadow-[3px_3px_0_#002452]'
                    : 'bg-gray-100 border-gray-300 opacity-60 grayscale'
                }`}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border-2 border-[#002452] shadow-sm"
                  style={{ backgroundColor: isUnlocked ? b.color : '#E2E8F0', color: isUnlocked ? '#002452' : '#94A3B8' }}
                >
                  <Icon className="w-6 h-6 stroke-[2.8]" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-0.5">
                    <h5 className="font-black text-sm text-[#002452] uppercase">{b.title}</h5>
                    <span
                      className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border-2 ${
                        isUnlocked
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-600'
                          : 'bg-gray-200 text-gray-500 border-gray-400'
                      }`}
                    >
                      {isUnlocked ? '✓ UNLOCKED' : 'LOCKED'}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#002452]/80">{b.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
