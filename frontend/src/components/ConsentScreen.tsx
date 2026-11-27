import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

interface Props {
  onConsentComplete: () => void;
}

export const ConsentScreen: React.FC<Props> = ({ onConsentComplete }) => {
  const [consent1, setConsent1] = useState(true);
  const [consent2, setConsent2] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const canProceed = consent1 && consent2;

  const handleProceed = async () => {
    if (!canProceed || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await onConsentComplete();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-8 bg-[#FFF9ED]">
      <div className="max-w-2xl w-full bg-white border-4 border-[#002452] p-8 md:p-10 rounded-3xl shadow-[10px_10px_0_#002452] text-[#002452]">
        {/* Header Icon */}
        <div className="w-16 h-16 rounded-3xl bg-[#FFDB45] border-3 border-[#002452] flex items-center justify-center text-3xl shadow-[4px_4px_0_#002452] mb-6">
          🛡️
        </div>

        <div className="inline-block bg-[#FFDB45] text-[#002452] border-2 border-[#002452] px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-2 shadow-[2px_2px_0_#002452]">
          Research & Participant Ethics
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-[#002452] mb-2 uppercase tracking-tight">
          Scam Slayer Mission Clearance
        </h2>
        <p className="text-sm font-bold text-[#002452]/80 mb-6 leading-relaxed">
          Welcome to the ScamPatrol research and serious game project. Before entering the simulation, please review our research and data privacy commitment.
        </p>

        {/* Ethics Guarantees */}
        <div className="space-y-3 mb-8">
          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#FFF9ED] border-2 border-[#002452] shadow-[2px_2px_0_#002452]">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 stroke-[3]" />
            <div className="text-xs font-bold text-[#002452] leading-relaxed">
              <strong className="text-[#002452] font-black text-sm block mb-0.5 uppercase">Zero Personal Information (PII) Stored</strong>
              We do not ask for or store your name, email, phone number, or real banking credentials. You are assigned an anonymous identifier (e.g. <code>AGENT-XXXX</code>).
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#FFF9ED] border-2 border-[#002452] shadow-[2px_2px_0_#002452]">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 stroke-[3]" />
            <div className="text-xs font-bold text-[#002452] leading-relaxed">
              <strong className="text-[#002452] font-black text-sm block mb-0.5 uppercase">100% Simulated & Safe Sandbox</strong>
              All phone calls, SMS messages, and QR codes in this game are simulated within the application. Never input real banking passwords or actual OTPs.
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#FFF9ED] border-2 border-[#002452] shadow-[2px_2px_0_#002452]">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 stroke-[3]" />
            <div className="text-xs font-bold text-[#002452] leading-relaxed">
              <strong className="text-[#002452] font-black text-sm block mb-0.5 uppercase">Academic & Community Service Purpose</strong>
              Data gathered is strictly aggregated for serious game evaluation under DSN3099 (Engineering Projects in Community Service).
            </div>
          </div>
        </div>

        {/* Explicit Checkboxes */}
        <div className="space-y-3.5 mb-8">
          <label className="flex items-center gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={consent1}
              onChange={(e) => setConsent1(e.target.checked)}
              className="w-5 h-5 accent-[#002452] rounded border-2 border-[#002452]"
            />
            <span className="text-xs font-black text-[#002452]">
              I confirm that I understand this is an educational simulation sandbox.
            </span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={consent2}
              onChange={(e) => setConsent2(e.target.checked)}
              className="w-5 h-5 accent-[#002452] rounded border-2 border-[#002452]"
            />
            <span className="text-xs font-black text-[#002452]">
              I consent to the anonymous collection of decision time and response data for serious game research.
            </span>
          </label>
        </div>

        {/* Action Button */}
        <button
          onClick={handleProceed}
          disabled={!canProceed || isSubmitting}
          className={`w-full py-4 rounded-full font-black text-base uppercase tracking-wider flex items-center justify-center gap-2 border-4 border-[#002452] shadow-[5px_5px_0_#002452] transition-all ${
            canProceed && !isSubmitting
              ? 'bg-[#002452] hover:bg-[#FFDB45] text-[#FFDB45] hover:text-[#002452] cursor-pointer hover:translate-x-0.5 hover:translate-y-0.5'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-60'
          }`}
        >
          {isSubmitting ? (
            <>
              <span className="animate-spin text-xl">⏳</span>
              <span>Securing Agent Clearance...</span>
            </>
          ) : (
            <>
              <span>Give Clearance & Enter Diagnostic Quiz</span>
              <ArrowRight className="w-5 h-5 stroke-[3]" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
