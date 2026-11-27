import React from 'react';
import { DecisionResult } from '../types';
import { Award, Flame, Lightbulb, ShieldAlert, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';

interface Props {
  result: DecisionResult;
  onContinue: () => void;
}

export const FeedbackModal: React.FC<Props> = ({ result, onContinue }) => {
  const masteryPercentage = Math.max(0, Math.min(100, result.mastery_percentage));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm select-none"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-lg bg-white border-4 border-[#002452] rounded-3xl shadow-[10px_10px_0_#002452] overflow-hidden flex flex-col max-h-[92vh] text-[#002452]">
        {/* Top Banner */}
        <div
          className={`w-full py-7 px-6 text-center shrink-0 border-b-4 border-[#002452] ${
            result.is_correct ? 'bg-[#22C55E]' : 'bg-[#EF4444]'
          }`}
        >
          <div className="w-12 h-12 mx-auto rounded-full bg-white border-2 border-[#002452] flex items-center justify-center mb-2 shadow-[2px_2px_0_#002452]">
            {result.is_correct ? (
              <CheckCircle2 className="w-8 h-8 text-[#22C55E] stroke-[3]" />
            ) : (
              <XCircle className="w-8 h-8 text-[#EF4444] stroke-[3]" />
            )}
          </div>
          <h2 className="text-3xl font-black uppercase tracking-tight text-white drop-shadow-[2px_2px_0_#002452]">
            {result.is_correct ? 'Threat Neutralized!' : 'Scam Slipped By!'}
          </h2>
          <p className="text-xs font-black text-white/90 mt-1 uppercase tracking-wider">
            {result.is_correct
              ? 'Flawless instinct! You recognized the threat signature.'
              : 'Watch out! This was an engineered scam attack.'}
          </p>
        </div>

        {/* Body */}
        <div className="px-6 py-6 space-y-4 overflow-y-auto bg-[#FFF9ED]">
          {/* Score & Streak Row */}
          <div className="flex items-center justify-between bg-white border-2 border-[#002452] rounded-2xl p-3.5 shadow-[2px_2px_0_#002452]">
            <div className="flex items-center gap-2">
              <span
                className={`text-2xl font-black tabular-nums ${
                  result.score_delta > 0
                    ? 'text-emerald-600'
                    : result.score_delta < 0
                    ? 'text-red-600'
                    : 'text-[#002452]'
                }`}
              >
                {result.score_delta > 0
                  ? `+${result.score_delta}`
                  : result.score_delta}{' '}
                pts
              </span>
              <span className="text-xs font-black uppercase text-[#002452]/60">
                Score Delta
              </span>
            </div>

            <div className="flex items-center gap-4">
              {result.current_streak > 1 && (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500 text-white border border-[#002452] text-xs font-black shadow-sm">
                  <Flame className="w-3.5 h-3.5 text-white fill-current" />
                  <span>{result.current_streak} Streak!</span>
                </div>
              )}
              <span className="text-xs font-black text-[#002452]">
                Total: {result.new_total_score}
              </span>
            </div>
          </div>

          {/* Explanation */}
          <div className="bg-white border-2 border-[#002452] rounded-2xl p-4 shadow-[2px_2px_0_#002452] space-y-1.5">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#002452]/60 block">
              Forensic Investigation Analysis
            </span>
            <p className="text-xs font-bold text-[#002452] leading-relaxed">
              {result.feedback_explanation}
            </p>
          </div>

          {/* Red Flags Identified */}
          {result.red_flags && result.red_flags.length > 0 && (
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-red-600 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-red-600 stroke-[2.8]" />
                <span>Identified Deception Flags</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {result.red_flags.map((flag, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center text-xs font-bold px-3 py-1 rounded-full bg-red-100 text-red-900 border-2 border-red-400"
                  >
                    🚩 {flag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Takeaway Tip */}
          {result.takeaway_tip && (
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#FFDB45] border-2 border-[#002452] shadow-[3px_3px_0_#002452]">
              <div className="w-8 h-8 rounded-xl bg-white border-2 border-[#002452] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <Lightbulb className="w-4 h-4 text-[#002452] stroke-[2.8]" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#002452] block mb-0.5">
                  Protective Rule of Thumb
                </span>
                <p className="text-xs font-bold text-[#002452] leading-relaxed">
                  {result.takeaway_tip}
                </p>
              </div>
            </div>
          )}

          {/* New Badge Notification */}
          {result.new_badge && (
            <div className="p-4 rounded-2xl bg-[#002452] border-3 border-[#FFDB45] text-white flex items-center gap-3.5 shadow-[4px_4px_0_#002452]">
              <div className="w-10 h-10 rounded-xl bg-[#FFDB45] text-[#002452] flex items-center justify-center shrink-0 border border-white">
                <Award className="w-6 h-6 stroke-[2.8]" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#FFDB45] block">
                  New Achievement Unlocked!
                </span>
                <span className="text-sm font-black text-white uppercase">
                  {result.new_badge.replace(/_/g, ' ')}
                </span>
              </div>
            </div>
          )}

          {/* Mastery Progress Bar */}
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-xs font-black uppercase text-[#002452]">
              <span>Category Mastery</span>
              <span className="font-mono">{masteryPercentage}%</span>
            </div>
            <div className="w-full h-3 bg-gray-200 rounded-full border-2 border-[#002452] overflow-hidden p-0.5">
              <div
                className="h-full bg-[#FFDB45] rounded-full transition-all duration-500 border-r-2 border-[#002452]"
                style={{ width: `${masteryPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="p-6 bg-white border-t-4 border-[#002452] shrink-0">
          <button
            type="button"
            onClick={onContinue}
            className="w-full py-4 rounded-full font-black text-base uppercase tracking-wider bg-[#002452] text-[#FFDB45] hover:bg-[#FFDB45] hover:text-[#002452] border-4 border-[#002452] shadow-[4px_4px_0_#002452] hover:scale-105 active:scale-95 transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Continue Patrol →</span>
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </button>
        </div>
      </div>
    </div>
  );
};
