import React, { useState, useEffect } from 'react';
import { Question, AssessmentResult } from '../types';
import { api } from '../api/client';
import { FileCheck2, ArrowRight, ShieldCheck, TrendingUp, RotateCcw } from 'lucide-react';

interface Props {
  participantId: string;
  onReturnToCity: () => void;
}

export const PostTestScreen: React.FC<Props> = ({ participantId, onReturnToCity }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [preTestScore, setPreTestScore] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch questions and previous pre-test score
    Promise.all([
      api.getQuestions(),
      api.getParticipant(participantId),
    ]).then(([qList, pData]) => {
      setQuestions(qList);
      const preTest = (pData.assessments || []).find((a: any) => a.test_type === 'PRE');
      if (preTest) {
        setPreTestScore(preTest.percentage);
      }
      setLoading(false);
    });
  }, [participantId]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-cyber-teal font-bold animate-pulse">Loading Post-Test Assessment...</div>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const isSelected = selectedAnswers[currentQ?.id] !== undefined;

  const handleSelect = (idx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [currentQ.id]: idx }));
  };

  const handleNext = async () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      const formattedAnswers = Object.entries(selectedAnswers).map(([qId, sIdx]) => ({
        question_id: qId,
        selected_index: sIdx,
      }));
      const res = await api.submitAssessment(participantId, 'POST', formattedAnswers);
      setResult(res);
    }
  };

  // If completed, show Delta Report & Academic Evaluation
  if (result) {
    const delta = result.delta_improvement ?? (result.percentage - (preTestScore || 0));

    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
        <div className="max-w-2xl w-full bg-slate-850 border border-sky-500/30 p-8 rounded-3xl shadow-cyber-card text-center">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-cyber-teal mx-auto mb-4">
            <ShieldCheck className="w-9 h-9" />
          </div>

          <h2 className="text-3xl font-extrabold text-white mb-2">Evaluation Complete!</h2>
          <p className="text-sm text-slate-300 mb-8">
            Here is your empirical cyber scam recognition improvement before and after exploring Cyber Scam City.
          </p>

          {/* Delta Comparison Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-750">
              <span className="text-xs text-slate-400 font-bold block mb-1">Pre-Test Baseline</span>
              <span className="text-2xl font-black text-slate-300">
                {preTestScore !== null ? `${preTestScore}%` : 'N/A'}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-750">
              <span className="text-xs text-slate-400 font-bold block mb-1">Post-Test Final</span>
              <span className="text-2xl font-black text-cyber-teal">{result.percentage}%</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-teal-500/40">
              <span className="text-xs text-cyber-teal font-bold block mb-1 flex items-center justify-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                Improvement (Δ)
              </span>
              <span className={`text-2xl font-black ${delta >= 0 ? 'text-cyber-teal' : 'text-cyber-coral'}`}>
                {delta >= 0 ? `+${delta}%` : `${delta}%`}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-sky-950/40 border border-sky-500/30 text-xs text-slate-300 mb-8 text-left leading-relaxed">
            <strong className="text-white block mb-1">DSN3099 Academic Research Note:</strong>
            Your anonymized performance metrics demonstrate empirical learning gains achieved through active simulation, proving the efficacy of interactive serious gaming over passive cybersecurity guidelines.
          </div>

          <button
            onClick={onReturnToCity}
            className="w-full py-4 rounded-xl font-extrabold text-slate-950 bg-cyber-teal hover:bg-emerald-400 transition shadow-teal-glow flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Return to Cyber Scam City</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full bg-slate-850/95 border border-sky-500/30 p-6 md:p-8 rounded-3xl shadow-cyber-card">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-cyber-teal">
            Final Assessment • Post-Test
          </span>
          <span className="text-xs font-semibold text-slate-400">
            Question {currentIndex + 1} of {questions.length}
          </span>
        </div>

        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-gradient-to-r from-cyber-teal to-cyber-blue transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        <h3 className="text-lg md:text-xl font-bold text-white mb-6 leading-snug">
          {currentQ.question}
        </h3>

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
                    : 'bg-slate-900/60 border-slate-750 text-slate-300 hover:border-slate-500'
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

        <button
          onClick={handleNext}
          disabled={!isSelected}
          className={`w-full py-3.5 rounded-xl font-extrabold flex items-center justify-center gap-2 text-sm transition ${
            isSelected
              ? 'bg-cyber-teal hover:bg-emerald-400 text-slate-950 shadow-teal-glow cursor-pointer'
              : 'bg-slate-700 text-slate-400 cursor-not-allowed opacity-50'
          }`}
        >
          <span>{currentIndex === questions.length - 1 ? 'Submit & View Improvement' : 'Next Question'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
