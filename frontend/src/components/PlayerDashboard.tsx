import React, { useEffect, useState } from 'react';
import { GameSession, CategoryMasteryItem, BadgeItem } from '../types';
import { api } from '../api/client';
import { Target, ArrowRight } from 'lucide-react';

interface Props {
  participantId: string;
  session: GameSession | null;
  onPracticeAdaptive: () => void;
}

export const PlayerDashboard: React.FC<Props> = ({
  participantId,
  session,
  onPracticeAdaptive,
}) => {
  const [masteries, setMasteries] = useState<CategoryMasteryItem[]>([]);
  const [badges, setBadges] = useState<BadgeItem[]>([]);

  useEffect(() => {
    api.getParticipant(participantId).then((data) => {
      setMasteries(data.masteries || []);
      setBadges(data.badges || []);
    });
  }, [participantId]);

  const categories = [
    { key: 'BANKING_KYC', label: 'Banking & KYC Fraud', color: '#38BDF8' },
    { key: 'QR_PAYMENT', label: 'Reverse QR & UPI Payments', color: '#20C997' },
    { key: 'JOB_OFFER', label: 'Fake Job & Task Scams', color: '#F5B942' },
    { key: 'LOTTERY_PRIZE', label: 'Prize & Lottery Phishing', color: '#F06464' },
  ];

  const getRank = (score: number) => {
    if (score >= 400) return { title: 'Legendary Scam Slayer', icon: '👑' };
    if (score >= 250) return { title: 'Security Sentinel', icon: '🛡️' };
    if (score >= 100) return { title: 'Cyber Detective', icon: '🔍' };
    return { title: 'Rookie Investigator', icon: '🌱' };
  };

  const rank = getRank(session?.total_score || 0);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8 select-none text-[#002452]">
      {/* Top Banner: Rank & Stats */}
      <div className="p-6 md:p-8 rounded-3xl bg-white border-4 border-[#002452] shadow-[10px_10px_0_#002452] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-[#FFDB45] border-3 border-[#002452] flex items-center justify-center text-4xl shadow-[3px_3px_0_#002452]">
            {rank.icon}
          </div>
          <div>
            <div className="text-xs uppercase font-black tracking-widest text-[#002452]/60 mb-1">
              Current Scam Slayer Rank
            </div>
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#002452]">
              {rank.title}
            </h2>
            <div className="text-xs font-bold text-[#002452]/70 mt-1 font-mono">
              Agent #{participantId.slice(0, 8)}
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="flex items-center gap-3">
          <div className="px-5 py-3 rounded-2xl bg-[#FFF9ED] border-2 border-[#002452] shadow-[2px_2px_0_#002452] text-center">
            <div className="text-[11px] text-[#002452]/70 font-black uppercase mb-0.5">Total XP</div>
            <div className="text-2xl font-black text-[#002452]">{session?.total_score || 0}</div>
          </div>

          <div className="px-5 py-3 rounded-2xl bg-[#FFDB45] border-2 border-[#002452] shadow-[2px_2px_0_#002452] text-center">
            <div className="text-[11px] text-[#002452] font-black uppercase mb-0.5">Best Streak</div>
            <div className="text-2xl font-black text-[#002452]">🔥 {session?.best_streak || 0}</div>
          </div>

          <div className="px-5 py-3 rounded-2xl bg-[#FFF9ED] border-2 border-[#002452] shadow-[2px_2px_0_#002452] text-center">
            <div className="text-[11px] text-[#002452]/70 font-black uppercase mb-0.5">Badges</div>
            <div className="text-2xl font-black text-[#002452]">{badges.length} / 5</div>
          </div>
        </div>
      </div>

      {/* Adaptive Training Call to Action */}
      <div className="p-6 md:p-8 rounded-3xl bg-[#FFDB45] border-4 border-[#002452] shadow-[10px_10px_0_#002452] flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#002452] bg-white border-2 border-[#002452] px-3 py-1 rounded-full shadow-[2px_2px_0_#002452]">
            <Target className="w-4 h-4 text-[#002452] stroke-[2.8]" />
            <span>AI-Adaptive Training Protocol</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-[#002452] uppercase tracking-tight">
            Target Your Scam Weaknesses
          </h3>
          <p className="text-sm font-bold text-[#002452]/80 max-w-xl">
            Our adaptive algorithm tracks which fraudulent patterns challenge you most and simulates custom scenarios to level up your instincts.
          </p>
        </div>

        <button
          onClick={onPracticeAdaptive}
          className="px-8 py-4 rounded-full font-black text-sm uppercase tracking-wider bg-[#002452] text-[#FFDB45] hover:bg-white hover:text-[#002452] border-4 border-[#002452] shadow-[4px_4px_0_#002452] hover:scale-105 transition-all flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <span>Launch Adaptive Training</span>
          <ArrowRight className="w-4 h-4 stroke-[3]" />
        </button>
      </div>

      {/* Category Mastery Progress Section */}
      <div className="space-y-4">
        <h4 className="text-base font-black text-[#002452] uppercase tracking-wider">
          District & Threat Mastery Breakdown
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {categories.map((cat) => {
            const rec = masteries.find((m) => m.category === cat.key);
            const percentage = rec?.mastery_percentage || 0;
            const attempts = rec?.total_attempts || 0;
            const level = rec?.current_difficulty || 1;

            return (
              <div
                key={cat.key}
                className="p-5 rounded-3xl bg-white border-3 border-[#002452] shadow-[4px_4px_0_#002452] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-black text-sm text-[#002452]">{cat.label}</span>
                  <span className="text-xs font-black px-3 py-1 rounded-full bg-[#FFDB45] text-[#002452] border-2 border-[#002452]">
                    {percentage}% Mastery
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-3 bg-gray-200 border-2 border-[#002452] rounded-full overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full transition-all duration-500 bg-[#FFDB45] border-r-2 border-[#002452]"
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-xs font-bold text-[#002452]/70 pt-1">
                  <span>{attempts} Scenarios Completed</span>
                  <span className="bg-[#FFF9ED] border-2 border-[#002452] px-2.5 py-0.5 rounded-full text-[#002452] font-black">
                    Tier {level}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
