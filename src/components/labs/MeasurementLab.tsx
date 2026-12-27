import React, { useState } from 'react';
import { toBnDigits } from '../../utils/bn';

const UNITS = {
  length: [
    { label: 'কিলোমিটার (km)', factor: 1000 },
    { label: 'মিটার (m)', factor: 1 },
    { label: 'ডেসিমিটার (dm)', factor: 0.1 },
    { label: 'সেন্টিমিটার (cm)', factor: 0.01 },
    { label: 'মিলিমিটার (mm)', factor: 0.001 },
    { label: 'ফুট (ft)', factor: 0.3048 },
  ],
  weight: [
    { label: 'মেট্রিক টন (t)', factor: 1000 },
    { label: 'কুইন্টাল (q)', factor: 100 },
    { label: 'কিলোগ্রাম (kg)', factor: 1 },
    { label: 'গ্রাম (g)', factor: 0.001 },
  ],
  area: [
    { label: 'বর্গমিটার (m²)', factor: 1 },
    { label: 'বর্গফুট (ft²)', factor: 0.092903 },
    { label: 'শতক / ডেসিমেল', factor: 40.4686 },
    { label: 'কাঠা (ঢাকা)', factor: 66.89 },
    { label: 'একর (acre)', factor: 4046.86 },
  ],
};

export const MeasurementLab: React.FC = () => {
  const [tab, setTab] = useState<'area' | 'convert' | 'tank'>('area');

  // Area & path state
  const [length, setLength] = useState(40);
  const [width, setWidth] = useState(30);
  const [pathWidth, setPathWidth] = useState(2);
  const [rate, setRate] = useState(25);

  const outerArea = length * width;
  const innerL = Math.max(0, length - 2 * pathWidth);
  const innerW = Math.max(0, width - 2 * pathWidth);
  const innerArea = innerL * innerW;
  const pathArea = outerArea - innerArea;

  // Converter state
  const [cat, setCat] = useState<'length' | 'weight' | 'area'>('length');
  const [convVal, setConvVal] = useState(5);
  const [fromIdx, setFromIdx] = useState(0);
  const [toIdx, setToIdx] = useState(1);

  const list = UNITS[cat];
  const baseVal = convVal * (list[fromIdx]?.factor ?? 1);
  const convertedVal = baseVal / (list[toIdx]?.factor ?? 1);

  // Tank state
  const [tL, setTL] = useState(2);
  const [tW, setTW] = useState(1.5);
  const [tH, setTH] = useState(1);
  const volumeM3 = tL * tW * tH;
  const liters = volumeM3 * 1000;

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'area', label: 'বাগান ও পাড়ের ক্ষেত্রফল ল্যাব' },
          { id: 'convert', label: 'একক রূপান্তরক (মেট্রিক + দেশীয়)' },
          { id: 'tank', label: 'পানির ট্যাঙ্কি আয়তন ক্যালকুলেটর' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as typeof tab)}
            className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs sm:px-4 sm:text-sm font-semibold transition cursor-pointer ${
              tab === t.id
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'area' && (
        <div className="grid grid-cols-1 gap-3.5 sm:gap-5 lg:grid-cols-2 items-center">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-5 dark:border-slate-700 dark:bg-slate-900/60">
            <div>
              <div className="flex flex-wrap justify-between gap-1 text-xs sm:text-sm font-semibold">
                <span>দৈর্ঘ্য</span>
                <span>{toBnDigits(length)} মিটার</span>
              </div>
              <input type="range" min={10} max={80} value={length} onChange={(e) => setLength(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-emerald-600" />
            </div>
            <div>
              <div className="flex flex-wrap justify-between gap-1 text-xs sm:text-sm font-semibold">
                <span>প্রস্থ</span>
                <span>{toBnDigits(width)} মিটার</span>
              </div>
              <input type="range" min={10} max={60} value={width} onChange={(e) => setWidth(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-teal-600" />
            </div>
            <div>
              <div className="flex flex-wrap justify-between gap-1 text-xs sm:text-sm font-semibold">
                <span>ভেতরে রাস্তার/পাড়ের চওড়া</span>
                <span>{toBnDigits(pathWidth)} মিটার</span>
              </div>
              <input type="range" min={0} max={Math.floor(Math.min(length, width) / 4)} value={pathWidth} onChange={(e) => setPathWidth(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-amber-500" />
            </div>
            <div>
              <div className="flex flex-wrap justify-between gap-1 text-xs sm:text-sm font-semibold">
                <span>ঘাস লাগানোর খরচ (প্রতি বর্গমিটার)</span>
                <span>{toBnDigits(rate)} টাকা</span>
              </div>
              <input type="range" min={5} max={150} step={5} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-indigo-600" />
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 text-xs sm:text-sm pt-2">
              <div className="rounded-xl bg-white p-3 sm:p-3.5 border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
                <span className="text-slate-500 block">মোট ক্ষেত্রফল</span>
                <strong className="text-sm sm:text-base text-slate-900 dark:text-white">{toBnDigits(outerArea)} ব.মি.</strong>
              </div>
              <div className="rounded-xl bg-amber-50 p-3 sm:p-3.5 border border-amber-200 dark:bg-amber-900/20 dark:border-amber-800">
                <span className="text-amber-700 dark:text-amber-300 block">রাস্তার ক্ষেত্রফল</span>
                <strong className="text-sm sm:text-base text-amber-900 dark:text-amber-200">{toBnDigits(pathArea)} ব.মি.</strong>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3 sm:p-3.5 border border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-800">
                <span className="text-emerald-700 dark:text-emerald-300 block">ভেতরের ক্ষেত্রফল</span>
                <strong className="text-sm sm:text-base text-emerald-900 dark:text-emerald-200">{toBnDigits(innerArea)} ব.মি.</strong>
              </div>
              <div className="rounded-xl bg-indigo-50 p-3 sm:p-3.5 border border-indigo-200 dark:bg-indigo-900/20 dark:border-indigo-800">
                <span className="text-indigo-700 dark:text-indigo-300 block">মোট খরচ</span>
                <strong className="text-sm sm:text-base text-indigo-900 dark:text-indigo-200">{toBnDigits(innerArea * rate)} ৳</strong>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/40 to-white p-3.5 sm:p-5 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">
            <svg viewBox="0 0 360 270" className="w-full max-w-full sm:max-w-sm h-auto">
              {(() => {
                const maxW = 280;
                const maxH = 190;
                const scale = Math.min(maxW / length, maxH / width);
                const rw = length * scale;
                const rh = width * scale;
                const x = (360 - rw) / 2;
                const y = (240 - rh) / 2 + 10;
                const pPx = pathWidth * scale;
                return (
                  <g>
                    <rect x={x} y={y} width={rw} height={rh} rx={4} fill="#FDE68A" stroke="#D97706" strokeWidth={2.5} />
                    <rect x={x + pPx} y={y + pPx} width={Math.max(0, rw - 2 * pPx)} height={Math.max(0, rh - 2 * pPx)} fill="#10B981" stroke="#047857" strokeWidth={1.5} />
                    <text x={180} y={y - 8} textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-xs font-bold">
                      দৈর্ঘ্য = {toBnDigits(length)} মি.
                    </text>
                    <text x={x - 10} y={y + rh / 2} textAnchor="end" className="fill-slate-700 dark:fill-slate-200 text-xs font-bold">
                      {toBnDigits(width)} মি.
                    </text>
                    <text x={180} y={y + rh / 2 + 4} textAnchor="middle" className="fill-white text-xs font-bold">
                      {toBnDigits(innerL)}×{toBnDigits(innerW)} = {toBnDigits(innerArea)} ব.মি.
                    </text>
                    <text x={180} y={y + rh + 22} textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-semibold">
                      পরিসীমা = {toBnDigits(2 * (length + width))} মিটার
                    </text>
                  </g>
                );
              })()}
            </svg>
          </div>
        </div>
      )}

      {tab === 'convert' && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-5 dark:border-slate-700 dark:bg-slate-900/60">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'length', label: 'দৈর্ঘ্য' },
              { id: 'weight', label: 'ওজন' },
              { id: 'area', label: 'জমির ক্ষেত্রফল' },
            ].map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  setCat(c.id as typeof cat);
                  setFromIdx(0);
                  setToIdx(1);
                }}
                className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold cursor-pointer transition ${
                  cat === c.id ? 'bg-slate-900 text-white dark:bg-teal-600' : 'bg-white text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 items-end">
            <div>
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">মান লিখো</label>
              <input
                type="number"
                value={convVal}
                onChange={(e) => setConvVal(Number(e.target.value))}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-bold dark:border-slate-600 dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">কোন একক থেকে</label>
              <select
                value={fromIdx}
                onChange={(e) => setFromIdx(Number(e.target.value))}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-semibold dark:border-slate-600 dark:bg-slate-800"
              >
                {list.map((u, idx) => (
                  <option key={u.label} value={idx}>{u.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">কোন এককে</label>
              <select
                value={toIdx}
                onChange={(e) => setToIdx(Number(e.target.value))}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-semibold dark:border-slate-600 dark:bg-slate-800"
              >
                {list.map((u, idx) => (
                  <option key={u.label} value={idx}>{u.label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="rounded-xl bg-white p-3.5 sm:p-4 border border-emerald-200 dark:bg-slate-800 dark:border-emerald-800 text-center">
            <div className="text-sm text-slate-500">{toBnDigits(convVal)} {list[fromIdx]?.label} =</div>
            <div className="mt-1 text-2xl sm:text-3xl font-extrabold text-emerald-700 dark:text-emerald-300 break-words">
              {toBnDigits(Number(convertedVal.toFixed(4)))} {list[toIdx]?.label}
            </div>
          </div>
        </div>
      )}

      {tab === 'tank' && (
        <div className="grid grid-cols-1 gap-3.5 sm:gap-5 lg:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-5 dark:border-slate-700 dark:bg-slate-900/60">
            <div>
              <div className="flex flex-wrap justify-between gap-1 text-xs sm:text-sm font-semibold"><span>দৈর্ঘ্য</span><span>{toBnDigits(tL)} মিটার</span></div>
              <input type="range" min={0.5} max={5} step={0.1} value={tL} onChange={(e) => setTL(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-sky-600" />
            </div>
            <div>
              <div className="flex flex-wrap justify-between gap-1 text-xs sm:text-sm font-semibold"><span>প্রস্থ</span><span>{toBnDigits(tW)} মিটার</span></div>
              <input type="range" min={0.5} max={4} step={0.1} value={tW} onChange={(e) => setTW(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-teal-600" />
            </div>
            <div>
              <div className="flex flex-wrap justify-between gap-1 text-xs sm:text-sm font-semibold"><span>গভীরতা / উচ্চতা</span><span>{toBnDigits(tH)} মিটার</span></div>
              <input type="range" min={0.5} max={3} step={0.1} value={tH} onChange={(e) => setTH(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-indigo-600" />
            </div>
          </div>
          <div className="flex flex-col justify-center rounded-2xl border border-sky-200 bg-sky-50 p-4 sm:p-6 dark:border-sky-800 dark:bg-sky-900/20 text-center">
            <div className="text-sm font-semibold text-sky-700 dark:text-sky-300">১ ঘনমিটার = ১,০০০ লিটার পানি</div>
            <div className="mt-3 text-3xl sm:text-4xl font-extrabold text-sky-900 dark:text-white">
              {toBnDigits(Math.round(liters))} লিটার
            </div>
            <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              আয়তন: {toBnDigits(volumeM3.toFixed(2))} ঘনমিটার ({toBnDigits(tL)} × {toBnDigits(tW)} × {toBnDigits(tH)})
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
