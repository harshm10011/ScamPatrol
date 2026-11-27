import React, { useState, useEffect } from 'react';
import { Question, AssessmentResult } from '../types';
import { api } from '../api/client';
import { CheckCircle2, XCircle, TrendingUp, RotateCcw, ShieldCheck } from 'lucide-react';

interface Props {
  participantId: string;
  onReturnToCity: () => void;
}

const getEncouragementMessage = (percentage: number, delta: number): string => {
  if (percentage >= 80) {
    return 'Outstanding work! You recognized social engineering tactics cleanly and established strong real-world cyber defense instincts.';
  }
  if (percentage >= 60) {
    return delta > 0
      ? "Great improvement! You're catching most fraud vectors — patrol more city districts to reach complete mastery."
      : 'Solid effort! You recognized key warning signs — continue patrolling scenarios to sharpen your edge.';
  }
  return 'Good effort! Deceptive fraud exploits urgency and emotional pressure — revisit city scenarios to reinforce defensive habits.';
};

export const PostTestScreen: React.FC<Props> = ({ participantId, onReturnToCity }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [preTestScore, setPreTestScore] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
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
      <div className="w-full min-h-[60vh] flex items-center justify-center p-6 bg-[#FFF9ED]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-4 border-[#002452] border-t-[#FFDB45] animate-spin" />
          <div className="text-xs font-black text-[#002452] uppercase tracking-widest">
            Loading Post-Assessment...
          </div>
        </div>
      </div>
    );
  }

  // Results Screen
  if (result) {
    const rawDelta =
      result.delta_improvement ??
      (preTestScore !== null ? Number((result.percentage - preTestScore).toFixed(1)) : 0);

    const radius = 64;
    const circumference = 2 * Math.PI * radius;
    const clampedPct = Math.max(0, Math.min(100, result.percentage));
    const dashOffset = circumference - (clampedPct / 100) * circumference;

    return (
      <div className="w-full min-h-[75vh] flex items-center justify-center p-6 bg-[#FFF9ED]">
        <div className="w-full max-w-2xl bg-white rounded-3xl p-8 sm:p-10 border-4 border-[#002452] shadow-[10px_10px_0_#002452] text-[#002452] text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFDB45] text-[#002452] border-2 border-[#002452] text-xs font-black uppercase tracking-wider shadow-[2px_2px_0_#002452]">
            <ShieldCheck className="w-4 h-4 text-[#002452] stroke-[2.8]" />
            <span>Final Assessment Results</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-[#002452] uppercase tracking-tight">
            Your Scam Defense Gains
          </h2>

          {/* Circular Progress Indicator */}
          <div className="relative w-40 h-40 mx-auto my-2 flex items-center justify-center">
            <svg viewBox="0 0 160 160" className="w-full h-full">
              <circle
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="12"
              />
              <circle
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke="#FFDB45"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 80 80)"
                className="transition-all duration-700"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black text-[#002452] tabular-nums">
                {result.percentage}%
              </span>
              <span className="text-xs font-bold text-[#002452]/70 uppercase">
                {result.score} / {result.max_score} Correct
              </span>
            </div>
          </div>

          {/* Side-by-Side Comparison: Pre-Test vs Post-Test */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#FFF9ED] rounded-2xl p-4 border-2 border-[#002452] shadow-[3px_3px_0_#002452]">
              <span className="text-xs font-black text-[#002452]/60 uppercase block mb-1">
                Pre-Test Baseline
              </span>
              <span className="text-3xl font-black text-[#002452] tabular-nums">
                {preTestScore !== null ? `${preTestScore}%` : 'N/A'}
              </span>
            </div>

            <div className="bg-[#FFDB45] rounded-2xl p-4 border-2 border-[#002452] shadow-[3px_3px_0_#002452]">
              <span className="text-xs font-black text-[#002452] uppercase block mb-1">
                Post-Test Score
              </span>
              <span className="text-3xl font-black text-[#002452] tabular-nums">
                {result.percentage}%
              </span>
            </div>
          </div>

          {/* Improvement Delta */}
          <div
            className={`rounded-2xl p-4 border-3 border-[#002452] shadow-[4px_4px_0_#002452] flex items-center justify-between ${
              rawDelta >= 0 ? 'bg-emerald-100' : 'bg-red-100'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-black text-[#002452] uppercase tracking-wide">
              <TrendingUp className="w-5 h-5 text-[#002452] stroke-[2.8]" />
              <span>Skill Improvement Delta</span>
            </div>
            <span
              className={`text-3xl font-black tabular-nums ${
                rawDelta >= 0 ? 'text-emerald-700' : 'text-red-700'
              }`}
            >
              {rawDelta >= 0 ? `+${rawDelta}%` : `${rawDelta}%`}
            </span>
          </div>

          {/* Encouragement Message */}
          <p className="text-sm font-bold text-[#002452]/80 leading-relaxed max-w-lg mx-auto">
            {getEncouragementMessage(result.percentage, rawDelta)}
          </p>

          {/* Return to City CTA */}
          <button
            type="button"
            onClick={onReturnToCity}
            className="w-full bg-[#002452] text-[#FFDB45] hover:bg-[#FFDB45] hover:text-[#002452] font-black text-base uppercase py-4 rounded-full border-4 border-[#002452] shadow-[4px_4px_0_#002452] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-5 h-5 stroke-[2.8]" />
            <span>Return to Cyber City Map</span>
          </button>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  if (!currentQ) {
    return (
      <div className="w-full min-h-[60vh] flex items-center justify-center p-6 bg-[#FFF9ED]">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border-4 border-[#002452] shadow-[8px_8px_0_#002452] text-center space-y-4">
          <p className="text-[#002452] font-bold text-sm">No post-assessment questions available.</p>
          <button
            type="button"
            onClick={onReturnToCity}
            className="bg-[#002452] text-[#FFDB45] font-black py-3 px-8 rounded-full border-3 border-[#002452] shadow-[3px_3px_0_#002452] uppercase text-xs tracking-wider cursor-pointer"
          >
            Return to City →
          </button>
        </div>
      </div>
    );
  }

  const selectedIndex = selectedAnswers[currentQ.id];
  const isSelected = selectedIndex !== undefined;
  const hasCorrectKey = typeof currentQ.correct_index === 'number';
  const isRevealed = isSelected && hasCorrectKey;
  const isLastQuestion = currentIndex === questions.length - 1;
  const progressPct = ((currentIndex + 1) / questions.length) * 100;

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
      const formattedAnswers = Object.entries(selectedAnswers).map(([qId, sIdx]) => ({
        question_id: qId,
        selected_index: sIdx,
      }));
      const res = await api.submitAssessment(participantId, 'POST', formattedAnswers);
      setResult(res);
    } finally {
      setSubmitting(false);
    }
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

  const isAnswerCorrect = isRevealed && selectedIndex === currentQ.correct_index;

  return (
    <div className="w-full min-h-[75vh] flex items-center justify-center p-6 bg-[#FFF9ED]">
      <div className="w-full max-w-2xl bg-white rounded-3xl border-4 border-[#002452] shadow-[10px_10px_0_#002452] p-8 sm:p-10 space-y-6">
        {/* Progress Header */}
        <div className="space-y-2">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-block bg-[#FFDB45] text-[#002452] border-2 border-[#002452] shadow-[2px_2px_0_#002452] px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                Post-Mission Assessment
              </span>
              {currentQ.difficulty && (
                <span className="bg-slate-100 text-[#002452] border-2 border-[#002452] px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase shadow-[2px_2px_0_#002452]">
                  {currentQ.difficulty}
                </span>
              )}
              {currentQ.channel && (
                <span className="bg-[#FFF9ED] text-[#002452] border-2 border-[#002452] px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase shadow-[2px_2px_0_#002452]">
                  {currentQ.channel}
                </span>
              )}
            </div>
            <span className="text-xs font-black text-[#002452] bg-[#FFF9ED] border-2 border-[#002452] shadow-[2px_2px_0_#002452] px-3 py-1 rounded-full">
              QUESTION {currentIndex + 1} OF {questions.length}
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

        {/* Question Header */}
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
                  <span>Spot on!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 stroke-[2.8]" />
                  <span>Watch out!</span>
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
            <span>{isLastQuestion ? (submitting ? 'Submitting...' : 'View Final Results →') : 'Next Question →'}</span>
          </button>
        )}
      </div>
    </div>
  );
};
