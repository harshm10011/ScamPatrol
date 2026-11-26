import React, { useEffect, useState } from 'react';
import { GameSession, CategoryMasteryItem, BadgeItem } from '../types';
import { api } from '../api/client';
import { Shield, Flame, Award, BarChart2, Target, ArrowRight, CheckCircle2 } from 'lucide-react';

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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getParticipant(participantId).then((data) => {
      setMasteries(data.masteries || []);
      setBadges(data.badges || []);
      setLoading(false);
    });
  }, [participantId]);

  const categories = [
    { key: 'BANKING_KYC', label: 'Banking & KYC Fraud', color: '#38BDF8' },
    { key: 'QR_PAYMENT', label: 'Reverse QR & UPI Payments', color: '#20C997' },
    { key: 'JOB_OFFER', label: 'Fake Job & Task Scams', color: '#F5B942' },
    { key: 'LOTTERY_PRIZE', label: 'Prize & Lottery Phishing', color: '#F06464' },
  ];

  const getRank = (score: number) => {
    if (score >= 400) return { title: 'Cyber Guardian', color: '#20C997', icon: '👑' };
    if (score >= 250) return { title: 'Security Sentinel', color: '#38BDF8', icon: '🛡️' };
    if (score >= 100) return { title: 'Cyber Scout', color: '#F5B942', icon: '🧭' };
    return { title: 'Digital Rookie', color: '#94A3B8', icon: '🌱' };
  };

  const rank = getRank(session?.total_score || 0);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Top Banner: Rank & Stats */}
      <div className="p-6 md:p-8 rounded-3xl bg-slate-850 border border-sky-500/25 mb-8 shadow-cyber-card flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-slate-900 border-2 border-sky-400/40 flex items-center justify-center text-3xl shadow-inner">
            {rank.icon}
          </div>
          <div>
            <div className="text-xs uppercase font-extrabold tracking-widest text-slate-400">
              Current Guardian Rank
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white" style={{ color: rank.color }}>
              {rank.title}
            </h2>
            <div className="text-xs text-slate-400 mt-1">
              Participant ID: <code className="text-cyber-teal font-bold">{participantId}</code>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="flex items-center gap-4">
          <div className="px-5 py-3 rounded-2xl bg-slate-900 border border-slate-750 text-center">
            <div className="text-xs text-slate-400 font-bold mb-0.5">Total XP</div>
            <div className="text-xl font-extrabold text-cyber-teal">{session?.total_score || 0}</div>
          </div>

          <div className="px-5 py-3 rounded-2xl bg-slate-900 border border-slate-750 text-center">
            <div className="text-xs text-slate-400 font-bold mb-0.5">Best Streak</div>
            <div className="text-xl font-extrabold text-cyber-amber">{session?.best_streak || 0}</div>
          </div>

          <div className="px-5 py-3 rounded-2xl bg-slate-900 border border-slate-750 text-center">
            <div className="text-xs text-slate-400 font-bold mb-0.5">Badges</div>
            <div className="text-xl font-extrabold text-cyber-blue">{badges.length} / 5</div>
          </div>
        </div>
      </div>

      {/* Adaptive Training Call to Action */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-teal-950/60 via-slate-900 to-sky-950/60 border border-teal-500/30 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyber-teal mb-1">
            <Target className="w-4 h-4" />
            AI-Adaptive Practice Queue
          </div>
          <h3 className="text-lg font-bold text-white">Target Your Current Scam Weakness</h3>
          <p className="text-xs text-slate-300">
            The adaptive engine dynamically sequences simulations based on your past mistakes and mastery levels.
          </p>
        </div>

        <button
          onClick={onPracticeAdaptive}
          className="px-6 py-3 rounded-xl font-extrabold text-slate-950 bg-cyber-teal hover:bg-emerald-400 transition shadow-teal-glow flex items-center gap-2 text-xs shrink-0"
        >
          <span>Launch Adaptive Training</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Category Mastery Progress Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {categories.map((cat) => {
          const rec = masteries.find((m) => m.category === cat.key);
          const percentage = rec?.mastery_percentage || 0;
          const attempts = rec?.total_attempts || 0;
          const level = rec?.current_difficulty || 1;

          return (
            <div
              key={cat.key}
              className="p-5 rounded-2xl bg-slate-850/90 border border-slate-750 hover:border-slate-650 transition"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm text-white">{cat.label}</span>
                <span
                  className="text-xs font-extrabold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                >
                  {percentage}% Mastery
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden mb-3">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%`, backgroundColor: cat.color }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>{attempts} Scenarios Attempted</span>
                <span>Tier: Difficulty Level {level}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
