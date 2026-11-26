import React from 'react';
import { Shield, Sparkles, Compass, AlertTriangle, ArrowRight, Lock } from 'lucide-react';

interface Props {
  onStart: () => void;
  onOpenAdmin: () => void;
}

export const LandingScreen: React.FC<Props> = ({ onStart, onOpenAdmin }) => {
  return (
    <div className="min-h-[85vh] flex flex-col justify-center items-center px-4 py-12 text-center max-w-4xl mx-auto">
      {/* Top Academic Tag */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-300 text-xs font-semibold mb-6 animate-pulse">
        <Sparkles className="w-3.5 h-3.5 text-cyber-teal" />
        <span>DSN3099 — Engineering Projects in Community Service</span>
      </div>

      {/* Main Title */}
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
        CYBER SCAM <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-teal via-cyber-blue to-sky-400">CITY</span>
      </h1>

      {/* Subtitle */}
      <p className="text-base md:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed font-normal">
        An AI-adaptive 2D serious game where you explore an interactive virtual city, encounter realistic digital frauds under pressure, and build lifelong cyber immunity.
      </p>

      {/* 3 Pillars / Feature Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mb-10 text-left">
        <div className="p-5 rounded-2xl bg-slate-850/80 border border-sky-500/20 backdrop-blur-sm hover:border-sky-400/40 transition">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center text-cyber-blue mb-3">
            <Compass className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base mb-1">5 Interactive Districts</h3>
          <p className="text-xs text-slate-400">
            Explore Banking, Marketplace, Employment, Residential, and Cyber Safety zones with realistic simulations.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-850/80 border border-teal-500/20 backdrop-blur-sm hover:border-teal-400/40 transition">
          <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center text-cyber-teal mb-3">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base mb-1">Authentic Fraud Scenarios</h3>
          <p className="text-xs text-slate-400">
            Handle high-pressure KYC calls, lottery lures, fake recruitment deposits, and reverse QR payment scams.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-850/80 border border-amber-500/20 backdrop-blur-sm hover:border-amber-400/40 transition">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-cyber-amber mb-3">
            <Shield className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base mb-1">Adaptive Learning Engine</h3>
          <p className="text-xs text-slate-400">
            The engine detects your mistakes and serves targeted variations until you achieve confirmed category mastery.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
        <button
          onClick={onStart}
          className="w-full sm:w-auto px-8 py-4 rounded-xl font-extrabold text-slate-900 bg-cyber-teal hover:bg-emerald-400 transition shadow-teal-glow flex items-center justify-center gap-2 text-base group"
        >
          <span>Enter the City</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
        </button>

        <button
          onClick={onOpenAdmin}
          className="w-full sm:w-auto px-6 py-4 rounded-xl font-bold text-slate-300 hover:text-white bg-slate-850 hover:bg-slate-800 border border-sky-500/30 transition flex items-center justify-center gap-2 text-sm"
        >
          <Lock className="w-4 h-4 text-sky-400" />
          <span>Academic Portal</span>
        </button>
      </div>
    </div>
  );
};
