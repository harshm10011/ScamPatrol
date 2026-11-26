import React, { useEffect, useState } from 'react';
import { AdminAnalyticsData } from '../types';
import { api } from '../api/client';
import { Shield, Download, Users, CheckCircle2, TrendingUp, AlertTriangle, ArrowLeft } from 'lucide-react';

interface Props {
  onBackToCity: () => void;
}

export const AdminDashboard: React.FC<Props> = ({ onBackToCity }) => {
  const [data, setData] = useState<AdminAnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getAdminAnalytics().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading || !data) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-cyber-blue font-bold animate-pulse">Loading Academic Pilot Analytics...</div>
      </div>
    );
  }

  const kpis = data.kpis;
  const categories = data.category_error_rates;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <button
            onClick={onBackToCity}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-cyber-blue hover:text-white mb-2 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Return to City
          </button>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white flex items-center gap-2">
            <span>Academic Research & Pilot Analytics</span>
            <span className="text-xs uppercase font-extrabold px-2.5 py-1 rounded bg-sky-500/10 text-sky-300 border border-sky-500/25">
              DSN3099
            </span>
          </h2>
          <p className="text-xs text-slate-400">
            Real-time cohort performance, error rates, and empirical improvement metrics
          </p>
        </div>

        {/* CSV Export Button */}
        <a
          href={api.getExportCsvUrl()}
          download="cyber_scam_city_pilot_data.csv"
          className="px-5 py-3 rounded-xl font-bold text-xs bg-cyber-teal hover:bg-emerald-400 text-slate-950 transition shadow-teal-glow flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          <span>Export Anonymized CSV Dataset</span>
        </a>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
        <div className="p-4 rounded-2xl bg-slate-850 border border-slate-750">
          <span className="text-[11px] font-bold text-slate-400 block mb-1">Participants</span>
          <span className="text-2xl font-black text-white">{kpis.total_participants}</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-850 border border-slate-750">
          <span className="text-[11px] font-bold text-slate-400 block mb-1">Sessions</span>
          <span className="text-2xl font-black text-white">{kpis.total_sessions}</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-850 border border-slate-750">
          <span className="text-[11px] font-bold text-slate-400 block mb-1">Decisions Made</span>
          <span className="text-2xl font-black text-cyber-blue">{kpis.total_decisions_made}</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-850 border border-slate-750">
          <span className="text-[11px] font-bold text-slate-400 block mb-1">Avg Pre-Test</span>
          <span className="text-2xl font-black text-slate-300">{kpis.avg_pre_test_score}%</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-850 border border-slate-750">
          <span className="text-[11px] font-bold text-slate-400 block mb-1">Avg Post-Test</span>
          <span className="text-2xl font-black text-cyber-teal">{kpis.avg_post_test_score}%</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-850 border border-teal-500/30">
          <span className="text-[11px] font-bold text-cyber-teal block mb-1">Net Gain (Δ)</span>
          <span className="text-2xl font-black text-cyber-teal">
            {kpis.avg_improvement_delta >= 0 ? `+${kpis.avg_improvement_delta}%` : `${kpis.avg_improvement_delta}%`}
          </span>
        </div>
      </div>

      {/* Category Vulnerability Breakdown */}
      <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 mb-8">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-cyber-amber" />
          Scam Category Error Rates & Vulnerability Analysis
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(categories).map(([catKey, stats]) => (
            <div key={catKey} className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="text-xs font-bold text-slate-300 mb-1">
                {catKey.replace('_', ' ')}
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-xl font-extrabold text-white">{stats.error_percentage}%</span>
                <span className="text-[11px] text-slate-400">Error Rate</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-cyber-coral"
                  style={{ width: `${stats.error_percentage}%` }}
                />
              </div>
              <div className="text-[10px] text-slate-500 mt-2">
                {stats.miss_count} misses / {stats.total_attempts} attempts
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Anonymized Participant Roster */}
      <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
          <Users className="w-4 h-4 text-cyber-blue" />
          Recent Anonymous Participants
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="text-[11px] font-bold uppercase text-slate-400 border-b border-slate-750">
              <tr>
                <th className="py-3 px-4">Anonymous ID</th>
                <th className="py-3 px-4">Joined At</th>
                <th className="py-3 px-4">Shield XP</th>
                <th className="py-3 px-4">Scenarios Solved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-mono">
              {data.recent_participants.map((p) => (
                <tr key={p.participant_id} className="hover:bg-slate-800/40 transition">
                  <td className="py-3 px-4 font-bold text-cyber-teal">{p.participant_id}</td>
                  <td className="py-3 px-4 text-slate-400 font-sans">{p.joined_at}</td>
                  <td className="py-3 px-4 text-white font-bold">{p.score}</td>
                  <td className="py-3 px-4 text-slate-300 font-sans">{p.scenarios_done}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
