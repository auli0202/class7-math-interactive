import React, { useState } from 'react';
import { toBnDigits } from '../../utils/bn';

export const ParallelLinesLab: React.FC = () => {
  const [angle, setAngle] = useState(60);
  const [highlight, setHighlight] = useState<'corresponding' | 'alternate' | 'interior'>('corresponding');

  const supp = 180 - angle;
  const rad = (angle * Math.PI) / 180;
  const dx = Math.cos(rad) * 115;
  const dy = Math.sin(rad) * 115;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5 items-center">
      <div className="space-y-4 rounded-2xl border-2 border-orange-200/80 bg-gradient-to-br from-orange-50/60 to-slate-50 p-3.5 sm:p-5 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <span>ছেদকের কোণ পরিবর্তন করো (θ)</span>
            <span className="rounded-lg bg-orange-100 px-2.5 py-0.5 text-[#b83a14] dark:bg-orange-900/40 dark:text-amber-300">{toBnDigits(angle)}°</span>
          </div>
          <input
            type="range"
            min={30}
            max={150}
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="mt-2.5 h-2.5 w-full cursor-pointer accent-[#b83a14]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'corresponding', label: 'অনুরূপ কোণ (সমান)' },
            { id: 'alternate', label: 'একান্তর কোণ (সমান)' },
            { id: 'interior', label: 'অন্তঃস্থ কোণ (যোগফল ১৮০°)' },
          ].map((h) => (
            <button
              key={h.id}
              onClick={() => setHighlight(h.id as typeof highlight)}
              className={`min-h-[40px] flex-1 sm:flex-none rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition active:scale-[0.98] cursor-pointer ${
                highlight === h.id
                  ? 'bg-[#b83a14] text-white shadow-sm'
                  : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
              }`}
            >
              {h.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border-2 border-slate-300 bg-white p-3.5 sm:p-4 dark:border-slate-600 dark:bg-slate-800 space-y-1.5 text-sm text-slate-900 dark:text-slate-100">
          {highlight === 'corresponding' && (
            <>
              <div className="font-extrabold text-[#b83a14] dark:text-orange-300">অনুরূপ কোণসমূহ পরস্পর সমান!</div>
              <p>কোণ ১ = কোণ ৫ = <strong>{toBnDigits(angle)}°</strong> (উপরের ও নিচের রেখার একই পাশে অবস্থিত)</p>
            </>
          )}
          {highlight === 'alternate' && (
            <>
              <div className="font-extrabold text-[#1e3a6e] dark:text-sky-300">একান্তর কোণসমূহ পরস্পর সমান!</div>
              <p>কোণ ৩ = কোণ ৫ = <strong>{toBnDigits(angle)}°</strong> (ছেদকের বিপরীত পাশে অন্তঃস্থ কোণ)</p>
            </>
          )}
          {highlight === 'interior' && (
            <>
              <div className="font-extrabold text-[#0a685e] dark:text-teal-300">ছেদকের একই পাশের অন্তঃস্থ কোণের সমষ্টি ১৮০°!</div>
              <p>কোণ ৪ ({toBnDigits(supp)}°) + কোণ ৫ ({toBnDigits(angle)}°) = <strong>{toBnDigits(supp + angle)}°</strong></p>
            </>
          )}
        </div>
      </div>

      <div className="flex justify-center rounded-2xl border-2 border-indigo-200/70 bg-gradient-to-b from-white to-indigo-50/30 p-3.5 sm:p-5 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">
        <svg viewBox="0 0 360 240" className="w-full max-w-full h-auto" role="img" aria-label="সমান্তরাল রেখা ও ছেদক">
          {/* Parallel lines AB and CD */}
          <line x1="28" y1="80" x2="332" y2="80" className="svg-stroke-ink" strokeWidth="3" />
          <line x1="28" y1="160" x2="332" y2="160" className="svg-stroke-ink" strokeWidth="3" />
          <text x="14" y="84" fontSize="13" fontWeight="bold" className="svg-ink">A</text>
          <text x="338" y="84" fontSize="13" fontWeight="bold" className="svg-ink">B</text>
          <text x="14" y="164" fontSize="13" fontWeight="bold" className="svg-ink">C</text>
          <text x="338" y="164" fontSize="13" fontWeight="bold" className="svg-ink">D</text>

          {/* Transversal centered at (180, 120) */}
          <line x1={180 - dx} y1={120 + dy} x2={180 + dx} y2={120 - dy} stroke="#ea580c" strokeWidth="3.2" />

          {(() => {
            const cot = Math.cos(rad) / Math.sin(rad);
            const ix1 = 180 + 40 * cot;
            const ix2 = 180 - 40 * cot;
            const r = 24;
            const xArc = r * Math.cos(rad);
            const yArc = r * Math.sin(rad);
            return (
              <g>
                {highlight === 'corresponding' && (
                  <>
                    <path d={`M ${ix1 + r} 80 A ${r} ${r} 0 0 0 ${ix1 + xArc} ${80 - yArc} L ${ix1} 80 Z`} fill="#f97316" fillOpacity="0.45" stroke="#ea580c" strokeWidth="1.8" />
                    <path d={`M ${ix2 + r} 160 A ${r} ${r} 0 0 0 ${ix2 + xArc} ${160 - yArc} L ${ix2} 160 Z`} fill="#f97316" fillOpacity="0.45" stroke="#ea580c" strokeWidth="1.8" />
                  </>
                )}
                {highlight === 'alternate' && (
                  <>
                    <path d={`M ${ix1 - r} 80 A ${r} ${r} 0 0 0 ${ix1 - xArc} ${80 + yArc} L ${ix1} 80 Z`} fill="#6366f1" fillOpacity="0.45" stroke="#4f46e5" strokeWidth="1.8" />
                    <path d={`M ${ix2 + r} 160 A ${r} ${r} 0 0 0 ${ix2 + xArc} ${160 - yArc} L ${ix2} 160 Z`} fill="#6366f1" fillOpacity="0.45" stroke="#4f46e5" strokeWidth="1.8" />
                  </>
                )}
                {highlight === 'interior' && (
                  <>
                    <path d={`M ${ix1 - xArc} ${80 + yArc} A ${r} ${r} 0 0 0 ${ix1 + r} 80 L ${ix1} 80 Z`} fill="#10b981" fillOpacity="0.45" stroke="#059669" strokeWidth="1.8" />
                    <path d={`M ${ix2 + r} 160 A ${r} ${r} 0 0 0 ${ix2 + xArc} ${160 - yArc} L ${ix2} 160 Z`} fill="#f59e0b" fillOpacity="0.45" stroke="#d97706" strokeWidth="1.8" />
                  </>
                )}
                <circle cx={ix1} cy={80} r="4.5" fill="#ea580c" stroke="#fff" strokeWidth="1.5" />
                <circle cx={ix2} cy={160} r="4.5" fill="#ea580c" stroke="#fff" strokeWidth="1.5" />
                <text x={ix1 + 26} y={64} fontSize="11.5" fontWeight="bold" className="svg-ink">১ ({toBnDigits(angle)}°)</text>
                <text x={ix1 - 54} y={100} fontSize="11.5" fontWeight="bold" className="svg-ink">৩ ({toBnDigits(angle)}°)</text>
                <text x={ix1 + 18} y={100} fontSize="11.5" fontWeight="bold" className="svg-ink">৪ ({toBnDigits(supp)}°)</text>
                <text x={ix2 + 26} y={148} fontSize="11.5" fontWeight="bold" className="svg-ink">৫ ({toBnDigits(angle)}°)</text>
              </g>
            );
          })()}
        </svg>
      </div>
    </div>
  );
};
