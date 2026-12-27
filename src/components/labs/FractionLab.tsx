import React, { useState } from 'react';
import { MathBlock } from '../MathText';
import { toBnDigits } from '../../utils/bn';

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

export const FractionLab: React.FC = () => {
  const [n1, setN1] = useState(3);
  const [d1, setD1] = useState(4);
  const [n2, setN2] = useState(5);
  const [d2, setD2] = useState(6);
  const [op, setOp] = useState<'+' | '-'>('+');

  const common = lcm(d1, d2);
  const m1 = common / d1;
  const m2 = common / d2;
  const eq1 = n1 * m1;
  const eq2 = n2 * m2;
  const rawNum = op === '+' ? eq1 + eq2 : eq1 - eq2;
  const g = gcd(Math.abs(rawNum), common);
  const simpN = rawNum / g;
  const simpD = common / g;

  return (
    <div className="space-y-4 sm:space-y-5">
      <p className="text-sm text-slate-600 dark:text-slate-300">
        সাধারণ হর (ল.সা.গু.) নির্ণয় করে কীভাবে দুটি ভগ্নাংশকে ধাপে ধাপে সমহর ও যোগ-বিয়োগ করতে হয় দেখো:
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 rounded-2xl border border-purple-200/80 bg-gradient-to-br from-purple-50/50 to-slate-50/70 p-3.5 sm:p-5 dark:border-slate-700 dark:from-slate-900/60 dark:to-slate-900/60">
        <div className="flex flex-col items-center gap-1.5">
          <input type="number" value={n1} min={1} max={30} onChange={(e) => setN1(Math.max(1, Number(e.target.value)))} className="min-h-[44px] w-16 sm:w-20 rounded-xl border border-slate-300 bg-white py-1.5 text-center text-base sm:text-lg font-bold dark:border-slate-600 dark:bg-slate-800" />
          <div className="h-0.5 w-16 sm:w-20 bg-slate-800 dark:bg-slate-200" />
          <input type="number" value={d1} min={1} max={30} onChange={(e) => setD1(Math.max(1, Number(e.target.value)))} className="min-h-[44px] w-16 sm:w-20 rounded-xl border border-slate-300 bg-white py-1.5 text-center text-base sm:text-lg font-bold dark:border-slate-600 dark:bg-slate-800" />
        </div>

        <div className="flex flex-col gap-2">
          {(['+', '-'] as const).map((sym) => (
            <button
              key={sym}
              onClick={() => setOp(sym)}
              className={`min-h-[40px] min-w-[40px] h-10 w-10 rounded-xl font-extrabold text-lg cursor-pointer transition ${
                op === sym ? 'bg-purple-600 text-white shadow-sm' : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-200'
              }`}
            >
              {sym}
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <input type="number" value={n2} min={1} max={30} onChange={(e) => setN2(Math.max(1, Number(e.target.value)))} className="min-h-[44px] w-16 sm:w-20 rounded-xl border border-slate-300 bg-white py-1.5 text-center text-base sm:text-lg font-bold dark:border-slate-600 dark:bg-slate-800" />
          <div className="h-0.5 w-16 sm:w-20 bg-slate-800 dark:bg-slate-200" />
          <input type="number" value={d2} min={1} max={30} onChange={(e) => setD2(Math.max(1, Number(e.target.value)))} className="min-h-[44px] w-16 sm:w-20 rounded-xl border border-slate-300 bg-white py-1.5 text-center text-base sm:text-lg font-bold dark:border-slate-600 dark:bg-slate-800" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-purple-200 bg-purple-50/70 p-3.5 sm:p-4 dark:border-purple-800 dark:bg-purple-900/20">
          <div className="text-xs font-bold text-purple-700 dark:text-purple-300">ধাপ ১: হরের ল.সা.গু.</div>
          <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-200">
            {toBnDigits(d1)} ও {toBnDigits(d2)}-এর ল.সা.গু. = <strong className="text-lg">{toBnDigits(common)}</strong>
          </p>
        </div>
        <div className="overflow-x-auto rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5 sm:p-4 dark:border-indigo-800 dark:bg-indigo-900/20">
          <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300">ধাপ ২: সমহরবিশিষ্ট রূপ</div>
          <MathBlock latex={`\\frac{${eq1}}{${common}} ${op} \\frac{${eq2}}{${common}}`} />
        </div>
        <div className="overflow-x-auto rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 sm:p-4 dark:border-emerald-800 dark:bg-emerald-900/20">
          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">ধাপ ৩: লঘিষ্ঠ উত্তর</div>
          <MathBlock latex={simpD === 1 ? `${simpN}` : `\\frac{${simpN}}{${simpD}}`} />
          <div className="text-center text-xs text-slate-500 dark:text-slate-400">
            (গ.সা.গু. {toBnDigits(g)} দিয়ে লঘিষ্ঠ করা হয়েছে)
          </div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 dark:border-slate-700 dark:bg-slate-900">
        <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">বীজগণিতীয় ভগ্নাংশের উদাহরণ (একই নিয়মে!)</div>
        <MathBlock latex={`\\frac{a}{x+1} + \\frac{b}{x-1} = \\frac{a(x-1) + b(x+1)}{(x+1)(x-1)} = \\frac{(a+b)x + (b-a)}{x^2 - 1}`} />
      </div>
    </div>
  );
};
