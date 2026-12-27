import React, { useState } from 'react';
import { MathBlock } from '../MathText';
import { toBnDigits } from '../../utils/bn';

export const FormulaVisualLab: React.FC = () => {
  const [mode, setMode] = useState<'plus' | 'minus' | 'diff'>('plus');
  const [a, setA] = useState(7);
  const [b, setB] = useState(3);

  const safeB = Math.min(b, a - 1);
  const total = a + b;
  const scalePlus = 220 / total;
  const scaleA = 220 / a;

  const lhs =
    mode === 'plus'
      ? (a + b) ** 2
      : mode === 'minus'
      ? (a - safeB) ** 2
      : a ** 2 - safeB ** 2;

  const rhs =
    mode === 'plus'
      ? a ** 2 + 2 * a * b + b ** 2
      : mode === 'minus'
      ? a ** 2 - 2 * a * safeB + safeB ** 2
      : (a + safeB) * (a - safeB);

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'plus', label: '$(a+b)^2$' },
          { id: 'minus', label: '$(a-b)^2$' },
          { id: 'diff', label: '$a^2 - b^2$' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setMode(t.id as typeof mode)}
            className={`min-h-[40px] rounded-xl px-4 py-2 text-sm font-semibold transition cursor-pointer ${
              mode === t.id
                ? 'bg-violet-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {t.label.replace(/\$/g, '')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:gap-5 lg:grid-cols-2 items-center">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-5 dark:border-slate-700 dark:bg-slate-900/60">
          <div>
            <div className="flex justify-between text-xs sm:text-sm font-semibold">
              <span>a এর মান</span>
              <span className="text-violet-700 dark:text-violet-300">{toBnDigits(a)}</span>
            </div>
            <input type="range" min={3} max={12} value={a} onChange={(e) => setA(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-violet-600" />
          </div>
          <div>
            <div className="flex justify-between text-xs sm:text-sm font-semibold">
              <span>b এর মান</span>
              <span className="text-amber-700 dark:text-amber-300">{toBnDigits(mode === 'plus' ? b : safeB)}</span>
            </div>
            <input
              type="range"
              min={1}
              max={mode === 'plus' ? 10 : a - 1}
              value={mode === 'plus' ? b : safeB}
              onChange={(e) => setB(Number(e.target.value))}
              className="mt-2 h-2.5 w-full cursor-pointer accent-amber-500"
            />
          </div>

          <div className="overflow-x-auto rounded-xl bg-white p-3.5 sm:p-4 border border-violet-200 dark:bg-slate-800 dark:border-violet-800">
            {mode === 'plus' && <MathBlock latex={`(a + b)^2 = a^2 + 2ab + b^2`} />}
            {mode === 'minus' && <MathBlock latex={`(a - b)^2 = a^2 - 2ab + b^2`} />}
            {mode === 'diff' && <MathBlock latex={`a^2 - b^2 = (a + b)(a - b)`} />}

            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3 text-center text-sm">
              <div className="rounded-lg bg-violet-50 p-2.5 dark:bg-violet-900/30">
                <div className="text-xs text-slate-500 dark:text-slate-400">বামপক্ষ (LHS)</div>
                <div className="text-xl font-extrabold text-violet-700 dark:text-violet-300">{toBnDigits(lhs)}</div>
              </div>
              <div className="rounded-lg bg-emerald-50 p-2.5 dark:bg-emerald-900/30">
                <div className="text-xs text-slate-500 dark:text-slate-400">ডানপক্ষ (RHS)</div>
                <div className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300">{toBnDigits(rhs)}</div>
              </div>
            </div>
          </div>

          <p className="rounded-xl bg-white/80 p-3 text-xs sm:text-sm leading-relaxed text-slate-600 break-words dark:bg-slate-800/60 dark:text-slate-300">
            {mode === 'plus' && `(${toBnDigits(a)}+${toBnDigits(b)})² = ${toBnDigits(a * a)} + ২(${toBnDigits(a * b)}) + ${toBnDigits(b * b)} = ${toBnDigits(rhs)}`}
            {mode === 'minus' && `(${toBnDigits(a)}−${toBnDigits(safeB)})² = ${toBnDigits(a * a)} − ২(${toBnDigits(a * safeB)}) + ${toBnDigits(safeB * safeB)} = ${toBnDigits(rhs)}`}
            {mode === 'diff' && `${toBnDigits(a)}² − ${toBnDigits(safeB)}² = (${toBnDigits(a)}+${toBnDigits(safeB)})(${toBnDigits(a)}−${toBnDigits(safeB)}) = ${toBnDigits(a + safeB)} × ${toBnDigits(a - safeB)} = ${toBnDigits(rhs)}`}
          </p>
        </div>

        <div className="flex justify-center rounded-2xl border border-violet-200/80 bg-gradient-to-br from-violet-50/40 to-white p-3.5 sm:p-5 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">
          {mode === 'plus' && (
            <svg viewBox="0 0 280 280" className="w-full max-w-[280px] h-auto">
              {(() => {
                const pa = a * scalePlus;
                const pb = b * scalePlus;
                return (
                  <g transform="translate(30,30)">
                    <rect x={0} y={0} width={pa} height={pa} fill="#8B5CF6" fillOpacity="0.85" stroke="white" strokeWidth="2" />
                    <text x={pa / 2} y={pa / 2 + 5} textAnchor="middle" fill="white" fontWeight="bold" fontSize="14">a² = {toBnDigits(a * a)}</text>

                    <rect x={pa} y={0} width={pb} height={pa} fill="#0EA5E9" fillOpacity="0.85" stroke="white" strokeWidth="2" />
                    <text x={pa + pb / 2} y={pa / 2 + 5} textAnchor="middle" fill="white" fontWeight="bold" fontSize="12">ab={toBnDigits(a * b)}</text>

                    <rect x={0} y={pa} width={pa} height={pb} fill="#10B981" fillOpacity="0.85" stroke="white" strokeWidth="2" />
                    <text x={pa / 2} y={pa + pb / 2 + 5} textAnchor="middle" fill="white" fontWeight="bold" fontSize="12">ab={toBnDigits(a * b)}</text>

                    <rect x={pa} y={pa} width={pb} height={pb} fill="#F59E0B" fillOpacity="0.9" stroke="white" strokeWidth="2" />
                    <text x={pa + pb / 2} y={pa + pb / 2 + 4} textAnchor="middle" fill="white" fontWeight="bold" fontSize="11">b²={toBnDigits(b * b)}</text>

                    <text x={pa / 2} y={-8} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="12">a={toBnDigits(a)}</text>
                    <text x={pa + pb / 2} y={-8} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="12">b={toBnDigits(b)}</text>
                  </g>
                );
              })()}
            </svg>
          )}
          {mode === 'minus' && (
            <svg viewBox="0 0 280 280" className="w-full max-w-[280px] h-auto">
              {(() => {
                const pDiff = (a - safeB) * scaleA;
                const pb = safeB * scaleA;
                return (
                  <g transform="translate(30,30)">
                    <rect x={0} y={0} width={pDiff} height={pDiff} fill="#8B5CF6" fillOpacity="0.9" stroke="white" strokeWidth="2" />
                    <text x={pDiff / 2} y={pDiff / 2 + 5} textAnchor="middle" fill="white" fontWeight="bold" fontSize="13">(a-b)²={toBnDigits((a - safeB) ** 2)}</text>
                    <rect x={pDiff} y={0} width={pb} height={pDiff} fill="#64748b" stroke="white" strokeWidth="2" />
                    <text x={pDiff + pb / 2} y={pDiff / 2 + 5} textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="11">b(a-b)</text>
                    <rect x={0} y={pDiff} width={pDiff} height={pb} fill="#64748b" stroke="white" strokeWidth="2" />
                    <text x={pDiff / 2} y={pDiff + pb / 2 + 5} textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="11">b(a-b)</text>
                    <rect x={pDiff} y={pDiff} width={pb} height={pb} fill="#F59E0B" fillOpacity="0.85" stroke="white" strokeWidth="2" />
                    <text x={pDiff + pb / 2} y={pDiff + pb / 2 + 5} textAnchor="middle" fill="white" fontSize="11">b²</text>
                  </g>
                );
              })()}
            </svg>
          )}
          {mode === 'diff' && (
            <svg viewBox="0 0 280 280" className="w-full max-w-[280px] h-auto">
              {(() => {
                const pDiff = (a - safeB) * scaleA;
                const pb = safeB * scaleA;
                return (
                  <g transform="translate(30,30)">
                    <rect x={0} y={0} width={pDiff} height={a * scaleA} fill="#8B5CF6" fillOpacity="0.85" stroke="white" strokeWidth="2" />
                    <text x={pDiff / 2} y={(a * scaleA) / 2} textAnchor="middle" fill="white" fontWeight="bold" fontSize="12">a(a-b)</text>
                    <rect x={pDiff} y={0} width={pb} height={pDiff} fill="#10B981" fillOpacity="0.85" stroke="white" strokeWidth="2" />
                    <text x={pDiff + pb / 2} y={pDiff / 2 + 4} textAnchor="middle" fill="white" fontWeight="bold" fontSize="11">b(a-b)</text>
                    <rect x={pDiff} y={pDiff} width={pb} height={pb} fill="none" stroke="#F43F5E" strokeDasharray="5 4" strokeWidth="2.5" />
                    <text x={pDiff + pb / 2} y={pDiff + pb / 2 + 4} textAnchor="middle" fill="#F43F5E" fontWeight="bold" fontSize="11">-b²</text>
                    <text x={110} y={240} textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="12">
                      রঙিন অংশ = a² − b² = {toBnDigits(lhs)}
                    </text>
                  </g>
                );
              })()}
            </svg>
          )}
        </div>
      </div>
    </div>
  );
};
