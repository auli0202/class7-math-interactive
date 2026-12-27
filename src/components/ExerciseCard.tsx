import React, { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type { ExerciseProblem } from '../data/types';
import { MathText } from './MathText';
import { EXERCISE_FIGURES } from './TextbookFigures';
import { checkNumericOrShortAnswer, toBnDigits } from '../utils/bn';

interface ExerciseCardProps {
  problem: ExerciseProblem;
  solved: boolean;
  bookmarked: boolean;
  onMarkSolved: (problemId: string, correct: boolean) => void;
  onToggleBookmark: (problemId: string) => void;
}

const DIFF_BADGE: Record<ExerciseProblem['difficulty'], { label: string; cls: string }> = {
  easy: { label: 'সহজ', cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300' },
  medium: { label: 'মাঝারি', cls: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300' },
  hard: { label: 'সৃজনশীল / কঠিন', cls: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300' },
};

const TYPE_LABEL: Record<ExerciseProblem['type'], string> = {
  mcq: 'বহুনির্বাচনি (MCQ)',
  numeric: 'গাণিতিক উত্তর',
  short: 'সংক্ষিপ্ত প্রশ্ন',
  descriptive: 'বর্ণনামূলক সমস্যা',
  construction: 'সম্পাদ্য (অঙ্কন)',
  proof: 'প্রমাণ (উপপাদ্য)',
};

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  problem,
  solved,
  bookmarked,
  onMarkSolved,
  onToggleBookmark,
}) => {
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [userInput, setUserInput] = useState('');
  const [checkState, setCheckState] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showHint, setShowHint] = useState(false);
  const [revealedSteps, setRevealedSteps] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const steps = problem.steps ?? [];
  const diff = DIFF_BADGE[problem.difficulty] ?? DIFF_BADGE.medium;

  const handleMcqPick = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    const isRight = idx === problem.correctOptionIndex;
    setCheckState(isRight ? 'correct' : 'wrong');
    if (isRight) onMarkSolved(problem.id, true);
  };

  const handleCheckNumeric = () => {
    const ok = checkNumericOrShortAnswer(
      userInput,
      problem.correctAnswer,
      problem.acceptedAnswers,
      problem.answerDisplayBn
    );
    setCheckState(ok ? 'correct' : 'wrong');
    if (ok) onMarkSolved(problem.id, true);
  };

  const handleReset = () => {
    setSelectedOpt(null);
    setUserInput('');
    setCheckState('idle');
    setShowAnswer(false);
    setRevealedSteps(0);
  };

  return (
    <article
      className={`py-6 first:pt-4 last:pb-4 transition-colors ${
        solved ? 'bg-emerald-50/25 -mx-2 px-2 rounded-xl dark:bg-emerald-950/15' : ''
      }`}
    >
      {/* Clean single-line metadata row */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-extrabold text-[#13254b] dark:text-teal-300">
            {problem.exerciseSet} • {problem.numberBn}
          </span>
          <span className="text-ink-muted">•</span>
          <span className="font-bold text-ink-2">
            {TYPE_LABEL[problem.type]}
          </span>
          <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${diff.cls}`}>
            {diff.label}
          </span>
          {solved && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] font-extrabold text-white">
              <CheckCircle2 className="h-3 w-3" /> সম্পন্ন
            </span>
          )}
        </div>

        <button
          onClick={() => onToggleBookmark(problem.id)}
          aria-label="বুকমার্ক করো"
          className={`rounded-lg p-1.5 transition cursor-pointer ${
            bookmarked
              ? 'bg-amber-200 text-amber-950 dark:bg-amber-900/60 dark:text-amber-200'
              : 'text-ink-muted hover:bg-[var(--paper-subtle)] hover:text-ink'
          }`}
        >
          <Bookmark className="h-4 w-4" fill={bookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Natural flowing textbook question — no nested box */}
      <div className="mb-4">
        <div className="text-[17px] sm:text-[18.5px] font-bold leading-[1.85] text-ink">
          <MathText text={problem.questionBn} block />
        </div>
        {EXERCISE_FIGURES[problem.id]}
      </div>

      {/* MCQ Options */}
      {problem.type === 'mcq' && problem.options && (
        <div className="grid gap-2.5 sm:grid-cols-2 mb-4">
          {problem.options.map((opt, idx) => {
            const isPicked = selectedOpt === idx;
            const isCorrect = idx === problem.correctOptionIndex;
            let cls =
              'border-2 border-[var(--paper-border)] bg-[var(--paper-surface)] text-ink hover:border-[#064e3b] hover:bg-teal-50/60 dark:hover:border-teal-400 dark:hover:bg-teal-950/30';
            if (selectedOpt !== null) {
              if (isCorrect) {
                cls =
                  'border-2 border-emerald-600 bg-emerald-100 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-900/50 dark:text-white';
              } else if (isPicked && !isCorrect) {
                cls =
                  'border-2 border-rose-600 bg-rose-100 text-rose-950 dark:border-rose-400 dark:bg-rose-900/50 dark:text-white';
              } else {
                cls = 'border border-slate-300 bg-slate-100/80 text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300';
              }
            }
            return (
              <button
                key={idx}
                onClick={() => handleMcqPick(idx)}
                className={`flex items-center justify-between rounded-xl p-3.5 sm:p-4 text-left text-[15px] sm:text-base font-bold transition cursor-pointer ${cls}`}
              >
                <span className="pr-2">
                  <MathText text={opt} />
                </span>
                {selectedOpt !== null && isCorrect && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-300" />
                )}
                {selectedOpt !== null && isPicked && !isCorrect && (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-700 dark:text-rose-300" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Numeric / Short answer checker */}
      {(problem.type === 'numeric' || (problem.type === 'short' && (problem.correctAnswer || problem.acceptedAnswers?.length))) && (
        <div className="mb-4 flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCheckNumeric()}
            placeholder="তোমার উত্তর লিখো (বাংলা বা ইংরেজি অঙ্কে)..."
            className="w-full sm:flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-800 dark:focus:bg-slate-900"
          />
          <button
            onClick={handleCheckNumeric}
            className="w-full sm:w-auto rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-700 transition cursor-pointer"
          >
            যাচাই করো
          </button>
        </div>
      )}

      {/* Feedback Banner */}
      {checkState !== 'idle' && (
        <div
          className={`mb-4 flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold ${
            checkState === 'correct'
              ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200'
              : 'bg-rose-100 text-rose-900 dark:bg-rose-900/40 dark:text-rose-200'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            {checkState === 'correct' ? (
              <>
                <Sparkles className="h-4 w-4" /> দারুণ! একদম সঠিক উত্তর হয়েছে (+১০ XP)
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4" /> একটু ভুল হয়েছে। ইঙ্গিত বা সমাধান দেখে আবার চেষ্টা করো!
              </>
            )}
          </span>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-lg bg-white/70 px-2.5 py-1 text-xs font-bold hover:bg-white dark:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" /> আবার
          </button>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        {problem.hintBn && (
          <button
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-900/30 dark:text-amber-300 cursor-pointer"
          >
            <Lightbulb className="h-3.5 w-3.5" /> {showHint ? 'ইঙ্গিত লুকাও' : 'ইঙ্গিত দেখো'}
          </button>
        )}

        {steps.length > 0 && (
          <button
            onClick={() =>
              setRevealedSteps((s) => (s < steps.length ? s + 1 : 0))
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-800 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300 cursor-pointer"
          >
            {revealedSteps === 0 ? (
              <>
                <ChevronDown className="h-3.5 w-3.5" /> ধাপে ধাপে সমাধান দেখো
              </>
            ) : revealedSteps < steps.length ? (
              <>
                <ChevronDown className="h-3.5 w-3.5" /> পরবর্তী ধাপ ({toBnDigits(revealedSteps)}/{toBnDigits(steps.length)})
              </>
            ) : (
              <>
                <ChevronUp className="h-3.5 w-3.5" /> সমাধান লুকাও
              </>
            )}
          </button>
        )}

        <button
          onClick={() => setShowAnswer((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
        >
          {showAnswer ? 'উত্তর লুকাও' : 'সঠিক উত্তর'}
        </button>

        {!solved && (
          <button
            onClick={() => onMarkSolved(problem.id, true)}
            className="ml-auto inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-white px-3 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-50 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-300 cursor-pointer"
          >
            <CheckCircle2 className="h-3.5 w-3.5" /> সমাধান করেছি
          </button>
        )}
      </div>

      {/* Hint */}
      {showHint && problem.hintBn && (
        <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-100">
          <strong className="mr-1.5">ইঙ্গিত:</strong>
          <MathText text={problem.hintBn} />
        </div>
      )}

      {/* Steps */}
      {revealedSteps > 0 && (
        <div className="mt-3 space-y-2 rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-900 dark:bg-indigo-950/25">
          {steps.slice(0, revealedSteps).map((step, i) => (
            <div key={i} className="flex gap-2.5 text-sm text-slate-800 dark:text-slate-200">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white mt-0.5">
                {toBnDigits(i + 1)}
              </span>
              <div className="flex-1">
                <MathText text={step} block />
              </div>
            </div>
          ))}
          {revealedSteps < steps.length && (
            <button
              onClick={() => setRevealedSteps(steps.length)}
              className="mt-1 text-xs font-bold text-indigo-700 underline dark:text-indigo-300 cursor-pointer"
            >
              সবগুলো ধাপ একসাথে দেখাও
            </button>
          )}
        </div>
      )}

      {/* Answer */}
      {showAnswer && (
        <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-sm text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-100">
          <strong className="mr-1.5">উত্তর (পাঠ্যবই অনুযায়ী):</strong>
          <MathText text={problem.answerDisplayBn} />
        </div>
      )}
    </article>
  );
};
