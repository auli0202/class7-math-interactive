import React, { useState } from 'react';
import { MathBlock } from '../MathText';
import { toBnDigits } from '../../utils/bn';

export const EquationBalanceLab: React.FC = () => {
  const [tab, setTab] = useState<'balance' | 'graph'>('balance');

  // Equation ax + b = c
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [c, setC] = useState(11);
  const [guessX, setGuessX] = useState(2);

  const lhsVal = a * guessX + b;
  const trueX = (c - b) / a;
  const diff = lhsVal - c;
  const tilt = Math.max(-13, Math.min(13, diff * 1.4));
  const balanced = Math.abs(diff) < 0.001;

  // Graph state y = mx + k
  const [m, setM] = useState(1);
  const [k, setK] = useState(2);

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'balance', label: 'দাঁড়িপাল্লা সমীকরণ সিমুলেটর' },
          { id: 'graph', label: 'কার্তেসীয় লেখচিত্র প্লটার' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as typeof tab)}
            className={`min-h-[40px] flex-1 sm:flex-none rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition active:scale-[0.98] cursor-pointer ${
              tab === t.id
                ? 'bg-[#b83a14] text-white shadow-sm'
                : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'balance' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5 items-center">
          <div className="space-y-4 rounded-2xl border-2 border-amber-200/80 bg-gradient-to-br from-amber-50/60 to-slate-50 p-3.5 sm:p-5 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">
            <div className="overflow-x-auto rounded-xl border-2 border-slate-300 bg-white p-3 dark:border-slate-600 dark:bg-slate-800">
              <MathBlock latex={`${a}x ${b >= 0 ? '+' : '-'} ${Math.abs(b)} = ${c}`} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="rounded-xl border border-slate-200 bg-white/80 p-2.5 text-xs sm:text-sm font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                <div className="flex items-center justify-between">
                  <span>a</span>
                  <span className="text-[#b83a14] dark:text-amber-300">{toBnDigits(a)}</span>
                </div>
                <input type="range" min={1} max={5} value={a} onChange={(e) => setA(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-[#b83a14]" />
              </label>
              <label className="rounded-xl border border-slate-200 bg-white/80 p-2.5 text-xs sm:text-sm font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                <div className="flex items-center justify-between">
                  <span>b</span>
                  <span className="text-[#1e3a6e] dark:text-sky-300">{toBnDigits(b)}</span>
                </div>
                <input type="range" min={-10} max={10} value={b} onChange={(e) => setB(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-[#1e3a6e]" />
              </label>
              <label className="rounded-xl border border-slate-200 bg-white/80 p-2.5 text-xs sm:text-sm font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                <div className="flex items-center justify-between">
                  <span>c</span>
                  <span className="text-[#0a685e] dark:text-teal-300">{toBnDigits(c)}</span>
                </div>
                <input type="range" min={-5} max={25} value={c} onChange={(e) => setC(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-[#0a685e]" />
              </label>
            </div>

            <div className="rounded-xl border border-slate-300 bg-white p-3.5 sm:p-4 dark:border-slate-700 dark:bg-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <span>তুমি x এর মান ধরো (পাল্লা সমান করো!):</span>
                <span className="rounded-lg bg-amber-100 px-2.5 py-0.5 text-[#b83a14] dark:bg-amber-900/40 dark:text-amber-300">x = {toBnDigits(guessX)}</span>
              </div>
              <input
                type="range"
                min={-5}
                max={10}
                step={0.5}
                value={guessX}
                onChange={(e) => setGuessX(Number(e.target.value))}
                className="mt-3 h-2.5 w-full cursor-pointer accent-[#b83a14]"
              />
              <div className={`mt-2.5 rounded-lg p-2.5 text-xs sm:text-sm font-bold ${balanced ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300' : 'bg-amber-50 text-amber-800 dark:bg-amber-950/30 dark:text-amber-300'}`}>
                {balanced
                  ? `সাবাশ! দাঁড়িপাল্লা একদম সমান! x = ${toBnDigits(trueX)} হলো সমীকরণের মূল।`
                  : `বামপক্ষ = ${toBnDigits(lhsVal)}, ডানপক্ষ = ${toBnDigits(c)} (${diff > 0 ? 'বাম দিক ভারী!' : 'ডান দিক ভারী!'})`}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-teal-200/80 bg-gradient-to-b from-white to-teal-50/40 p-3.5 sm:p-5 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">
            <svg viewBox="0 0 380 230" className="w-full max-w-full h-auto" role="img" aria-label="সমীকরণ দাঁড়িপাল্লা">
              {/* Stand Base */}
              <polygon points="168,204 212,204 190,126" fill={balanced ? '#0a685e' : '#475569'} />
              <rect x="112" y="202" width="156" height="10" rx="5" fill={balanced ? '#064e3b' : '#1e293b'} />
              {/* Rotating Beam & Pans */}
              <g transform={`rotate(${-tilt}, 190, 126)`} style={{ transition: 'transform 0.35s ease' }}>
                <rect x="52" y="120" width="276" height="12" rx="6" fill={balanced ? '#0d9488' : '#b83a14'} />

                {/* Left Hanger + Pan + Weight Box */}
                <line x1="80" y1="126" x2="54" y2="162" stroke="#64748b" strokeWidth="2.5" />
                <line x1="80" y1="126" x2="106" y2="162" stroke="#64748b" strokeWidth="2.5" />
                <rect x="26" y="160" width="108" height="10" rx="5" fill="#1e3a6e" />
                <rect x="31" y="114" width="98" height="44" rx="10" fill="#eef2ff" stroke="#1e3a6e" strokeWidth="2.5" transform="translate(0, 1)" />
                <text x="80" y="132" textAnchor="middle" fill="#1e3a6e" fontWeight="700" fontSize="11">
                  বামপক্ষ
                </text>
                <text x="80" y="150" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="14">
                  {toBnDigits(lhsVal)}
                </text>

                {/* Right Hanger + Pan + Weight Box */}
                <line x1="300" y1="126" x2="274" y2="162" stroke="#64748b" strokeWidth="2.5" />
                <line x1="300" y1="126" x2="326" y2="162" stroke="#64748b" strokeWidth="2.5" />
                <rect x="246" y="160" width="108" height="10" rx="5" fill="#0a685e" />
                <rect x="251" y="114" width="98" height="44" rx="10" fill="#ecfdf5" stroke="#0a685e" strokeWidth="2.5" transform="translate(0, 1)" />
                <text x="300" y="132" textAnchor="middle" fill="#065f46" fontWeight="700" fontSize="11">
                  ডানপক্ষ
                </text>
                <text x="300" y="150" textAnchor="middle" fill="#0f172a" fontWeight="800" fontSize="14">
                  {toBnDigits(c)}
                </text>
              </g>
              {/* Pivot */}
              <circle cx="190" cy="126" r="8.5" fill="#f59e0b" stroke="#ffffff" strokeWidth="2.5" />
            </svg>
            <button
              onClick={() => setGuessX(Math.round(trueX * 2) / 2)}
              className="mt-3 min-h-[40px] w-full sm:w-auto rounded-xl border border-slate-300 bg-slate-100 px-4 py-2 text-xs sm:text-sm font-bold text-slate-900 transition hover:bg-slate-200 active:scale-[0.98] dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 cursor-pointer"
            >
              সঠিক উত্তর দেখাও (x = {toBnDigits(Number(trueX.toFixed(2)))})
            </button>
          </div>
        </div>
      )}

      {tab === 'graph' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5 items-center">
          <div className="space-y-4 rounded-2xl border-2 border-indigo-200/80 bg-gradient-to-br from-indigo-50/50 to-slate-50 p-3.5 sm:p-5 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">
            <div className="overflow-x-auto rounded-xl border border-slate-300 bg-white p-2.5 dark:border-slate-600 dark:bg-slate-800">
              <MathBlock latex={`y = ${m === 1 ? '' : m === -1 ? '-' : m}x ${k >= 0 ? '+' : '-'} ${Math.abs(k)}`} />
            </div>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <span>ঢাল (m)</span>
                <span className="rounded-lg bg-amber-100 px-2 py-0.5 text-[#b83a14] dark:bg-amber-900/40 dark:text-amber-300">{toBnDigits(m)}</span>
              </div>
              <input type="range" min={-3} max={3} step={0.5} value={m} onChange={(e) => setM(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-[#b83a14]" />
            </div>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <span>y-ছেদক (c)</span>
                <span className="rounded-lg bg-sky-100 px-2 py-0.5 text-[#1e3a6e] dark:bg-sky-900/40 dark:text-sky-300">{toBnDigits(k)}</span>
              </div>
              <input type="range" min={-4} max={4} step={1} value={k} onChange={(e) => setK(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-[#1e3a6e]" />
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-300 dark:border-slate-600">
              <table className="w-full min-w-[260px] text-center text-xs sm:text-sm border-collapse text-slate-900 dark:text-slate-100">
                <thead>
                  <tr className="bg-slate-200 dark:bg-slate-800">
                    <th className="p-2 border border-slate-300 dark:border-slate-600 font-bold">x</th>
                    {[-2, -1, 0, 1, 2].map((xv) => (
                      <th key={xv} className="p-2 border border-slate-300 dark:border-slate-600 font-bold">{toBnDigits(xv)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white dark:bg-slate-900">
                    <td className="p-2 font-bold border border-slate-300 dark:border-slate-600">y</td>
                    {[-2, -1, 0, 1, 2].map((xv) => (
                      <td key={xv} className="p-2 font-semibold border border-slate-300 dark:border-slate-600">{toBnDigits(m * xv + k)}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex justify-center rounded-2xl border-2 border-rose-200/70 bg-gradient-to-b from-white to-rose-50/30 p-3.5 sm:p-5 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">
            <svg viewBox="-125 -125 250 250" className="w-full max-w-[300px] h-auto" role="img" aria-label="কার্তেসীয় লেখচিত্র">
              {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => (
                <React.Fragment key={i}>
                  <line
                    x1={i * 20}
                    y1={-105}
                    x2={i * 20}
                    y2={105}
                    className={i === 0 ? 'svg-stroke-ink' : 'svg-grid-line'}
                    strokeWidth={i === 0 ? 2 : 0.9}
                  />
                  <line
                    x1={-105}
                    y1={i * 20}
                    x2={105}
                    y2={i * 20}
                    className={i === 0 ? 'svg-stroke-ink' : 'svg-grid-line'}
                    strokeWidth={i === 0 ? 2 : 0.9}
                  />
                </React.Fragment>
              ))}
              <line x1={-5 * 20} y1={-(m * -5 + k) * 20} x2={5 * 20} y2={-(m * 5 + k) * 20} stroke="#e11d48" strokeWidth="3" />
              {[-2, -1, 0, 1, 2].map((xv) => {
                const yv = m * xv + k;
                if (Math.abs(yv) > 5.2) return null;
                return <circle key={xv} cx={xv * 20} cy={-yv * 20} r="5" fill="#0d9488" stroke="#ffffff" strokeWidth="1.5" />;
              })}
              <text x="56" y="-68" fontSize="10" fontWeight="700" className="svg-ink">১ম (+,+)</text>
              <text x="-98" y="-68" fontSize="10" fontWeight="700" className="svg-ink">২য় (-,+)</text>
              <text x="-98" y="80" fontSize="10" fontWeight="700" className="svg-ink">৩য় (-,-)</text>
              <text x="56" y="80" fontSize="10" fontWeight="700" className="svg-ink">৪র্থ (+,-)</text>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};
