import React, { useEffect, useMemo, useState } from 'react';
import { Trophy, Timer, RotateCcw, CheckCircle2, XCircle, Play, Sparkles } from 'lucide-react';
import type { ChapterData, ExerciseProblem } from '../data/types';
import { MathText } from './MathText';
import { toBnDigits } from '../utils/bn';

interface QuizArenaProps {
  chapters: ChapterData[];
  onAwardXp: (amount: number, solvedProblemId?: string) => void;
}

type QuizItem = ExerciseProblem & { chapterTitle: string; chapterColor: string; chapterId: number };

export const QuizArena: React.FC<QuizArenaProps> = ({ chapters, onAwardXp }) => {
  const allMcqs = useMemo<QuizItem[]>(() => {
    return chapters.flatMap((c) =>
      c.exercises
        .filter((e) => e.type === 'mcq' && e.options && e.options.length >= 2 && e.correctOptionIndex !== undefined)
        .map((e) => ({ ...e, chapterTitle: c.titleBn, chapterColor: c.color, chapterId: c.id }))
    );
  }, [chapters]);

  const [selectedChIds, setSelectedChIds] = useState<number[]>(chapters.map((c) => c.id));
  const [questionCount, setQuestionCount] = useState(10);
  const [timed, setTimed] = useState(true);
  const [stage, setStage] = useState<'setup' | 'running' | 'result'>('setup');
  const [pool, setPool] = useState<QuizItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (stage !== 'running' || !timed) return;
    if (secondsLeft <= 0) {
      setStage('result');
      return;
    }
    const id = window.setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearInterval(id);
  }, [stage, timed, secondsLeft]);

  const toggleCh = (id: number) => {
    setSelectedChIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const startQuiz = (customPool?: QuizItem[]) => {
    const source =
      customPool ??
      allMcqs
        .filter((q) => selectedChIds.includes(q.chapterId))
        .sort(() => Math.random() - 0.5)
        .slice(0, questionCount);
    if (source.length === 0) return;
    setPool(source);
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(source.length * 45);
    setStage('running');
  };

  const currentQ = pool[currentIdx];

  const handlePick = (optIdx: number) => {
    if (!currentQ || answers[currentQ.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));
    if (optIdx === currentQ.correctOptionIndex) {
      onAwardXp(15, currentQ.id);
    }
  };

  const score = pool.reduce((acc, q) => (answers[q.id] === q.correctOptionIndex ? acc + 1 : acc), 0);
  const wrongItems = pool.filter((q) => answers[q.id] !== q.correctOptionIndex);

  if (stage === 'setup') {
    const availableCount = allMcqs.filter((q) => selectedChIds.includes(q.chapterId)).length;
    return (
      <div className="space-y-6">
        <div
          className="rounded-3xl border-2 border-[#141e30] bg-[#1e3a6e] bg-gradient-to-br from-[#1e3a6e] via-[#4c1d95] to-[#0a685e] p-6 sm:p-8 text-white shadow-[5px_5px_0px_#141e30]"
          style={{ backgroundColor: '#1e3a6e', backgroundImage: 'linear-gradient(135deg, #1e3a6e 0%, #4c1d95 55%, #0a685e 100%)' }}
        >
          <div className="flex items-center gap-2 text-indigo-100 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-4 w-4" /> স্মার্ট প্র্যাকটিস অ্যারেনা
          </div>
          <h1 className="mt-1 text-2xl sm:text-4xl font-extrabold">ইন্টারঅ্যাক্টিভ কুইজ ও পরীক্ষা প্রস্তুতি</h1>
          <p className="mt-2 text-sm text-indigo-100 max-w-2xl">
            পাঠ্যবইয়ের যাচাইকৃত বহুনির্বাচনি প্রশ্ন থেকে নিজের পছন্দমতো অধ্যায় বেছে কুইজ দাও। প্রতিটি সঠিক উত্তরে +১৫ XP অর্জন করো!
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold">
            মোট উপলব্ধ MCQ: {toBnDigits(availableCount)} টি
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-extrabold text-lg text-slate-900 dark:text-white">অধ্যায় নির্বাচন করো</h2>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedChIds(chapters.map((c) => c.id))}
                className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
              >
                সবগুলো বাছাই
              </button>
              <button
                onClick={() => setSelectedChIds([])}
                className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
              >
                মুছে ফেলো
              </button>
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {chapters.map((c) => {
              const cnt = allMcqs.filter((q) => q.chapterId === c.id).length;
              const active = selectedChIds.includes(c.id);
              return (
                <button
                  key={c.id}
                  onClick={() => toggleCh(c.id)}
                  className={`flex items-center justify-between rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                    active
                      ? 'border-teal-500 bg-teal-50/70 dark:border-teal-500 dark:bg-teal-950/30'
                      : 'border-slate-300 bg-white text-slate-800 hover:border-slate-500 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200'
                  }`}
                >
                  <div>
                    <div className="text-[11px] font-bold text-slate-500">{c.chapterLabelBn}</div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">{c.titleBn}</div>
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-slate-700 border border-slate-200 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200">
                    {toBnDigits(cnt)} MCQ
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-bold">প্রশ্ন সংখ্যা:</span>
              {[5, 10, 15, 20].map((num) => (
                <button
                  key={num}
                  onClick={() => setQuestionCount(num)}
                  className={`rounded-xl px-3.5 py-1.5 text-sm font-bold cursor-pointer ${
                    questionCount === num
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {toBnDigits(num)}
                </button>
              ))}
              <label className="ml-2 inline-flex items-center gap-2 text-sm font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={timed}
                  onChange={(e) => setTimed(e.target.checked)}
                  className="h-4 w-4 accent-teal-600"
                />
                টাইমার চালু (প্রতি প্রশ্নে ৪৫ সে.)
              </label>
            </div>

            <button
              disabled={availableCount === 0}
              onClick={() => startQuiz()}
              className="inline-flex items-center gap-2 rounded-2xl bg-teal-600 px-6 py-3 text-sm font-extrabold text-white shadow-md hover:bg-teal-700 disabled:opacity-40 cursor-pointer"
            >
              <Play className="h-4 w-4" /> কুইজ শুরু করো
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'result') {
    const pct = pool.length ? Math.round((score / pool.length) * 100) : 0;
    return (
      <div className="space-y-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <Trophy className="mx-auto h-14 w-14 text-amber-500" />
          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white">
            তোমার স্কোর: {toBnDigits(score)} / {toBnDigits(pool.length)} ({toBnDigits(pct)}%)
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            {pct >= 80
              ? 'অসাধারণ প্রস্তুতি! তুমি এই অধ্যায়গুলোতে দারুণ দক্ষ।'
              : pct >= 50
              ? 'ভালো চেষ্টা! ভুল প্রশ্নগুলো একবার দেখে নিলে আরও ভালো করবে।'
              : 'চিন্তা করো না! পাঠ্যবইয়ের উদাহরণগুলো পড়ে আবার চেষ্টা করো।'}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setStage('setup')}
              className="rounded-2xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white dark:bg-teal-600 cursor-pointer"
            >
              নতুন কুইজ সাজাও
            </button>
            {wrongItems.length > 0 && (
              <button
                onClick={() => startQuiz(wrongItems)}
                className="inline-flex items-center gap-2 rounded-2xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-amber-600 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" /> ভুল প্রশ্ন আবার চেষ্টা করো ({toBnDigits(wrongItems.length)})
              </button>
            )}
          </div>
        </div>

        <div className="space-y-3">
          {pool.map((q, i) => {
            const picked = answers[q.id];
            const ok = picked === q.correctOptionIndex;
            return (
              <div
                key={q.id}
                className={`rounded-2xl border p-4 ${
                  ok
                    ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900 dark:bg-emerald-950/20'
                    : 'border-rose-200 bg-rose-50/40 dark:border-rose-900 dark:bg-rose-950/20'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-sm font-bold">
                    {toBnDigits(i + 1)}. <MathText text={q.questionBn} />
                  </div>
                  {ok ? <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" /> : <XCircle className="h-5 w-5 shrink-0 text-rose-600" />}
                </div>
                <div className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                  সঠিক উত্তর: <strong><MathText text={q.answerDisplayBn} /></strong>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const picked = currentQ ? answers[currentQ.id] : undefined;
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="text-sm font-bold">
          প্রশ্ন {toBnDigits(currentIdx + 1)} / {toBnDigits(pool.length)}
        </div>
        {timed && (
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
            <Timer className="h-4 w-4" /> {toBnDigits(mins)}:{toBnDigits(String(secs).padStart(2, '0'))}
          </div>
        )}
        <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
          সঠিক: {toBnDigits(score)}
        </div>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-teal-500 to-indigo-500 transition-all"
          style={{ width: `${((currentIdx + 1) / pool.length) * 100}%` }}
        />
      </div>

      {currentQ && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap gap-2">
            <span
              className="rounded-full px-3 py-0.5 text-xs font-bold text-white"
              style={{ backgroundColor: currentQ.chapterColor }}
            >
              {currentQ.chapterTitle}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {currentQ.exerciseSet} • {currentQ.numberBn}
            </span>
          </div>

          <div className="text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
            <MathText text={currentQ.questionBn} block />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {currentQ.options?.map((opt, idx) => {
              const isCorrect = idx === currentQ.correctOptionIndex;
              const isPicked = picked === idx;
              let cls =
                'border-slate-200 bg-slate-50 hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800';
              if (picked !== undefined) {
                if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-900/30 dark:text-emerald-100';
                else if (isPicked) cls = 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-900/30 dark:text-rose-100';
                else cls = 'border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300';
              }
              return (
                <button
                  key={idx}
                  onClick={() => handlePick(idx)}
                  className={`rounded-2xl border p-4 text-left text-sm font-semibold transition cursor-pointer ${cls}`}
                >
                  <MathText text={opt} />
                </button>
              );
            })}
          </div>

          {picked !== undefined && currentQ.steps && currentQ.steps.length > 0 && (
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 text-sm dark:border-indigo-900 dark:bg-indigo-950/30">
              <div className="font-bold text-indigo-800 dark:text-indigo-300 mb-1">ব্যাখ্যা:</div>
              <MathText text={currentQ.steps.join(' ')} block />
            </div>
          )}

          <div className="flex justify-between pt-2">
            <button
              onClick={() => setStage('setup')}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
            >
              বাতিল করো
            </button>
            <button
              onClick={() => {
                if (currentIdx + 1 < pool.length) setCurrentIdx((i) => i + 1);
                else setStage('result');
              }}
              className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-700 cursor-pointer"
            >
              {currentIdx + 1 < pool.length ? 'পরবর্তী প্রশ্ন →' : 'ফলাফল দেখো'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
