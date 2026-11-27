import React, { useState, useEffect, useMemo } from 'react';
import { Question, AssessmentResult } from '../types';
import { api } from '../api/client';
import { ArrowRight, CheckCircle2, XCircle, ShieldCheck, Filter, Sparkles, Layers } from 'lucide-react';

interface Props {
  participantId: string;
  onComplete: () => void;
}

type DifficultyFilter = 'ALL' | 'ROOKIE' | 'INTERMEDIATE' | 'DETECTIVE PRO';

export const PreTestScreen: React.FC<Props> = ({ participantId, onComplete }) => {
  const [allQuestions, setAllQuestions] = useState<Question[]>([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyFilter>('ALL');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.getQuestions().then((data) => {
      setAllQuestions(data);
      setLoading(false);
    });
  }, []);

  const filteredQuestions = useMemo(() => {
    if (selectedDifficulty === 'ALL') return allQuestions;
    return allQuestions.filter((q) => {
      const diff = (q.difficulty || '').toUpperCase();
      return diff.includes(selectedDifficulty);
    });
  }, [allQuestions, selectedDifficulty]);

  const handleDifficultyChange = (diff: DifficultyFilter) => {
    setSelectedDifficulty(diff);
    setCurrentIndex(0);
  };

  if (loading) {
    return (
      <div className="w-full min-h-[65vh] flex items-center justify-center p-6 bg-[#FFF9ED]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full border-4 border-[#002452] border-t-[#FFDB45] animate-spin" />
          <div className="text-xs font-black text-[#002452] uppercase tracking-widest">
            Loading Diagnostic Scam Assessment...
          </div>
        </div>
      </div>
    );
  }

  const currentQ = filteredQuestions[currentIndex];
  if (!currentQ) {
    return (
      <div className="w-full min-h-[65vh] flex items-center justify-center p-6 bg-[#FFF9ED]">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border-4 border-[#002452] shadow-[8px_8px_0_#002452] text-center space-y-4">
          <p className="text-[#002452] font-bold text-sm">No assessment questions in this difficulty tier.</p>
          <button
            type="button"
            onClick={() => handleDifficultyChange('ALL')}
            className="bg-[#002452] text-[#FFDB45] font-black py-3 px-8 rounded-full border-3 border-[#002452] shadow-[4px_4px_0_#002452] hover:bg-[#FFDB45] hover:text-[#002452] uppercase text-xs tracking-wider cursor-pointer transition"
          >
            Show All Questions (15) →
          </button>
        </div>
      </div>
    );
  }

  const selectedIndex = selectedAnswers[currentQ.id];
  const isSelected = selectedIndex !== undefined;
  const hasCorrectKey = typeof currentQ.correct_index === 'number';
  const isRevealed = isSelected && hasCorrectKey;
  const isLastQuestion = currentIndex === filteredQuestions.length - 1;
  const progressPct = ((currentIndex + 1) / filteredQuestions.length) * 100;

  const handleSelect = (optionIdx: number) => {
    if (isRevealed) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQ.id]: optionIdx,
    }));
  };

  const handleNext = async () => {
    if (!isSelected || submitting) return;
    if (!isLastQuestion) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }

    setSubmitting(true);
    try {
      // Submit all answered questions from current filtered set
      const formattedAnswers = filteredQuestions
        .filter((q) => selectedAnswers[q.id] !== undefined)
        .map((q) => ({
          question_id: q.id,
          selected_index: selectedAnswers[q.id],
        }));

      const res = await api.submitAssessment(participantId, 'PRE', formattedAnswers);
      setResult(res);
    } finally {
      setSubmitting(false);
    }
  };

  const getDifficultyBadge = (diff?: string) => {
    const d = (diff || 'ROOKIE').toUpperCase();
    if (d.includes('ROOKIE') || d.includes('1')) {
      return (
        <span className="bg-emerald-100 text-emerald-900 border-2 border-emerald-700 px-3 py-0.5 rounded-full text-xs font-black uppercase flex items-center gap-1 shadow-[2px_2px_0_#002452]">
          ⭐ Level 1: Rookie
        </span>
      );
    }
    if (d.includes('INTERMEDIATE') || d.includes('2')) {
      return (
        <span className="bg-amber-100 text-amber-900 border-2 border-amber-700 px-3 py-0.5 rounded-full text-xs font-black uppercase flex items-center gap-1 shadow-[2px_2px_0_#002452]">
          ⭐⭐ Level 2: Intermediate
        </span>
      );
    }
    return (
      <span className="bg-purple-100 text-purple-900 border-2 border-purple-700 px-3 py-0.5 rounded-full text-xs font-black uppercase flex items-center gap-1 shadow-[2px_2px_0_#002452]">
        ⭐⭐⭐ Level 3: Detective Pro
      </span>
    );
  };

  const getOptionClassName = (idx: number): string => {
    const isChosen = selectedIndex === idx;
    const base =
      'w-full py-4 px-5 rounded-2xl text-left border-3 border-[#002452] transition-all flex items-start gap-3.5 text-sm font-bold shadow-[2px_2px_0_#002452] cursor-pointer';

    if (isRevealed) {
      if (idx === currentQ.correct_index) {
        return `${base} bg-emerald-100 text-emerald-900 border-emerald-600 shadow-[3px_3px_0_#002452]`;
      }
      if (isChosen) {
        return `${base} bg-red-100 text-red-900 border-red-600 shadow-[3px_3px_0_#002452]`;
      }
      return `${base} bg-gray-100 text-gray-400 opacity-60 border-gray-400`;
    }

    if (isChosen) {
      return `${base} bg-[#FFDB45] text-[#002452] shadow-[4px_4px_0_#002452] scale-[1.01]`;
    }

    return `${base} bg-white text-[#002452] hover:bg-[#FFF9ED] hover:translate-x-0.5`;
  };

  if (result) {
    return (
      <div className="w-full min-h-[75vh] flex items-center justify-center p-6 bg-[#FFF9ED]">
        <div className="w-full max-w-xl bg-white rounded-3xl p-8 sm:p-10 border-4 border-[#002452] shadow-[10px_10px_0_#002452] text-[#002452] text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFDB45] text-[#002452] border-2 border-[#002452] text-xs font-black uppercase tracking-wider shadow-[2px_2px_0_#002452]">
            <ShieldCheck className="w-4 h-4 text-[#002452] stroke-[2.8]" />
            <span>Pre-Assessment Diagnostic Complete!</span>
          </div>

          <div className="w-24 h-24 rounded-3xl bg-[#FFDB45] border-4 border-[#002452] flex items-center justify-center text-5xl mx-auto shadow-[5px_5px_0_#002452]">
            🏆
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-black text-[#002452] uppercase tracking-tight">
              Baseline Score Recorded
            </h2>
            <p className="text-base font-bold text-[#002452]/80 leading-relaxed">
              You scored{' '}
              <span className="text-[#002452] font-black underline">
                {result.score} / {result.max_score}
              </span>{' '}
              (<span className="text-[#002452] font-black">{result.percentage}%</span>). We will calibrate your training across ScamPatrol districts based on these results!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setResult(null);
                setCurrentIndex(0);
                setSelectedAnswers({});
              }}
              className="flex-1 bg-white hover:bg-slate-100 text-[#002452] font-black text-sm uppercase py-3.5 rounded-full border-3 border-[#002452] shadow-[3px_3px_0_#002452] transition cursor-pointer"
            >
              Retake / Try Another Level
            </button>
            <button
              type="button"
              onClick={onComplete}
              className="flex-1 bg-[#002452] text-[#FFDB45] hover:bg-[#FFDB45] hover:text-[#002452] font-black text-sm uppercase py-3.5 rounded-full border-3 border-[#002452] shadow-[3px_3px_0_#002452] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Enter ScamPatrol City</span>
              <ArrowRight className="w-4 h-4 stroke-[2.8]" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isAnswerCorrect = isRevealed && selectedIndex === currentQ.correct_index;

  return (
    <div className="w-full min-h-[75vh] flex flex-col items-center justify-center p-4 sm:p-6 bg-[#FFF9ED]">
      <div className="w-full max-w-2xl space-y-4">
        {/* DIFFICULTY FILTER TABS */}
        <div className="bg-white border-3 border-[#002452] shadow-[5px_5px_0_#002452] rounded-2xl p-2.5 flex items-center justify-between gap-2 overflow-x-auto">
          <div className="flex items-center gap-1.5 text-xs font-black text-[#002452] uppercase px-2 shrink-0">
            <Filter size={14} />
            <span>Difficulty:</span>
          </div>
          <div className="flex items-center gap-1.5 flex-nowrap">
            {(
              [
                { id: 'ALL', label: `All (${allQuestions.length})` },
                { id: 'ROOKIE', label: 'L1: Rookie' },
                { id: 'INTERMEDIATE', label: 'L2: Inter.' },
                { id: 'DETECTIVE PRO', label: 'L3: Pro' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleDifficultyChange(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase transition-all whitespace-nowrap border-2 ${
                  selectedDifficulty === tab.id
                    ? 'bg-[#002452] text-[#FFDB45] border-[#002452] shadow-[2px_2px_0_#FFDB45]'
                    : 'bg-slate-50 text-[#002452]/70 border-slate-300 hover:text-[#002452] hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* MAIN QUESTION CARD */}
        <div className="w-full bg-white rounded-3xl border-4 border-[#002452] shadow-[10px_10px_0_#002452] p-6 sm:p-10 space-y-6">
          {/* Progress Header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                {getDifficultyBadge(currentQ.difficulty)}
                {currentQ.channel && (
                  <span className="bg-[#FFF9ED] text-[#002452] border-2 border-[#002452] px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase shadow-[2px_2px_0_#002452]">
                    {currentQ.channel}
                  </span>
                )}
              </div>
              <span className="text-xs font-black text-[#002452] bg-[#FFDB45] border-2 border-[#002452] shadow-[2px_2px_0_#002452] px-3 py-1 rounded-full">
                QUESTION {currentIndex + 1} OF {filteredQuestions.length}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-3 bg-gray-200 border-2 border-[#002452] rounded-full overflow-hidden p-0.5">
              <div
                className="h-full bg-[#FFDB45] rounded-full transition-all duration-300 border-r-2 border-[#002452]"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Question Text */}
          <div className="space-y-1">
            <div className="text-[11px] font-black uppercase tracking-widest text-[#002452]/60">
              VECTOR: {currentQ.category.replace(/_/g, ' ')}
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-[#002452] leading-snug">
              {currentQ.question}
            </h3>
          </div>

          {/* Answer Options */}
          <div className="space-y-3">
            {currentQ.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                disabled={isRevealed}
                onClick={() => handleSelect(idx)}
                className={getOptionClassName(idx)}
              >
                <span className="w-6 h-6 rounded-full bg-[#002452] text-[#FFDB45] font-black flex items-center justify-center text-xs shrink-0 border border-[#002452]">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1">{opt}</span>
              </button>
            ))}
          </div>

          {/* Revealed Explanation Feedback */}
          {isRevealed && (
            <div
              className={`p-4 rounded-2xl border-2 border-[#002452] shadow-[3px_3px_0_#002452] space-y-1 ${
                isAnswerCorrect
                  ? 'bg-emerald-100 text-emerald-900'
                  : 'bg-red-100 text-red-900'
              }`}
            >
              <div className="flex items-center gap-1.5 font-black text-xs uppercase tracking-wider">
                {isAnswerCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 stroke-[2.8]" />
                    <span>Correct Defense Move!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 stroke-[2.8]" />
                    <span>Scam Trap Warning!</span>
                  </>
                )}
              </div>
              <p className="text-xs font-bold leading-relaxed">{currentQ.explanation}</p>
            </div>
          )}

          {/* Action Button */}
          {isSelected && (
            <button
              type="button"
              disabled={submitting}
              onClick={handleNext}
              className="w-full bg-[#002452] text-[#FFDB45] hover:bg-[#FFDB45] hover:text-[#002452] font-black text-base uppercase py-4 rounded-full border-4 border-[#002452] shadow-[4px_4px_0_#002452] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{isLastQuestion ? (submitting ? 'Submitting...' : 'Submit & See Score →') : 'Next Question →'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
