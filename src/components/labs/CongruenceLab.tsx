import React, { useState } from 'react';
import { toBnDigits } from '../../utils/bn';

export const CongruenceLab: React.FC = () => {
  const [scale, setScale] = useState(1);
  const [rotate, setRotate] = useState(0);
  const [shiftX, setShiftX] = useState(150);

  const isCongruent = Math.abs(scale - 1) < 0.02;
  const isOverlapped = isCongruent && Math.abs(shiftX) < 10 && Math.abs(rotate) < 6;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5 items-center">
      <div className="space-y-4 rounded-2xl border-2 border-teal-200/80 bg-gradient-to-br from-teal-50/50 to-slate-50 p-3.5 sm:p-5 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <span>দ্বিতীয় ত্রিভুজের স্কেল (আকার)</span>
            <span className="rounded-lg bg-teal-100 px-2 py-0.5 text-[#0a685e] dark:bg-teal-900/40 dark:text-teal-300">{toBnDigits(scale.toFixed(2))}×</span>
          </div>
          <input type="range" min={0.5} max={1.6} step={0.05} value={scale} onChange={(e) => setScale(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-[#0a685e]" />
        </div>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <span>ঘূর্ণন (Rotation)</span>
            <span className="rounded-lg bg-sky-100 px-2 py-0.5 text-[#1e3a6e] dark:bg-sky-900/40 dark:text-sky-300">{toBnDigits(rotate)}°</span>
          </div>
          <input type="range" min={-180} max={180} step={5} value={rotate} onChange={(e) => setRotate(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-[#1e3a6e]" />
        </div>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <span>ডানে-বামে সরাও</span>
            <span className="rounded-lg bg-orange-100 px-2 py-0.5 text-[#b83a14] dark:bg-orange-900/40 dark:text-amber-300">{toBnDigits(shiftX)} px</span>
          </div>
          <input type="range" min={-40} max={180} step={5} value={shiftX} onChange={(e) => setShiftX(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-[#b83a14]" />
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => { setScale(1); setRotate(0); setShiftX(0); }} className="min-h-[40px] flex-1 sm:flex-none rounded-xl bg-[#0a685e] px-3.5 py-2 text-xs sm:text-sm font-bold text-white shadow-sm transition active:scale-[0.98] cursor-pointer">
            সর্বসম ও মিলিয়ে দেখাও (1×)
          </button>
          <button onClick={() => { setScale(1.4); setRotate(0); setShiftX(130); }} className="min-h-[40px] flex-1 sm:flex-none rounded-xl bg-[#1e3a6e] px-3.5 py-2 text-xs sm:text-sm font-bold text-white shadow-sm transition active:scale-[0.98] cursor-pointer">
            সদৃশ (1.4×)
          </button>
        </div>

        <div className={`rounded-xl p-3.5 sm:p-4 border-2 text-sm text-slate-900 dark:text-slate-100 ${isCongruent ? 'border-emerald-600 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/40' : 'border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-950/40'}`}>
          <div className="font-extrabold">
            {isOverlapped
              ? 'একদম মিলে গেছে! △ABC ≅ △DEF (সর্বসম)'
              : isCongruent
              ? 'সর্বসম (≅): আকার ও আকৃতি দুটোই সমান!'
              : 'সদৃশ (~): আকৃতি এক ও কোণ সমান, তবে বাহুর অনুপাত ' + toBnDigits(scale.toFixed(2)) + ' : ১'}
          </div>
          <p className="mt-1 text-xs font-medium text-slate-700 dark:text-slate-200">
            সর্বসমতার ৪টি শর্ত: SSS, SAS, ASA, এবং RHS। সব সর্বসম ত্রিভুজই সদৃশ, কিন্তু সব সদৃশ ত্রিভুজ সর্বসম নয়!
          </p>
        </div>
      </div>

      <div className="flex justify-center rounded-2xl border-2 border-orange-200/70 bg-gradient-to-b from-white to-orange-50/30 p-3.5 sm:p-5 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">
        <svg viewBox="0 0 360 220" className="w-full max-w-full h-auto" role="img" aria-label="সর্বসমতা ও সদৃশতা তুলনা">
          <polygon points="100,55 45,165 155,165" fill="#0d9488" fillOpacity="0.28" stroke="#0d9488" strokeWidth="3" />
          <text x="100" y="45" textAnchor="middle" fontSize="12" fontWeight="bold" className="svg-ink">A</text>
          <text x="32" y="170" fontSize="12" fontWeight="bold" className="svg-ink">B</text>
          <text x="160" y="170" fontSize="12" fontWeight="bold" className="svg-ink">C</text>

          <g transform={`translate(${100 + shiftX}, 125) rotate(${rotate}) scale(${scale})`} style={{ transition: 'transform 0.2s ease' }}>
            <polygon points="0,-70 -55,40 55,40" fill="#f97316" fillOpacity="0.28" stroke="#ea580c" strokeWidth="2.8" strokeDasharray={isCongruent ? '' : '6 3'} />
            <text x="0" y="-76" textAnchor="middle" fontSize="12" fontWeight="bold" className="svg-ink">D</text>
            <text x="-66" y="45" fontSize="12" fontWeight="bold" className="svg-ink">E</text>
            <text x="58" y="45" fontSize="12" fontWeight="bold" className="svg-ink">F</text>
          </g>
        </svg>
      </div>
    </div>
  );
};
