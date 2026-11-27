import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight } from 'lucide-react';

interface Props {
  onComplete: () => void;
  message?: string;
}

const SCAM_TIPS = [
  "Tip #1: Real banks never ask you to transfer funds to 'keep them safe'.",
  "Tip #2: Scanning a QR code ALWAYS deducts money from your account, never credits it.",
  "Tip #3: There is NO legal provision called 'Digital Arrest' in Indian or international law.",
  "Tip #4: Scammers clone voices in 3 seconds. Establish a secret family safe word for emergencies.",
  "Tip #5: Legitimate companies never pay ₹150 for liking YouTube videos or ask for crypto deposits.",
  "Tip #6: Electricity boards never cut off power with a same-day SMS asking you to call an officer.",
];

export const LoadingScreen: React.FC<Props> = ({ onComplete, message }) => {
  const [progress, setProgress] = useState(15);
  const [tipIndex, setTipIndex] = useState(0);
  const [statusText, setStatusText] = useState('Initializing Cyber Threat Engine...');

  useEffect(() => {
    // Cycle tips
    const tipInterval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % SCAM_TIPS.length);
    }, 2800);

    // Progress bar simulation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(onComplete, 400);
          return 100;
        }
        const delta = Math.floor(Math.random() * 15) + 8;
        const next = Math.min(100, prev + delta);
        if (next > 40 && next <= 70) {
          setStatusText('Loading City Districts & Threat Scenarios...');
        } else if (next > 70 && next < 100) {
          setStatusText('Calibrating Defense Subsystems & NPC Audio...');
        } else if (next >= 100) {
          setStatusText('All Systems Go! Entering ScamPatrol.');
        }
        return next;
      });
    }, 220);

    return () => {
      clearInterval(tipInterval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-[#FFF9ED] text-[#002452] flex flex-col items-center justify-center p-6 select-none font-sans overflow-hidden">
      <div className="relative z-10 max-w-lg w-full bg-white border-4 border-[#002452] rounded-3xl p-8 shadow-[10px_10px_0_#002452] text-center space-y-8">
        {/* Animated Avatar / Shield Badge */}
        <div className="relative inline-block">
          <div className="w-24 h-24 md:w-28 md:h-28 rounded-3xl bg-[#FFDB45] border-4 border-[#002452] shadow-[4px_4px_0_#002452] flex items-center justify-center relative overflow-hidden">
            <span className="text-4xl md:text-5xl animate-bounce">🕵️‍♂️</span>
          </div>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <div className="inline-block bg-[#FFDB45] text-[#002452] font-black text-xs uppercase tracking-widest px-4 py-1.5 rounded-full border-2 border-[#002452] shadow-[2px_2px_0_#002452]">
            Cyber Defense Protocol
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-[#002452] uppercase tracking-tight">
            ScamPatrol
          </h1>
          <p className="text-xs font-bold text-[#002452]/70 uppercase tracking-wider">
            {message || statusText}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-[#002452]/70">
            <span>Simulation Loading</span>
            <span className="font-mono">{progress}%</span>
          </div>
          <div className="w-full h-3.5 bg-gray-200 rounded-full border-2 border-[#002452] overflow-hidden p-0.5">
            <div
              className="h-full bg-[#FFDB45] rounded-full transition-all duration-200 border-r-2 border-[#002452]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Rotating Tactical Scam Tip Box */}
        <div className="bg-[#FFF9ED] border-2 border-[#002452] rounded-2xl p-5 shadow-[3px_3px_0_#002452] min-h-[96px] flex items-center justify-center">
          <div className="flex items-start gap-3 text-left">
            <div className="w-8 h-8 rounded-xl bg-[#FFDB45] border-2 border-[#002452] flex items-center justify-center shrink-0 mt-0.5">
              <AlertCircle className="w-4 h-4 text-[#002452] stroke-[2.8]" />
            </div>
            <p className="text-xs md:text-sm font-bold text-[#002452] leading-snug">
              {SCAM_TIPS[tipIndex]}
            </p>
          </div>
        </div>

        {/* Skip Button */}
        <div>
          <button
            onClick={onComplete}
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#002452]/70 hover:text-[#002452] hover:underline cursor-pointer transition"
          >
            <span>Skip Loading & Enter City</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.8]" />
          </button>
        </div>
      </div>
    </div>
  );
};
