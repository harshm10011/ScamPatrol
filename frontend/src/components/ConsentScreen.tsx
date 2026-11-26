import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, UserCheck, ArrowRight } from 'lucide-react';

interface Props {
  onConsentComplete: () => void;
}

export const ConsentScreen: React.FC<Props> = ({ onConsentComplete }) => {
  const [consent1, setConsent1] = useState(true);
  const [consent2, setConsent2] = useState(true);

  const canProceed = consent1 && consent2;

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full bg-slate-850/95 border border-sky-500/30 p-6 md:p-8 rounded-3xl shadow-cyber-card backdrop-blur-md">
        {/* Header Icon */}
        <div className="w-14 h-14 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-cyber-teal mb-6">
          <ShieldCheck className="w-8 h-8" />
        </div>

        <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">Participant Consent & Ethics</h2>
        <p className="text-sm text-slate-300 mb-6 leading-relaxed">
          Welcome to the Cyber Scam City research and serious game project. Before entering the simulation, please review our research and data privacy commitment.
        </p>

        {/* Ethics Guarantees */}
        <div className="space-y-3 mb-8">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-900/60 border border-sky-500/15">
            <CheckCircle2 className="w-5 h-5 text-cyber-teal shrink-0 mt-0.5" />
            <div className="text-xs text-slate-300">
              <strong className="text-white block mb-0.5">Zero Personal Information (PII) Stored</strong>
              We do not ask for or store your name, email, phone number, or real credentials. You are assigned an anonymous identifier (e.g. <code>AGENT-XXXX</code>).
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-900/60 border border-sky-500/15">
            <CheckCircle2 className="w-5 h-5 text-cyber-teal shrink-0 mt-0.5" />
            <div className="text-xs text-slate-300">
              <strong className="text-white block mb-0.5">100% Simulated & Safe Sandbox</strong>
              All phone calls, SMS messages, and QR codes in this game are simulated within the application. Never input real banking passwords or actual OTPs.
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-900/60 border border-sky-500/15">
            <CheckCircle2 className="w-5 h-5 text-cyber-teal shrink-0 mt-0.5" />
            <div className="text-xs text-slate-300">
              <strong className="text-white block mb-0.5">Academic & Community Purpose</strong>
              Data gathered is strictly aggregated for serious game evaluation under DSN3099 (Engineering Projects in Community Service).
            </div>
          </div>
        </div>

        {/* Explicit Checkboxes */}
        <div className="space-y-3 mb-8">
          <label className="flex items-center gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={consent1}
              onChange={(e) => setConsent1(e.target.checked)}
              className="w-4 h-4 rounded border-sky-500/40 text-cyber-teal focus:ring-0 cursor-pointer accent-[#20C997]"
            />
            <span className="text-xs text-slate-300">
              I agree to participate in this educational cyber scam identification simulation.
            </span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={consent2}
              onChange={(e) => setConsent2(e.target.checked)}
              className="w-4 h-4 rounded border-sky-500/40 text-cyber-teal focus:ring-0 cursor-pointer accent-[#20C997]"
            />
            <span className="text-xs text-slate-300">
              I understand that my decision results will be anonymized for academic evaluation.
            </span>
          </label>
        </div>

        {/* Submit */}
        <button
          onClick={onConsentComplete}
          disabled={!canProceed}
          className={`w-full py-4 rounded-xl font-extrabold flex items-center justify-center gap-2 text-base transition ${
            canProceed
              ? 'bg-cyber-teal hover:bg-emerald-400 text-slate-900 shadow-teal-glow cursor-pointer'
              : 'bg-slate-700 text-slate-400 cursor-not-allowed opacity-60'
          }`}
        >
          <UserCheck className="w-5 h-5" />
          <span>I Consent — Begin Baseline Assessment</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
