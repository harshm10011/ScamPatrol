import React, { useEffect, useRef, useState } from 'react';
import { ScenarioVariant, Choice } from '../types';
import { Shield, X, Phone, PhoneOff, ChevronLeft, User } from 'lucide-react';

interface Props {
  variant: ScenarioVariant;
  onSelectChoice: (choice: Choice, responseTimeMs: number) => void;
  onCancel: () => void;
}

const QR_PATTERN = [
  [1, 1, 1, 0, 1, 0, 1, 1, 1],
  [1, 0, 1, 0, 0, 1, 1, 0, 1],
  [1, 1, 1, 0, 1, 0, 1, 1, 1],
  [0, 0, 0, 1, 0, 1, 0, 0, 0],
  [1, 0, 1, 1, 1, 0, 1, 1, 0],
  [0, 1, 0, 0, 1, 1, 0, 0, 1],
  [1, 1, 1, 0, 1, 0, 1, 0, 1],
  [1, 0, 1, 0, 0, 1, 0, 1, 0],
  [1, 1, 1, 0, 1, 1, 1, 0, 1],
];

export const ScenarioSimulationModal: React.FC<Props> = ({
  variant,
  onSelectChoice,
  onCancel,
}) => {
  const startTimeRef = useRef<number>(Date.now());
  const [callAnswered, setCallAnswered] = useState(false);
  const [callDeclined, setCallDeclined] = useState(false);

  useEffect(() => {
    startTimeRef.current = Date.now();
    setCallAnswered(false);
    setCallDeclined(false);
  }, [variant.id]);

  // All simulations in Cyber Scam City present a scam attempt:
  // selecting "Scam" maps to the is_correct choice, while "Legit" maps to an incorrect choice.
  const correctChoice =
    variant.choices.find((c) => c.is_correct) ?? variant.choices[0];
  const incorrectChoice =
    variant.choices.find((c) => !c.is_correct) ??
    variant.choices[1] ??
    variant.choices[0];

  const isScamScenario =
    variant.red_flags.length > 0 ||
    variant.prompt_type === 'PHONE_CALL' ||
    variant.prompt_type === 'SMS' ||
    variant.prompt_type === 'QR_CODE';

  const legitChoice = isScamScenario ? incorrectChoice : correctChoice;
  const scamChoice = isScamScenario ? correctChoice : incorrectChoice;

  const handleDecision = (choice: Choice | undefined) => {
    if (!choice) return;
    const elapsed = Date.now() - startTimeRef.current;
    onSelectChoice(choice, elapsed);
  };

  const smsText =
    variant.dialogue_transcript && variant.dialogue_transcript.length > 0
      ? variant.dialogue_transcript.map((line) => line.text).join('\n\n')
      : variant.situation_text;

  const qrContextText =
    variant.dialogue_transcript && variant.dialogue_transcript.length > 0
      ? variant.dialogue_transcript[variant.dialogue_transcript.length - 1].text
      : '';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm select-none">
      <div className="relative w-full max-w-5xl rounded-3xl border-4 border-[#002452] shadow-[10px_10px_0_#002452] overflow-hidden flex flex-col md:flex-row bg-white max-h-[95vh] overflow-y-auto">
        {/* Top-right Close Button */}
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close simulation"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white hover:bg-red-500 hover:text-white text-[#002452] border-2 border-[#002452] shadow-[2px_2px_0_#002452] flex items-center justify-center transition font-black cursor-pointer"
        >
          <X className="w-4 h-4 stroke-[3]" />
        </button>

        {/* LEFT PANEL */}
        <div className="w-full md:w-[48%] bg-[#FFF9ED] p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r-4 md:border-[#002452]">
          <div className="space-y-4">
            {/* Progress header */}
            <div className="inline-flex items-center gap-2 bg-[#FFDB45] text-[#002452] border-2 border-[#002452] px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider w-fit shadow-[2px_2px_0_#002452]">
              <Shield className="w-4 h-4 shrink-0 stroke-[2.8]" />
              <span>Active Threat Encounter</span>
            </div>

            {/* Situation question text */}
            <h2 className="text-[#002452] text-2xl font-black leading-snug tracking-tight">
              {variant.situation_text}
            </h2>

            {/* Caller / Sender chip */}
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#002452] text-[#002452] text-xs font-black shadow-[2px_2px_0_#002452] break-words">
                <span className="text-red-500 font-black">From:</span> {variant.caller_or_sender}
              </span>
            </div>
          </div>

          {/* Spacer */}
          <div className="my-6" />

          {/* Decision label & big comic buttons */}
          <div className="space-y-3">
            <p className="text-[#002452]/70 text-xs font-black uppercase tracking-wider">
              Evaluate this communication. What is your verdict?
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleDecision(legitChoice)}
                className="w-full py-4 rounded-full font-black text-lg uppercase tracking-wider bg-[#22C55E] hover:bg-emerald-600 text-white border-4 border-[#002452] shadow-[4px_4px_0_#002452] hover:scale-105 active:scale-95 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>👍 Legit</span>
              </button>
              <button
                type="button"
                onClick={() => handleDecision(scamChoice)}
                className="w-full py-4 rounded-full font-black text-lg uppercase tracking-wider bg-[#EF4444] hover:bg-red-600 text-white border-4 border-[#002452] shadow-[4px_4px_0_#002452] hover:scale-105 active:scale-95 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>🚩 Scam</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="w-full md:w-[52%] bg-[#E8F4FD] p-6 md:p-10 flex flex-col items-center justify-center relative overflow-hidden">
          {/* Realistic iPhone Mockup */}
          <div className="rounded-[3rem] border-4 border-[#002452] bg-[#002452] shadow-[8px_8px_0_#002452] w-64 h-[500px] relative overflow-hidden flex flex-col shrink-0">
            <div className="bg-white flex-1 w-full h-full flex flex-col overflow-hidden rounded-[2.5rem]">
              {/* Status Bar */}
              <div className="px-5 pt-2.5 pb-1.5 flex items-center justify-between shrink-0">
                <span className="text-[11px] font-bold text-gray-900 tracking-tight">
                  11:58
                </span>
                <div className="w-16 h-4 bg-gray-900 rounded-full" />
                <div className="flex items-center gap-1" aria-hidden="true">
                  <span className="w-1 h-1 rounded-full bg-gray-900" />
                  <span className="w-1 h-1 rounded-full bg-gray-900" />
                  <span className="w-1 h-1 rounded-full bg-gray-900" />
                  <span className="w-3.5 h-2 border border-gray-900 rounded-[2px] p-[1px] inline-flex items-center">
                    <span className="w-2 h-full bg-gray-900 rounded-[1px]" />
                  </span>
                </div>
              </div>

              {/* Screen Content by prompt_type */}
              {variant.prompt_type === 'SMS' && (
                <div className="flex-1 flex flex-col overflow-hidden">
                  {/* iMessage Header */}
                  <div className="border-b border-gray-100 bg-gray-50/90 px-3 py-2 flex items-center gap-2 shrink-0">
                    <ChevronLeft className="w-4 h-4 text-blue-500 shrink-0" />
                    <div className="flex flex-col items-center flex-1 min-w-0 pr-4">
                      <div className="w-7 h-7 rounded-full bg-gray-300 text-white flex items-center justify-center mb-0.5">
                        <User className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-semibold text-gray-900 truncate max-w-full">
                        Unknown Number
                      </span>
                    </div>
                  </div>

                  {/* Chat Thread */}
                  <div className="flex-1 overflow-y-auto px-3 py-3 flex flex-col">
                    <div className="text-[10px] text-gray-400 text-center mb-2.5">
                      Text Message · Today 11:58
                    </div>
                    <div className="bg-gray-200 text-gray-900 text-sm leading-snug px-3.5 py-2.5 rounded-2xl rounded-bl-sm max-w-[92%] self-start whitespace-pre-line break-words font-medium">
                      {smsText}
                    </div>
                  </div>

                  {/* Composer Bar */}
                  <div className="px-3 py-2 border-t border-gray-100 flex items-center gap-2 shrink-0">
                    <div className="flex-1 rounded-full border border-gray-200 px-3 py-1 text-[11px] text-gray-400">
                      Text Message
                    </div>
                  </div>
                </div>
              )}

              {variant.prompt_type === 'PHONE_CALL' && (
                <div className="flex-1 flex flex-col overflow-hidden">
                  {!callAnswered && !callDeclined && (
                    <div className="flex-1 flex flex-col items-center justify-between px-4 py-6 text-center">
                      <div className="flex flex-col items-center">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                          Incoming Call
                        </span>
                        <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center my-4">
                          <Phone className="w-7 h-7" />
                        </div>
                        <div className="text-sm font-bold text-gray-900 leading-snug break-words">
                          {variant.caller_or_sender}
                        </div>
                        <p className="text-[11px] text-gray-400 mt-2">
                          Tap Answer to hear the caller
                        </p>
                      </div>

                      <div className="flex items-center justify-center gap-8 pb-2">
                        <div className="flex flex-col items-center">
                          <button
                            type="button"
                            onClick={() => setCallDeclined(true)}
                            aria-label="Decline call"
                            className="w-12 h-12 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center shadow-md transition cursor-pointer"
                          >
                            <PhoneOff className="w-5 h-5" />
                          </button>
                          <span className="text-[10px] text-gray-500 mt-1.5 font-medium">
                            Decline
                          </span>
                        </div>
                        <div className="flex flex-col items-center">
                          <button
                            type="button"
                            onClick={() => setCallAnswered(true)}
                            aria-label="Answer call"
                            className="w-12 h-12 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center shadow-md transition animate-pulse cursor-pointer"
                          >
                            <Phone className="w-5 h-5" />
                          </button>
                          <span className="text-[10px] text-gray-500 mt-1.5 font-medium">
                            Answer
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {callAnswered && (
                    <div className="flex-1 flex flex-col overflow-hidden">
                      <div className="border-b border-gray-100 bg-gray-50 px-3 py-2 text-center shrink-0">
                        <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold text-green-600 uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                          Call Active · 00:14
                        </div>
                        <div className="text-xs font-bold text-gray-900 truncate mt-0.5">
                          {variant.caller_or_sender}
                        </div>
                      </div>

                      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2">
                        {variant.dialogue_transcript.map((line, idx) => (
                          <div
                            key={idx}
                            className={`px-3 py-2 rounded-2xl text-xs leading-snug max-w-[88%] break-words ${
                              line.speaker === 'You'
                                ? 'ml-auto bg-blue-500 text-white rounded-br-sm'
                                : 'mr-auto bg-gray-200 text-gray-900 rounded-bl-sm'
                            }`}
                          >
                            <span className="block text-[9px] font-bold uppercase opacity-70 mb-0.5">
                              {line.speaker}
                            </span>
                            {line.text}
                          </div>
                        ))}
                      </div>

                      <div className="py-2.5 flex justify-center border-t border-gray-100 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setCallAnswered(false);
                            setCallDeclined(true);
                          }}
                          aria-label="End call"
                          className="w-10 h-10 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center shadow transition cursor-pointer"
                        >
                          <PhoneOff className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {callDeclined && !callAnswered && (
                    <div className="flex-1 flex flex-col items-center justify-center px-5 text-center">
                      <div className="w-12 h-12 rounded-full bg-red-100 text-red-500 flex items-center justify-center mb-3">
                        <PhoneOff className="w-5 h-5" />
                      </div>
                      <div className="text-sm font-bold text-gray-900 mb-1">
                        Call Declined
                      </div>
                      <div className="text-xs text-gray-500 mb-4 break-words">
                        {variant.caller_or_sender}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setCallDeclined(false);
                          setCallAnswered(true);
                        }}
                        className="text-xs font-semibold text-blue-600 hover:text-blue-700 underline cursor-pointer"
                      >
                        Listen to caller transcript
                      </button>
                    </div>
                  )}
                </div>
              )}

              {variant.prompt_type === 'QR_CODE' && (
                <div className="flex-1 flex flex-col items-center justify-center px-4 py-3 text-center overflow-y-auto">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2">
                    Payment Request
                  </span>

                  {/* CSS/Div QR Code Placeholder */}
                  <div
                    className="p-2.5 bg-white border-2 border-gray-200 rounded-xl shadow-sm mb-2.5"
                    aria-label="QR Code"
                  >
                    <div className="grid grid-cols-9 gap-0.5 w-28 h-28">
                      {QR_PATTERN.flat().map((cell, idx) => (
                        <div
                          key={idx}
                          className={
                            cell === 1
                              ? 'bg-gray-900 rounded-[1px]'
                              : 'bg-white'
                          }
                        />
                      ))}
                    </div>
                  </div>

                  <div className="text-xs font-bold text-gray-800 mb-2">
                    Scan this QR code
                  </div>

                  {qrContextText && (
                    <p className="text-[11px] text-gray-600 bg-gray-100 rounded-xl px-2.5 py-2 leading-snug break-words">
                      {qrContextText}
                    </p>
                  )}
                </div>
              )}

              {/* Home Indicator Bar */}
              <div className="py-2 flex justify-center shrink-0">
                <div className="w-24 h-1 bg-gray-800 rounded-full" />
              </div>
            </div>
          </div>

          {/* Label below phone */}
          <p className="text-xs font-bold text-[#002452]/70 mt-4 uppercase">
            Does this look real or fake?
          </p>
        </div>
      </div>
    </div>
  );
};
