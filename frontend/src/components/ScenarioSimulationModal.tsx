import React, { useState, useEffect } from 'react';
import { ScenarioVariant, Choice } from '../types';
import { PhoneCall, PhoneOff, MessageSquare, QrCode, ShieldAlert, AlertTriangle, ArrowRight, CheckCircle2 } from 'lucide-react';

interface Props {
  variant: ScenarioVariant;
  onSelectChoice: (choice: Choice, responseTimeMs: number) => void;
  onCancel: () => void;
}

export const ScenarioSimulationModal: React.FC<Props> = ({
  variant,
  onSelectChoice,
  onCancel,
}) => {
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [callAnswered, setCallAnswered] = useState(false);
  const [startTime] = useState<number>(Date.now());

  const handleConfirm = () => {
    if (!selectedChoiceId) return;
    const choice = variant.choices.find((c) => c.id === selectedChoiceId);
    if (!choice) return;
    const elapsed = Date.now() - startTime;
    onSelectChoice(choice, elapsed);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="max-w-2xl w-full bg-slate-900 border border-sky-500/30 rounded-3xl shadow-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto">
        {/* Scenario Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyber-coral animate-ping" />
            <span className="text-xs font-bold uppercase tracking-widest text-cyber-coral">
              LIVE SIMULATION • LEVEL {variant.difficulty_level}
            </span>
          </div>
          <button
            onClick={onCancel}
            className="text-xs text-slate-400 hover:text-white transition"
          >
            Abort Simulation
          </button>
        </div>

        {/* 1. PHONE CALL INTERFACE */}
        {variant.prompt_type === 'PHONE_CALL' && (
          <div className="mb-6 rounded-2xl bg-slate-950 border border-sky-500/30 p-5 text-center shadow-inner">
            {!callAnswered ? (
              <div className="py-6">
                <div className="w-16 h-16 rounded-full bg-cyber-coral/20 border border-cyber-coral flex items-center justify-center text-cyber-coral mx-auto mb-4 animate-bounce">
                  <PhoneCall className="w-8 h-8" />
                </div>
                <div className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-1">
                  Incoming Suspicious Call
                </div>
                <div className="text-lg font-extrabold text-white mb-6">
                  {variant.caller_or_sender}
                </div>
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={() => setCallAnswered(true)}
                    className="px-6 py-2.5 rounded-full font-bold text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center gap-2 transition"
                  >
                    <PhoneCall className="w-4 h-4" />
                    Answer Call
                  </button>
                  <button
                    onClick={onCancel}
                    className="px-6 py-2.5 rounded-full font-bold text-xs bg-rose-500 hover:bg-rose-400 text-white flex items-center gap-2 transition"
                  >
                    <PhoneOff className="w-4 h-4" />
                    Decline
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-left space-y-3">
                <div className="flex items-center justify-between border-b border-slate-850 pb-2 mb-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Call Connected • 00:14
                  </div>
                  <span className="text-xs text-slate-400">{variant.caller_or_sender}</span>
                </div>

                {variant.dialogue_transcript.map((line, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl text-xs max-w-[85%] ${
                      line.speaker === 'You'
                        ? 'ml-auto bg-sky-600/20 text-sky-200 border border-sky-500/30'
                        : 'bg-slate-800 text-slate-200 border border-slate-700'
                    }`}
                  >
                    <strong className="block text-[10px] uppercase tracking-wider font-bold mb-0.5 opacity-70">
                      {line.speaker}
                    </strong>
                    {line.text}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 2. SMS / CHAT INTERFACE */}
        {variant.prompt_type === 'SMS' && (
          <div className="mb-6 rounded-2xl bg-slate-950 border border-sky-500/30 p-5 shadow-inner">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-4">
              <MessageSquare className="w-4 h-4 text-cyber-blue" />
              <div className="text-xs font-bold text-white">{variant.caller_or_sender}</div>
            </div>

            <div className="space-y-3">
              {variant.dialogue_transcript.map((line, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-slate-850 border border-slate-750 text-xs text-slate-200 leading-relaxed"
                >
                  {line.text}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. QR CODE SCANNER INTERFACE */}
        {variant.prompt_type === 'QR_CODE' && (
          <div className="mb-6 rounded-2xl bg-slate-950 border border-emerald-500/30 p-5 text-center shadow-inner">
            <div className="w-36 h-36 mx-auto bg-slate-900 border-2 border-dashed border-cyber-teal rounded-2xl p-3 flex flex-col items-center justify-center mb-4 relative overflow-hidden">
              <QrCode className="w-20 h-20 text-cyber-teal" />
              <div className="absolute inset-x-0 h-1 bg-cyber-teal/60 animate-bounce" />
            </div>

            <div className="text-xs font-bold text-white mb-1">{variant.caller_or_sender}</div>
            <div className="text-xs text-slate-300 max-w-md mx-auto mb-3">
              {variant.dialogue_transcript[variant.dialogue_transcript.length - 1]?.text}
            </div>
          </div>
        )}

        {/* DECISION CHOICES */}
        <div className="mb-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-cyber-amber" />
            What is your decision?
          </h4>

          <div className="space-y-3">
            {variant.choices.map((choice) => {
              const isSelected = selectedChoiceId === choice.id;
              return (
                <button
                  key={choice.id}
                  onClick={() => setSelectedChoiceId(choice.id)}
                  className={`w-full p-4 rounded-xl text-left text-xs md:text-sm font-medium transition flex items-start gap-3 border ${
                    isSelected
                      ? 'bg-sky-500/15 border-cyber-blue text-white shadow-cyber-glow'
                      : 'bg-slate-850/80 border-slate-750 text-slate-300 hover:border-slate-600 hover:bg-slate-800'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border text-xs font-bold mt-0.5 ${
                      isSelected
                        ? 'border-cyber-blue bg-cyber-blue text-slate-950'
                        : 'border-slate-600 text-slate-400'
                    }`}
                  >
                    {isSelected ? <CheckCircle2 className="w-3.5 h-3.5" /> : '•'}
                  </div>
                  <span>{choice.choice_text}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleConfirm}
          disabled={!selectedChoiceId}
          className={`w-full py-4 rounded-xl font-extrabold flex items-center justify-center gap-2 text-sm transition ${
            selectedChoiceId
              ? 'bg-cyber-teal hover:bg-emerald-400 text-slate-950 shadow-teal-glow cursor-pointer'
              : 'bg-slate-800 text-slate-500 cursor-not-allowed opacity-50'
          }`}
        >
          <span>Confirm Action</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
