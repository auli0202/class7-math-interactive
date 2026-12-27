import React, { useMemo, useState } from 'react';
import { CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { toBnDigits, toEnDigits } from '../../utils/bn';
import { MathText } from '../MathText';

function primeFactorize(n: number): number[] {
  const factors: number[] = [];
  let num = Math.floor(Math.abs(n));
  if (num < 2) return factors;
  while (num % 2 === 0) {
    factors.push(2);
    num /= 2;
  }
  for (let d = 3; d * d <= num; d += 2) {
    while (num % d === 0) {
      factors.push(d);
      num /= d;
    }
  }
  if (num > 1) factors.push(num);
  return factors;
}

function factorPairs(factors: number[]) {
  const counts: Record<number, number> = {};
  for (const f of factors) counts[f] = (counts[f] || 0) + 1;
  const pairs: Array<{ p: number; count: number; pairCount: number; odd: boolean }> = [];
  let needed = 1;
  for (const key of Object.keys(counts).map(Number).sort((a, b) => a - b)) {
    const c = counts[key];
    pairs.push({ p: key, count: c, pairCount: Math.floor(c / 2), odd: c % 2 === 1 });
    if (c % 2 === 1) needed *= key;
  }
  return { pairs, needed };
}

export const SqrtLab: React.FC = () => {
  const [rawNum, setRawNum] = useState('144');
  const [tab, setTab] = useState<'factor' | 'grid' | 'line'>('factor');
  const [selectedPoint, setSelectedPoint] = useState<string>('sqrt2');

  const n = useMemo(() => {
    const parsed = parseInt(toEnDigits(rawNum), 10);
    if (Number.isNaN(parsed) || parsed < 1) return 144;
    return Math.min(parsed, 999999);
  }, [rawNum]);

  const factors = useMemo(() => primeFactorize(n), [n]);
  const { pairs, needed } = useMemo(() => factorPairs(factors), [factors]);
  const sqrtVal = Math.sqrt(n);
  const isPerfect = Number.isInteger(sqrtVal);
  const gridSize = Math.min(12, Math.max(1, Math.floor(Math.sqrt(Math.min(n, 144)))));

  const numberLinePoints = [
    { id: '1', label: '$1$', val: 1, type: 'মূলদ', desc: 'পূর্ণসংখ্যা ও পূর্ণবর্গ ($1 = \\frac{1}{1}$)' },
    { id: 'sqrt2', label: '$\\sqrt{2}$', val: Math.SQRT2, type: 'অমূলদ', desc: 'প্রায় $1.41421...$, অসীম ও অনাবৃত্ত দশমিক' },
    { id: '3/2', label: '$\\frac{3}{2}$', val: 1.5, type: 'মূলদ', desc: 'ভগ্নাংশ আকারে প্রকাশযোগ্য ($1.5$)' },
    { id: 'sqrt3', label: '$\\sqrt{3}$', val: Math.sqrt(3), type: 'অমূলদ', desc: 'প্রায় $1.73205...$, পূর্ণবর্গ নয় এমন সংখ্যার বর্গমূল' },
    { id: '2', label: '$2$', val: 2, type: 'মূলদ', desc: 'স্বাভাবিক সংখ্যা ($\\sqrt{4} = 2$)' },
    { id: 'sqrt5', label: '$\\sqrt{5}$', val: Math.sqrt(5), type: 'অমূলদ', desc: 'প্রায় $2.23606...$, অমূলদ সংখ্যা' },
    { id: '2.75', label: '$2.75$', val: 2.75, type: 'মূলদ', desc: 'সসীম দশমিক ($\\frac{11}{4}$)' },
    { id: '3', label: '$3$', val: 3, type: 'মূলদ', desc: 'পূর্ণসংখ্যা ($\\sqrt{9} = 3$)' },
    { id: 'pi', label: '$\\pi$', val: Math.PI, type: 'অমূলদ', desc: 'প্রায় $3.14159...$, বৃত্তের পরিধি ও ব্যাসের অনুপাত' },
  ];

  const activePoint = numberLinePoints.find((p) => p.id === selectedPoint) ?? numberLinePoints[1];

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'factor', label: 'মৌলিক গুণনীয়ক ও বর্গমূল' },
          { id: 'grid', label: 'বর্গক্ষেত্র গ্রিড ভিজ্যুয়ালাইজার' },
          { id: 'line', label: 'সংখ্যারেখায় মূলদ ও অমূলদ' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as typeof tab)}
            className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs sm:px-4 sm:text-sm font-semibold transition cursor-pointer ${
              tab === t.id
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'factor' && (
        <div className="grid grid-cols-1 gap-3.5 sm:gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-5 dark:border-slate-700 dark:bg-slate-900/60">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
              যেকোনো স্বাভাবিক সংখ্যা লিখো (১ থেকে ৯৯৯৯৯৯):
            </label>
            <div className="mt-2 flex gap-2">
              <input
                type="text"
                value={rawNum}
                onChange={(e) => setRawNum(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-lg font-bold text-teal-700 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-teal-300"
                placeholder="যেমন: ১৪৪ বা 225"
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {['36', '144', '225', '3136', '147', '50'].map((preset) => (
                <button
                  key={preset}
                  onClick={() => setRawNum(preset)}
                  className="min-h-[40px] rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:border-teal-400 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 cursor-pointer transition"
                >
                  {toBnDigits(preset)}
                </button>
              ))}
            </div>

            <div className="mt-4 sm:mt-5 flex items-start gap-3 rounded-xl border p-3.5 sm:p-4 bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700">
              {isPerfect ? (
                <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-500 mt-0.5" />
              ) : (
                <XCircle className="h-6 w-6 shrink-0 text-amber-500 mt-0.5" />
              )}
              <div className="min-w-0">
                <p className="font-bold text-slate-900 dark:text-white">
                  {toBnDigits(n)}{' '}
                  {isPerfect ? 'একটি পূর্ণবর্গ সংখ্যা! (মূলদ বর্গমূল)' : 'পূর্ণবর্গ সংখ্যা নয়! (অমূলদ বর্গমূল)'}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  <MathText
                    text={`$\\sqrt{${n}} ${isPerfect ? '=' : '\\approx'} ${toBnDigits(
                      isPerfect ? sqrtVal : sqrtVal.toFixed(4)
                    )}$`}
                  />
                </p>
                {!isPerfect && (
                  <p className="mt-2 inline-flex flex-wrap items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-800 dark:bg-amber-900/30 dark:text-amber-200">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      সবচেয়ে ছোট যে সংখ্যা দিয়ে গুণ বা ভাগ করলে পূর্ণবর্গ হবে: <strong>{toBnDigits(needed)}</strong>
                    </span>
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-5 dark:border-slate-700 dark:bg-slate-900/60">
            <h4 className="font-bold text-slate-900 dark:text-white">
              মৌলিক গুণনীয়ক বিশ্লেষণ ও জোড়া গঠন
            </h4>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              প্রতিটি জোড়া থেকে একটি করে গুণনীয়ক নিয়ে গুণ করলেই বর্গমূল পাওয়া যায়।
            </p>

            {n === 1 ? (
              <p className="mt-4 rounded-xl bg-teal-50 p-3 text-sm text-teal-800 dark:bg-teal-900/30 dark:text-teal-200">
                <MathText text={'$1 = 1 \\times 1$, তাই $\\sqrt{1} = 1$।'} />
              </p>
            ) : (
              <>
                <div className="mt-4 rounded-xl bg-slate-50 p-3 font-mono text-sm dark:bg-slate-800 overflow-x-auto">
                  {toBnDigits(n)} = {factors.map((f) => toBnDigits(f)).join(' × ')}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {pairs.map((item) => (
                    <div
                      key={item.p}
                      className={`rounded-xl border px-3 py-2 text-sm ${
                        item.odd
                          ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-900/30 dark:text-amber-200'
                          : 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-200'
                      }`}
                    >
                      <span className="font-bold">{toBnDigits(item.p)}</span> আছে {toBnDigits(item.count)} বার
                      <span className="ml-1.5 text-xs opacity-80">
                        ({item.odd ? 'জোড়াহীন!' : `${toBnDigits(item.pairCount)} জোড়া`})
                      </span>
                    </div>
                  ))}
                </div>
                {isPerfect ? (
                  <div className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200">
                    বর্গমূল ={' '}
                    {pairs
                      .flatMap((p) => Array(p.pairCount).fill(toBnDigits(p.p)))
                      .join(' × ')}{' '}
                    = {toBnDigits(sqrtVal)}
                  </div>
                ) : (
                  <div className="mt-4 rounded-xl bg-indigo-50 p-3 text-sm text-indigo-900 dark:bg-indigo-900/30 dark:text-indigo-200">
                    গুণ করলে পূর্ণবর্গ: {toBnDigits(n)} × {toBnDigits(needed)} = {toBnDigits(n * needed)} (বর্গমূল{' '}
                    {toBnDigits(Math.sqrt(n * needed))})
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {tab === 'grid' && (
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-[1fr_auto] items-center">
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 dark:text-white">
              বর্গক্ষেত্র ও টাইলস গ্রিড ({toBnDigits(gridSize)} × {toBnDigits(gridSize)} ={' '}
              {toBnDigits(gridSize * gridSize)})
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              একটি বর্গাকার মাঠ বা ঘরের প্রতি সারিতে যতগুলো টাইলস থাকবে, মোট সারিও হবে ততগুলো। নিচের স্লাইডার সরিয়ে দেখো:
            </p>
            <input
              type="range"
              min={1}
              max={12}
              value={gridSize}
              onChange={(e) => setRawNum(String(Number(e.target.value) ** 2))}
              className="h-2.5 w-full cursor-pointer accent-teal-600"
            />
            <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
              <div className="rounded-xl bg-slate-100 p-2.5 sm:p-3 dark:bg-slate-800">
                <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">বাহুর দৈর্ঘ্য</div>
                <div className="text-base sm:text-xl font-bold text-teal-700 dark:text-teal-300">{toBnDigits(gridSize)} একক</div>
              </div>
              <div className="rounded-xl bg-slate-100 p-2.5 sm:p-3 dark:bg-slate-800">
                <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">মোট টাইলস (বর্গ)</div>
                <div className="text-base sm:text-xl font-bold text-indigo-700 dark:text-indigo-300">
                  {toBnDigits(gridSize * gridSize)}টি
                </div>
              </div>
              <div className="rounded-xl bg-slate-100 p-2.5 sm:p-3 dark:bg-slate-800">
                <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">পরিসীমা</div>
                <div className="text-base sm:text-xl font-bold text-amber-700 dark:text-amber-300">
                  {toBnDigits(gridSize * 4)} একক
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center rounded-2xl border border-teal-200/80 bg-gradient-to-br from-teal-50/50 to-white p-3.5 sm:p-5 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">
            <div
              className="grid gap-1 w-full max-w-[288px]"
              style={{
                gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: gridSize * gridSize }).map((_, idx) => {
                const row = Math.floor(idx / gridSize);
                const col = idx % gridSize;
                const isDiag = row === col;
                return (
                  <div
                    key={idx}
                    className={`aspect-square rounded-sm transition-all ${
                      isDiag
                        ? 'bg-amber-400 dark:bg-amber-500'
                        : (row + col) % 2 === 0
                        ? 'bg-teal-500 dark:bg-teal-600'
                        : 'bg-teal-300 dark:bg-teal-800'
                    }`}
                    title={`(${toBnDigits(row + 1)}, ${toBnDigits(col + 1)})`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}

      {tab === 'line' && (
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            সংখ্যারেখার যেকোনো বিন্দুতে ক্লিক করে দেখো সেটি মূলদ (সবুজ) নাকি অমূলদ (বেগুনি):
          </p>
          <div className="overflow-x-auto rounded-2xl border border-indigo-200/80 bg-gradient-to-b from-indigo-50/40 to-white p-3.5 sm:p-5 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">
            <svg viewBox="0 0 640 140" className="w-full min-w-[480px] max-w-full h-auto">
              <line x1="30" y1="80" x2="610" y2="80" className="svg-stroke-ink" strokeWidth="2.5" />
              {[0, 1, 2, 3, 4].map((tick) => {
                const x = 50 + tick * 135;
                return (
                  <g key={tick}>
                    <line x1={x} y1="70" x2={x} y2="90" className="svg-stroke-ink" strokeWidth="2.2" />
                    <text x={x} y="114" textAnchor="middle" className="svg-ink text-[13px] font-bold">
                      {toBnDigits(tick)}
                    </text>
                  </g>
                );
              })}
              {numberLinePoints.map((pt) => {
                const x = 50 + pt.val * 135;
                const isSelected = pt.id === selectedPoint;
                const isIrr = pt.type === 'অমূলদ';
                return (
                  <g
                    key={pt.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedPoint(pt.id)}
                  >
                    <circle cx={x} cy={80} r={18} fill="transparent" />
                    <circle
                      cx={x}
                      cy={80}
                      r={isSelected ? 11 : 7.5}
                      className={
                        isIrr
                          ? 'fill-indigo-600 stroke-white dark:fill-indigo-400'
                          : 'fill-emerald-600 stroke-white dark:fill-emerald-400'
                      }
                      strokeWidth="2.5"
                    />
                    <text
                      x={x}
                      y={pt.val === 1.5 || pt.val === 1.7320508075688772 ? 32 : 52}
                      textAnchor="middle"
                      className={`text-[12px] font-semibold ${
                        isIrr ? 'fill-indigo-700 dark:fill-indigo-300' : 'fill-emerald-700 dark:fill-emerald-300'
                      }`}
                    >
                      {pt.id === 'sqrt2'
                        ? '√২'
                        : pt.id === 'sqrt3'
                        ? '√৩'
                        : pt.id === 'sqrt5'
                        ? '√৫'
                        : pt.id === '3/2'
                        ? '৩/২'
                        : pt.id === 'pi'
                        ? 'π'
                        : toBnDigits(pt.id)}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:p-4 dark:border-slate-700 dark:bg-slate-800/70">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold text-white ${
                  activePoint.type === 'অমূলদ' ? 'bg-indigo-600' : 'bg-emerald-600'
                }`}
              >
                {activePoint.type} সংখ্যা
              </span>
              <span className="font-bold text-slate-900 dark:text-white">
                <MathText text={activePoint.label} /> ≈ {toBnDigits(activePoint.val.toFixed(4))}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
              <MathText text={activePoint.desc} />
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
