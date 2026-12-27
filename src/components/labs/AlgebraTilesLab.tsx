import React, { useState } from 'react';
import { MathBlock, MathText } from '../MathText';
import { toBnDigits } from '../../utils/bn';

export const AlgebraTilesLab: React.FC = () => {
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [c, setC] = useState(1);
  const [d, setD] = useState(4);
  const [m, setM] = useState(3);
  const [n, setN] = useState(2);

  const ac = a * c;
  const ad = a * d;
  const bc = b * c;
  const bd = b * d;
  const mid = ad + bc;

  const fmtTerm = (coef: number, sym: string, first = false) => {
    if (coef === 0) return '';
    const sign = coef < 0 ? (first ? '-' : ' - ') : first ? '' : ' + ';
    const abs = Math.abs(coef);
    const num = abs === 1 && sym ? '' : String(abs);
    return `${sign}${num}${sym}`;
  };

  const expanded =
    `${fmtTerm(ac, 'x^2', true)}${fmtTerm(mid, 'x', ac === 0)}${fmtTerm(bd, '', ac === 0 && mid === 0)}` || '0';

  const factorStr = `(${a === 1 ? '' : a}x ${b >= 0 ? '+' : '-'} ${Math.abs(b)})(${c === 1 ? '' : c}x ${d >= 0 ? '+' : '-'} ${Math.abs(d)})`;

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 gap-3.5 sm:gap-5 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-5 dark:border-slate-700 dark:bg-slate-900/60">
          <h4 className="font-bold text-slate-900 dark:text-white">
            দ্বিপদী রাশির গুণফল (এরিয়া মডেল)
          </h4>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">সহগ ও ধ্রুবক পরিবর্তন করে দেখো চারটি অংশের ক্ষেত্রফল কীভাবে যোগ হয়:</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { label: 'a (প্রথম x-এর সহগ)', val: a, set: setA, min: 1, max: 5 },
              { label: 'b (প্রথম ধ্রুবক)', val: b, set: setB, min: -6, max: 6 },
              { label: 'c (দ্বিতীয় x-এর সহগ)', val: c, set: setC, min: 1, max: 5 },
              { label: 'd (দ্বিতীয় ধ্রুবক)', val: d, set: setD, min: -6, max: 6 },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
                <div className="flex justify-between gap-2 text-xs sm:text-sm font-semibold">
                  <span>{item.label}</span>
                  <span className="shrink-0 text-indigo-600 dark:text-indigo-300">{toBnDigits(item.val)}</span>
                </div>
                <input
                  type="range"
                  min={item.min}
                  max={item.max}
                  value={item.val}
                  onChange={(e) => item.set(Number(e.target.value))}
                  className="mt-2 h-2.5 w-full cursor-pointer accent-indigo-600"
                />
              </div>
            ))}
          </div>

          <div className="overflow-x-auto rounded-xl border border-indigo-200 bg-white p-3.5 sm:p-4 dark:border-indigo-800 dark:bg-slate-900">
            <MathBlock latex={`${factorStr} = ${expanded}`} />
            <div className="mt-2 text-xs text-slate-600 dark:text-slate-300 text-center">
              <MathText text={`বিস্তারিত: $${ac}x^2 + (${ad}x) + (${bc}x) + (${bd})$`} />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/40 to-white p-3.5 sm:p-5 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">
          <div className="mb-3 text-xs font-bold text-slate-500 uppercase tracking-wide text-center">
            ক্ষেত্রফল বিভাজন চিত্র (Area Model)
          </div>
          <div className="grid grid-cols-[auto_1fr_1fr] gap-1.5 sm:gap-2 w-full max-w-sm text-center text-xs sm:text-sm font-bold">
            <div />
            <div className="rounded-lg bg-slate-100 py-1.5 text-indigo-700 dark:bg-slate-800 dark:text-indigo-300">
              <MathText text={`$${c === 1 ? '' : c}x$`} />
            </div>
            <div className="rounded-lg bg-slate-100 py-1.5 text-amber-700 dark:bg-slate-800 dark:text-amber-300">
              <MathText text={`$${d >= 0 ? '+' : ''}${d}$`} />
            </div>

            <div className="flex items-center justify-center rounded-lg bg-slate-100 px-2.5 sm:px-3 text-indigo-700 dark:bg-slate-800 dark:text-indigo-300">
              <MathText text={`$${a === 1 ? '' : a}x$`} />
            </div>
            <div className="flex min-h-[76px] sm:min-h-[84px] items-center justify-center rounded-xl border-2 border-indigo-400 bg-indigo-50 text-indigo-900 dark:border-indigo-500 dark:bg-indigo-900/30 dark:text-indigo-100">
              <MathText text={`$${ac}x^2$`} />
            </div>
            <div className="flex min-h-[76px] sm:min-h-[84px] items-center justify-center rounded-xl border-2 border-sky-400 bg-sky-50 text-sky-900 dark:border-sky-500 dark:bg-sky-900/30 dark:text-sky-100">
              <MathText text={`$${ad}x$`} />
            </div>

            <div className="flex items-center justify-center rounded-lg bg-slate-100 px-2.5 sm:px-3 text-amber-700 dark:bg-slate-800 dark:text-amber-300">
              <MathText text={`$${b >= 0 ? '+' : ''}${b}$`} />
            </div>
            <div className="flex min-h-[68px] sm:min-h-[70px] items-center justify-center rounded-xl border-2 border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-900/30 dark:text-emerald-100">
              <MathText text={`$${bc}x$`} />
            </div>
            <div className={`flex min-h-[68px] sm:min-h-[70px] items-center justify-center rounded-xl border-2 ${bd >= 0 ? 'border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-900/30 dark:text-amber-100' : 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-900/30 dark:text-rose-100'}`}>
              <MathText text={`$${bd}$`} />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-5 dark:border-slate-700 dark:bg-slate-900/60">
        <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-3">সূচক বিধি (Exponent Laws) স্যান্ডবক্স</h4>
        <div className="space-y-3.5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
              <div className="flex justify-between text-xs sm:text-sm font-semibold">
                <span>m এর মান</span>
                <span className="text-indigo-600 dark:text-indigo-300">m = {toBnDigits(m)}</span>
              </div>
              <input type="range" min={1} max={8} value={m} onChange={(e) => setM(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-indigo-600" />
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
              <div className="flex justify-between text-xs sm:text-sm font-semibold">
                <span>n এর মান</span>
                <span className="text-teal-600 dark:text-teal-300">n = {toBnDigits(n)}</span>
              </div>
              <input type="range" min={1} max={8} value={n} onChange={(e) => setN(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-teal-600" />
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5 sm:gap-3 text-sm font-semibold">
            <span className="overflow-x-auto rounded-xl bg-white px-3.5 py-2 border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
              <MathText text={`$a^{${m}} \\times a^{${n}} = a^{${m + n}}$`} />
            </span>
            <span className="overflow-x-auto rounded-xl bg-white px-3.5 py-2 border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
              <MathText text={`$a^{${m}} \\div a^{${n}} = a^{${m - n}}$`} />
            </span>
            <span className="overflow-x-auto rounded-xl bg-white px-3.5 py-2 border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
              <MathText text={`$(a^{${m}})^{${n}} = a^{${m * n}}$`} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
