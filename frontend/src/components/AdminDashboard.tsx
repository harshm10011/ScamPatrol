import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  BarChart3,
  Download,
  LayoutDashboard,
  RefreshCw,
  TrendingUp,
  Users,
  ShieldCheck,
  Trash2,
  Search,
  Filter,
  CheckCircle2,
  FileSpreadsheet,
} from 'lucide-react';
import { api } from '../api/client';
import { AdminAnalyticsData } from '../types';
import { ScamPatrolLogo } from './ScamPatrolLogo';

interface Props {
  onBackToCity: () => void;
}

type NavSectionId =
  | 'dashboard'
  | 'all_players'
  | 'category_performance'
  | 'score_trends';

const formatCategoryLabel = (key: string): string =>
  key.toLowerCase().replace(/_/g, ' ');

const formatDelta = (delta: number): string =>
  delta >= 0 ? `+${delta}%` : `${delta}%`;

export const AdminDashboard: React.FC<Props> = ({ onBackToCity }) => {
  const [data, setData] = useState<AdminAnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState<NavSectionId>('dashboard');
  const [playerSearchQuery, setPlayerSearchQuery] = useState('');
  const [playerFilter, setPlayerFilter] = useState<'ALL' | 'ACTIVE' | 'NEW'>('ALL');

  const fetchAnalytics = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.getAdminAnalytics();
      if (!res || !res.kpis || !res.category_error_rates || !res.recent_participants) {
        throw new Error('Unable to load pilot analytics data.');
      }
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch admin analytics.');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleResetAllData = async () => {
    const confirmed = window.confirm(
      '⚠️ PERMANENT RESET: Are you sure you want to reset all game data to 0? This will wipe all participant records, scores, assessments, and decision logs.'
    );
    if (!confirmed) return;

    try {
      setLoading(true);
      await api.resetAllData();
      localStorage.removeItem('csc_participant_id');
      localStorage.removeItem('csc_auth_token');
      await fetchAnalytics();
      alert('All simulation data has been reset to 0.');
    } catch (err: any) {
      alert(`Reset failed: ${err.message || 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  const navItemClass = (id: NavSectionId): string => {
    const isActive = activeNav === id;
    const base =
      'w-full py-2.5 px-4 rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-2.5 transition cursor-pointer select-none';
    if (isActive) {
      return `${base} bg-[#FFDB45] text-[#002452] border-2 border-[#002452] shadow-[2px_2px_0_#002452] scale-102`;
    }
    return `${base} text-white/80 hover:text-white hover:bg-white/10`;
  };

  // ---------------- VIEW 1: KPI CARDS ----------------
  const renderKpiCards = () => {
    if (!data) return null;
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Players */}
        <div className="bg-[#FFDB45] rounded-3xl p-6 border-4 border-[#002452] shadow-[6px_6px_0_#002452] space-y-2 text-[#002452]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#002452]/70">
              Total Players
            </span>
            <div className="w-9 h-9 rounded-xl bg-white border-2 border-[#002452] flex items-center justify-center text-[#002452] shadow-sm">
              <Users className="w-4 h-4 stroke-[2.8]" />
            </div>
          </div>
          <div className="text-4xl font-black text-[#002452] tracking-tight">
            {data.kpis.total_participants}
          </div>
          <div className="text-xs font-bold text-[#002452]/80">
            Enrolled study participants
          </div>
        </div>

        {/* Card 2: Total Decisions */}
        <div className="bg-[#86EFAC] rounded-3xl p-6 border-4 border-[#002452] shadow-[6px_6px_0_#002452] space-y-2 text-[#002452]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#002452]/70">
              Total Decisions
            </span>
            <div className="w-9 h-9 rounded-xl bg-white border-2 border-[#002452] flex items-center justify-center text-[#002452] shadow-sm">
              <Activity className="w-4 h-4 stroke-[2.8]" />
            </div>
          </div>
          <div className="text-4xl font-black text-[#002452] tracking-tight">
            {data.kpis.total_decisions_made}
          </div>
          <div className="text-xs font-bold text-[#002452]/80">
            Total scenario choices logged
          </div>
        </div>

        {/* Card 3: Pre vs Post Score */}
        <div className="bg-[#BAE6FD] rounded-3xl p-6 border-4 border-[#002452] shadow-[6px_6px_0_#002452] space-y-2 text-[#002452]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#002452]/70">
              Pre → Post Score
            </span>
            <div className="w-9 h-9 rounded-xl bg-white border-2 border-[#002452] flex items-center justify-center text-[#002452] shadow-sm">
              <TrendingUp className="w-4 h-4 stroke-[2.8]" />
            </div>
          </div>
          <div className="text-3xl font-black text-[#002452] tracking-tight tabular-nums">
            {data.kpis.avg_pre_test_score}% → {data.kpis.avg_post_test_score}%
          </div>
          <div className="text-xs font-bold text-[#002452]/80">
            Diagnostic learning advancement
          </div>
        </div>

        {/* Card 4: Avg Improvement Delta */}
        <div className="bg-[#FED7AA] rounded-3xl p-6 border-4 border-[#002452] shadow-[6px_6px_0_#002452] space-y-2 text-[#002452]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#002452]/70">
              Avg Improvement
            </span>
            <div className="w-9 h-9 rounded-xl bg-white border-2 border-[#002452] flex items-center justify-center text-[#002452] shadow-sm">
              <TrendingUp className="w-4 h-4 stroke-[2.8]" />
            </div>
          </div>
          <div className="text-4xl font-black text-emerald-800 tracking-tight tabular-nums">
            {formatDelta(data.kpis.avg_improvement_delta)}
          </div>
          <div className="text-xs font-bold text-[#002452]/80">
            Measured resilience gain
          </div>
        </div>
      </div>
    );
  };

  // ---------------- VIEW 2: CATEGORY ERROR RATES ----------------
  const renderCategoryErrorRateCard = (expanded: boolean = false) => {
    if (!data) return null;
    const categories = Object.entries(data.category_error_rates);

    return (
      <div className="bg-white rounded-3xl p-6 md:p-8 border-4 border-[#002452] shadow-[8px_8px_0_#002452] space-y-5 text-[#002452]">
        <div className="flex items-center justify-between pb-3 border-b-2 border-[#002452]/10">
          <div>
            <h3 className="font-black text-xl text-[#002452] uppercase tracking-tight">
              Category Error Rates & Threat Analysis
            </h3>
            <p className="text-xs font-bold text-[#002452]/70">
              Vulnerability hotspots across simulated threat vectors
            </p>
          </div>
          <span className="text-xs font-black px-3 py-1 rounded-full bg-[#FFDB45] text-[#002452] border-2 border-[#002452]">
            {categories.length} Threat Vectors
          </span>
        </div>

        {categories.length === 0 ? (
          <div className="py-8 text-center text-xs font-bold text-[#002452]/60">
            No telemetry recorded yet.
          </div>
        ) : (
          <div className="space-y-5">
            {categories.map(([category, stats]) => {
              const errorPct = Math.min(100, Math.max(0, stats.error_percentage));
              const isHigh = errorPct > 50;
              const isMedium = errorPct > 20 && errorPct <= 50;

              return (
                <div key={category} className="space-y-2 p-4 rounded-2xl bg-[#FFF9ED] border-2 border-[#002452] shadow-[2px_2px_0_#002452]">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-black uppercase tracking-wide text-sm text-[#002452]">
                        {formatCategoryLabel(category)}
                      </span>
                      <span
                        className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border border-[#002452] ${
                          isHigh
                            ? 'bg-red-400 text-white'
                            : isMedium
                            ? 'bg-[#FFDB45] text-[#002452]'
                            : 'bg-emerald-400 text-[#002452]'
                        }`}
                      >
                        {isHigh ? 'High Risk' : isMedium ? 'Moderate' : 'Resilient'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold text-[#002452]/70">
                        ({stats.miss_count} of {stats.total_attempts} missed)
                      </span>
                      <span className="font-black text-sm text-[#002452] tabular-nums">
                        {stats.error_percentage}%
                      </span>
                    </div>
                  </div>

                  <div className="w-full h-4 bg-white rounded-full border-2 border-[#002452] overflow-hidden p-0.5">
                    <div
                      className={`h-full rounded-full transition-all duration-500 border-r-2 border-[#002452] ${
                        isHigh ? 'bg-red-400' : isMedium ? 'bg-[#FFDB45]' : 'bg-emerald-400'
                      }`}
                      style={{ width: `${Math.max(4, errorPct)}%` }}
                    />
                  </div>

                  {expanded && (
                    <p className="text-[11px] font-semibold text-[#002452]/80 mt-1">
                      {category === 'BANKING_KYC'
                        ? 'Users frequently succumb to urgency timers and OTP requests disguised as KYC audits.'
                        : category === 'QR_PAYMENT'
                        ? 'Common misconception: scanning a QR code can receive money instead of debiting.'
                        : category === 'JOB_OFFER'
                        ? 'Deceptive daily telegram task lures claiming quick payouts with upfront deposits.'
                        : 'Phishing pages offering bogus lotteries and vouchers to harvest credentials.'}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  // ---------------- VIEW 3: SCORE TRENDS ----------------
  const renderScoreComparisonCard = () => {
    if (!data) return null;
    const { avg_pre_test_score, avg_post_test_score, avg_improvement_delta } = data.kpis;
    const maxVal = Math.max(avg_pre_test_score, avg_post_test_score, 100);

    const preHeightPct = Math.round((avg_pre_test_score / maxVal) * 100);
    const postHeightPct = Math.round((avg_post_test_score / maxVal) * 100);

    return (
      <div className="bg-white rounded-3xl p-6 md:p-8 border-4 border-[#002452] shadow-[8px_8px_0_#002452] space-y-6 text-[#002452]">
        <div className="flex items-center justify-between pb-3 border-b-2 border-[#002452]/10">
          <div>
            <h3 className="font-black text-xl text-[#002452] uppercase tracking-tight">
              Pre-Test vs Post-Test Progression
            </h3>
            <p className="text-xs font-bold text-[#002452]/70">
              Aggregated pre-intervention vs post-intervention study cohort performance
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs font-black">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-[#BAE6FD] border border-[#002452]" />
              Pre-Test
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-[#FFDB45] border border-[#002452]" />
              Post-Test
            </span>
          </div>
        </div>

        {/* SVG-based Bar Chart with Comic Aesthetic */}
        <div className="w-full h-64 bg-[#FFF9ED] rounded-2xl border-3 border-[#002452] shadow-[3px_3px_0_#002452] p-6 flex items-end justify-center gap-16 relative">
          {/* Subtle grid lines */}
          <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 opacity-15">
            <div className="border-b border-[#002452]" />
            <div className="border-b border-[#002452]" />
            <div className="border-b border-[#002452]" />
            <div className="border-b border-[#002452]" />
          </div>

          {/* Pre-Test Bar */}
          <div className="flex flex-col items-center gap-2 z-10">
            <span className="text-xs font-black text-[#002452] tabular-nums">
              {avg_pre_test_score}%
            </span>
            <div
              className="w-16 rounded-t-xl bg-[#BAE6FD] border-2 border-[#002452] shadow-[2px_2px_0_#002452] transition-all duration-700"
              style={{ height: `${Math.max(16, preHeightPct * 1.6)}px` }}
            />
            <span className="text-xs font-black uppercase text-[#002452]">Pre</span>
          </div>

          {/* Post-Test Bar */}
          <div className="flex flex-col items-center gap-2 z-10">
            <span className="text-xs font-black text-[#002452] tabular-nums">
              {avg_post_test_score}%
            </span>
            <div
              className="w-16 rounded-t-xl bg-[#FFDB45] border-2 border-[#002452] shadow-[2px_2px_0_#002452] transition-all duration-700"
              style={{ height: `${Math.max(16, postHeightPct * 1.6)}px` }}
            />
            <span className="text-xs font-black uppercase text-[#002452]">Post</span>
          </div>
        </div>

        {/* Callout Footer */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-[#FFF9ED] border-2 border-[#002452]">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-700 stroke-[2.8]" />
            <span className="text-xs font-black uppercase tracking-wider text-[#002452]">
              Cohort Improvement Delta:
            </span>
          </div>
          <span
            className={`text-lg font-black tabular-nums ${
              avg_improvement_delta >= 0 ? 'text-emerald-700' : 'text-red-600'
            }`}
          >
            {formatDelta(avg_improvement_delta)}
          </span>
        </div>
      </div>
    );
  };

  // ---------------- VIEW 4: PARTICIPANTS TABLE ----------------
  const renderParticipantsTable = () => {
    if (!data) return null;

    let filtered = data.recent_participants;
    if (playerFilter === 'ACTIVE') {
      filtered = filtered.filter((p) => p.scenarios_done > 0);
    } else if (playerFilter === 'NEW') {
      filtered = filtered.filter((p) => p.scenarios_done === 0);
    }

    if (playerSearchQuery.trim()) {
      const q = playerSearchQuery.toLowerCase().trim();
      filtered = filtered.filter((p) => p.participant_id.toLowerCase().includes(q));
    }

    return (
      <div className="bg-white rounded-3xl p-6 md:p-8 border-4 border-[#002452] shadow-[8px_8px_0_#002452] space-y-5 text-[#002452]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-[#002452]/10">
          <div>
            <h3 className="font-black text-xl text-[#002452] uppercase tracking-tight">
              Study Participants Directory
            </h3>
            <p className="text-xs font-bold text-[#002452]/70">
              Active trial participants, decisions logged, and assessment telemetry
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#002452]/50 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={playerSearchQuery}
                onChange={(e) => setPlayerSearchQuery(e.target.value)}
                placeholder="Search Agent ID..."
                className="pl-8 pr-3 py-1.5 rounded-full bg-[#FFF9ED] border-2 border-[#002452] text-xs font-bold text-[#002452] placeholder:text-[#002452]/40 focus:outline-none"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1 bg-[#FFF9ED] p-1 rounded-full border-2 border-[#002452]">
              {(['ALL', 'ACTIVE', 'NEW'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setPlayerFilter(f)}
                  className={`px-3 py-1 rounded-full text-[10px] font-black uppercase transition cursor-pointer ${
                    playerFilter === f
                      ? 'bg-[#002452] text-[#FFDB45]'
                      : 'text-[#002452] hover:bg-white/60'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <span className="text-xs font-black px-3 py-1.5 rounded-full bg-[#FFDB45] text-[#002452] border-2 border-[#002452]">
              {filtered.length} Enrolled
            </span>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-12 text-center text-xs font-bold text-[#002452]/60">
            No participants match your criteria.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border-2 border-[#002452]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FFDB45] border-b-2 border-[#002452] text-[#002452] text-xs font-black uppercase tracking-wider">
                  <th className="py-3 px-4">Player ID</th>
                  <th className="py-3 px-4">Enrolled Timestamp</th>
                  <th className="py-3 px-4 text-center">Score (XP)</th>
                  <th className="py-3 px-4 text-center">Scenarios Done</th>
                  <th className="py-3 px-4 text-right">Trial Status</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-[#002452]/10 text-xs font-bold">
                {filtered.map((p, idx) => {
                  const isActive = p.scenarios_done > 0;
                  return (
                    <tr
                      key={p.participant_id}
                      className={`hover:bg-[#FFF9ED] transition ${
                        idx % 2 === 0 ? 'bg-white' : 'bg-[#FFF9ED]/40'
                      }`}
                    >
                      <td className="py-3 px-4 font-mono font-black text-[#002452]">
                        {p.participant_id}
                      </td>
                      <td className="py-3 px-4 text-[#002452]/70 font-semibold">
                        {p.joined_at}
                      </td>
                      <td className="py-3 px-4 text-center font-black text-[#002452] tabular-nums">
                        {p.score} pts
                      </td>
                      <td className="py-3 px-4 text-center font-black text-[#002452] tabular-nums">
                        {p.scenarios_done}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span
                          className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-black uppercase border border-[#002452] shadow-sm ${
                            isActive
                              ? 'bg-emerald-300 text-emerald-950'
                              : 'bg-gray-200 text-gray-700'
                          }`}
                        >
                          {isActive ? 'Active Sentry' : 'Enrolled'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#FFF9ED] flex flex-col md:flex-row text-[#002452]">
      {/* LEFT SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-64 bg-[#002452] border-r-4 border-[#FFDB45] p-6 flex flex-col justify-between shrink-0 select-none shadow-xl">
        <div className="space-y-8">
          {/* Logo & Brand Header */}
          <div
            onClick={onBackToCity}
            className="cursor-pointer group flex flex-col gap-1.5"
            title="ScamPatrol — Return to Home"
          >
            <ScamPatrolLogo size="sm" variant="light" />
            <div className="flex items-center gap-1.5 pl-1">
              <span className="bg-purple-600 text-white text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full border border-purple-400 shadow-sm">
                ADMIN CONSOLE
              </span>
            </div>
          </div>

          {/* Interactive Navigation Links */}
          <nav className="space-y-2" aria-label="Admin Navigation">
            <div className="text-[10px] font-black uppercase tracking-widest text-white/60 px-3 mb-2">
              Telemetry Sections
            </div>
            <button
              type="button"
              onClick={() => setActiveNav('dashboard')}
              className={navItemClass('dashboard')}
            >
              <LayoutDashboard className="w-4 h-4 stroke-[2.5]" />
              <span>Dashboard</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveNav('all_players')}
              className={navItemClass('all_players')}
            >
              <Users className="w-4 h-4 stroke-[2.5]" />
              <span>All Players</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveNav('category_performance')}
              className={navItemClass('category_performance')}
            >
              <BarChart3 className="w-4 h-4 stroke-[2.5]" />
              <span>Category Stats</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveNav('score_trends')}
              className={navItemClass('score_trends')}
            >
              <TrendingUp className="w-4 h-4 stroke-[2.5]" />
              <span>Score Trends</span>
            </button>
          </nav>
        </div>

        {/* Back to City Button */}
        <div className="pt-6 border-t-2 border-white/10 space-y-3">
          <button
            type="button"
            onClick={onBackToCity}
            className="w-full py-3 px-4 rounded-full bg-white hover:bg-[#FFDB45] text-[#002452] border-2 border-[#002452] shadow-[2px_2px_0_#002452] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 stroke-[2.8]" />
            <span>Return To Home</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-6 md:p-10 space-y-8 overflow-y-auto">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-[#002452]/10">
          <div>
            <div className="inline-block bg-[#FFDB45] text-[#002452] border-2 border-[#002452] px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider mb-2 shadow-[2px_2px_0_#002452]">
              ScamPatrol Research & Analytics Platform
            </div>
            <h1 className="text-3xl sm:text-4xl font-black uppercase text-[#002452] tracking-tight">
              {activeNav === 'dashboard' && 'Admin & Research Analytics'}
              {activeNav === 'all_players' && 'Study Participants Roster'}
              {activeNav === 'category_performance' && 'Threat Vectors & Error Rates'}
              {activeNav === 'score_trends' && 'Diagnostic Score Progression'}
            </h1>
            <p className="text-xs sm:text-sm font-bold text-[#002452]/70">
              {activeNav === 'dashboard' &&
                'Live telemetry tracking participant decision latency, learning gains, and vulnerability patterns.'}
              {activeNav === 'all_players' &&
                'Detailed directory of all enrolled participants, decision counts, and active trial status.'}
              {activeNav === 'category_performance' &&
                'In-depth error distribution across banking KYC, reverse QR, job lures, and lottery scams.'}
              {activeNav === 'score_trends' &&
                'Pre-assessment vs post-assessment test score comparison and learning efficacy analysis.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchAnalytics}
              disabled={loading}
              className="p-3 bg-white border-2 border-[#002452] shadow-[2px_2px_0_#002452] rounded-full text-[#002452] hover:bg-[#FFDB45] transition cursor-pointer"
              title="Refresh Analytics"
            >
              <RefreshCw className={`w-4 h-4 stroke-[2.8] ${loading ? 'animate-spin' : ''}`} />
            </button>

            <button
              onClick={() => window.open(api.getExportCsvUrl(), '_blank')}
              className="px-5 py-2.5 rounded-full bg-white hover:bg-[#FFDB45] text-[#002452] border-2 border-[#002452] shadow-[2px_2px_0_#002452] text-xs font-black uppercase tracking-wider flex items-center gap-2 transition cursor-pointer"
            >
              <Download className="w-4 h-4 stroke-[2.8]" />
              <span>Export CSV</span>
            </button>

            <button
              onClick={handleResetAllData}
              disabled={loading}
              className="px-5 py-2.5 rounded-full bg-red-100 hover:bg-red-200 text-red-700 border-2 border-red-500 shadow-[2px_2px_0_#002452] text-xs font-black uppercase tracking-wider flex items-center gap-2 transition cursor-pointer"
              title="Reset all database records and participant sessions to 0"
            >
              <Trash2 className="w-4 h-4 stroke-[2.8]" />
              <span>Reset Data (0)</span>
            </button>
          </div>
        </div>

        {/* Loading / Error States */}
        {loading && !data && (
          <div className="py-20 flex flex-col items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full border-4 border-[#002452] border-t-[#FFDB45] animate-spin" />
            <span className="text-xs font-black text-[#002452] uppercase tracking-wider">
              Fetching Study Telemetry...
            </span>
          </div>
        )}

        {error && (
          <div className="p-6 bg-red-100 border-4 border-red-500 rounded-3xl text-red-900 space-y-3">
            <div className="flex items-center gap-2 font-black text-sm">
              <AlertCircle className="w-5 h-5 stroke-[2.5]" />
              <span>Telemetry Fetch Error</span>
            </div>
            <p className="text-xs font-bold">{error}</p>
            <button
              onClick={fetchAnalytics}
              className="px-4 py-2 bg-red-600 text-white rounded-full text-xs font-black uppercase tracking-wider shadow cursor-pointer"
            >
              Retry Connection
            </button>
          </div>
        )}

        {/* DYNAMIC CONTENT SWITCHER BASED ON activeNav */}
        {data && (
          <>
            {activeNav === 'dashboard' && (
              <div className="space-y-8 animate-fade-in">
                {renderKpiCards()}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {renderCategoryErrorRateCard(false)}
                  {renderScoreComparisonCard()}
                </div>
                {renderParticipantsTable()}
              </div>
            )}

            {activeNav === 'all_players' && (
              <div className="space-y-8 animate-fade-in">
                {renderKpiCards()}
                {renderParticipantsTable()}
              </div>
            )}

            {activeNav === 'category_performance' && (
              <div className="space-y-8 animate-fade-in">
                {renderCategoryErrorRateCard(true)}
              </div>
            )}

            {activeNav === 'score_trends' && (
              <div className="space-y-8 animate-fade-in">
                {renderScoreComparisonCard()}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
