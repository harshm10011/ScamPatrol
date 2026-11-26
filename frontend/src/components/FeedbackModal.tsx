import React from 'react';
import { DecisionResult } from '../types';
import { ShieldCheck, ShieldAlert, Award, ArrowRight, AlertTriangle, Lightbulb } from 'lucide-react';

interface Props {
  result: DecisionResult;
  onContinue: () => void;
}

export const FeedbackModal: React.FC<Props> = ({ result, onContinue }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
      <div className="max-w-xl w-full bg-slate-900 border border-sky-500/30 rounded-3xl shadow-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto">
        {/* Result Header Badge */}
        <div className="text-center mb-6">
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg ${
              result.is_correct
                ? 'bg-emerald-500/20 text-cyber-teal border border-cyber-teal shadow-teal-glow'
                : 'bg-rose-500/20 text-cyber-coral border border-cyber-coral'
            }`}
          >
            {result.is_correct ? <ShieldCheck className="w-10 h-10" /> : <ShieldAlert className="w-10 h-10" />}
          </div>

          <span
            className={`text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full border ${
              result.is_correct
                ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                : 'bg-rose-500/10 text-rose-300 border-rose-500/30'
            }`}
          >
            {result.is_correct ? 'SAFE DECISION' : 'VULNERABILITY EXPOSED'}
          </span>

          <h3 className="text-2xl font-black text-white mt-2">
            {result.is_correct
              ? `Shield Defended! +${result.score_delta} XP`
              : `Security Compromised (${result.score_delta} XP)`}
          </h3>

          {/* New Badge Notice */}
          {result.new_badge && (
            <div className="mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-cyber-amber text-xs font-bold animate-bounce">
              <Award className="w-4 h-4" />
              <span>NEW BADGE UNLOCKED: {result.new_badge}!</span>
            </div>
          )}
        </div>

        {/* Feedback Explanation */}
        <div className="p-4 rounded-2xl bg-slate-850 border border-slate-750 mb-5">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
            Analysis
          </div>
          <p className="text-xs md:text-sm text-slate-200 leading-relaxed font-normal">
            {result.feedback_explanation}
          </p>
        </div>

        {/* Red Flags Breakdown */}
        {result.red_flags.length > 0 && (
          <div className="mb-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-cyber-amber" />
              Critical Red Flags Present in this Scenario
            </h4>
            <div className="space-y-2">
              {result.red_flags.map((flag, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-950/70 border border-amber-500/20 text-xs text-amber-200/90 flex items-start gap-2"
                >
                  <span className="font-bold text-cyber-amber shrink-0">🚩</span>
                  <span>{flag}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Real-Life Action Takeaway */}
        {result.takeaway_tip && (
          <div className="p-4 rounded-2xl bg-sky-950/40 border border-sky-500/30 mb-6 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-cyber-blue shrink-0 mt-0.5" />
            <div>
              <strong className="text-xs font-bold text-sky-200 block mb-0.5">
                Real-World Defense Protocol
              </strong>
              <p className="text-xs text-slate-300 leading-relaxed">{result.takeaway_tip}</p>
            </div>
          </div>
        )}

        {/* Continue Button */}
        <button
          onClick={onContinue}
          className="w-full py-4 rounded-xl font-extrabold text-slate-950 bg-cyber-teal hover:bg-emerald-400 transition shadow-teal-glow flex items-center justify-center gap-2 text-sm"
        >
          <span>Continue Simulation</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
