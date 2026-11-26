import React, { useState, useEffect } from 'react';
import { Question, AssessmentResult } from '../types';
import { api } from '../api/client';
import { HelpCircle, CheckCircle2, ArrowRight, ShieldAlert, Award } from 'lucide-react';

interface Props {
  participantId: string;
  onComplete: () => void;
}

export const PreTestScreen: React.FC<Props> = ({ participantId, onComplete }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getQuestions().then((q) => {
      setQuestions(q);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-cyber-blue font-bold animate-pulse">Loading Baseline Assessment...</div>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const isSelected = selectedAnswers[currentQ?.id] !== undefined;

  const handleSelect = (optionIdx: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQ.id]: optionIdx,
    }));
  };

  const handleNext = async () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Submit assessment
      const formattedAnswers = Object.entries(selectedAnswers).map(([qId, sIdx]) => ({
        question_id: qId,
        selected_index: sIdx,
      }));
      const res = await api.submitAssessment(participantId, 'PRE', formattedAnswers);
      setResult(res);
    }
  };

  // If completed, show summary screen
  if (result) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="max-w-xl w-full bg-slate-850 border border-sky-500/30 p-8 rounded-3xl shadow-cyber-card text-center">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-cyber-amber mx-auto mb-4">
            <Award className="w-9 h-9" />
          </div>

          <h2 className="text-2xl font-extrabold text-white mb-2">Baseline Score Recorded</h2>
          <p className="text-sm text-slate-300 mb-6">
            You scored <strong className="text-cyber-amber text-lg">{result.score} / {result.max_score}</strong> ({result.percentage}%).
            This baseline represents your current scam recognition level. Let's see how much higher you can push it inside the city!
          </p>

          <button
            onClick={onComplete}
            className="w-full py-4 rounded-xl font-extrabold text-slate-900 bg-cyber-teal hover:bg-emerald-400 transition shadow-teal-glow flex items-center justify-center gap-2"
          >
            <span>Enter Cyber Scam City Map</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full bg-slate-850/95 border border-sky-500/30 p-6 md:p-8 rounded-3xl shadow-cyber-card">
        {/* Progress header */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-cyber-teal">
            Baseline Assessment • Pre-Test
          </span>
          <span className="text-xs font-semibold text-slate-400">
            Question {currentIndex + 1} of {questions.length}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-gradient-to-r from-cyber-teal to-cyber-blue transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        {/* Category Tag */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-sky-500/10 text-sky-300 text-xs font-bold mb-4">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>{currentQ.category.replace('_', ' ')}</span>
        </div>

        {/* Question Text */}
        <h3 className="text-lg md:text-xl font-bold text-white mb-6 leading-snug">
          {currentQ.question}
        </h3>

        {/* Options */}
        <div className="space-y-3 mb-8">
          {currentQ.options.map((opt, idx) => {
            const isChosen = selectedAnswers[currentQ.id] === idx;
            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                className={`w-full p-4 rounded-xl text-left text-sm font-medium transition flex items-start gap-3 border ${
                  isChosen
                    ? 'bg-sky-500/15 border-cyber-blue text-white shadow-cyber-glow'
                    : 'bg-slate-900/60 border-slate-700/60 text-slate-300 hover:border-slate-500 hover:bg-slate-800/60'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border text-xs font-bold mt-0.5 ${
                    isChosen
                      ? 'border-cyber-blue bg-cyber-blue text-slate-950'
                      : 'border-slate-600 text-slate-400'
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </div>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Navigation */}
        <button
          onClick={handleNext}
          disabled={!isSelected}
          className={`w-full py-3.5 rounded-xl font-extrabold flex items-center justify-center gap-2 text-sm transition ${
            isSelected
              ? 'bg-cyber-blue hover:bg-sky-400 text-slate-950 shadow-cyber-glow cursor-pointer'
              : 'bg-slate-700 text-slate-400 cursor-not-allowed opacity-50'
          }`}
        >
          <span>{currentIndex === questions.length - 1 ? 'Submit Pre-Test' : 'Next Question'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
