import React, { useMemo, useState } from 'react';
import { toBnDigits, toEnDigits } from '../../utils/bn';

const PRESETS = [
  {
    name: 'বাংলাদেশ ক্রিকেট (ওভার রান)',
    data: '6, 8, 12, 4, 9, 11, 7, 14, 5, 10, 15, 6, 8, 13, 9',
    width: 3,
  },
  {
    name: 'গণিত পরীক্ষার নম্বর (২০ জন)',
    data: '72, 85, 63, 78, 92, 68, 74, 80, 56, 88, 75, 90, 62, 79, 84, 71, 66, 95, 77, 82',
    width: 10,
  },
];

export const StatsLab: React.FC = () => {
  const [raw, setRaw] = useState(PRESETS[1].data);
  const [interval, setInterval] = useState(10);

  const numbers = useMemo(() => {
    return toEnDigits(raw)
      .split(/[\s,;।]+/)
      .map((s) => Number(s))
      .filter((n) => !Number.isNaN(n) && Number.isFinite(n));
  }, [raw]);

  const stats = useMemo(() => {
    if (numbers.length === 0) return null;
    const sorted = [...numbers].sort((a, b) => a - b);
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    const range = max - min + 1;
    const mean = sorted.reduce((acc, v) => acc + v, 0) / sorted.length;
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];

    const start = Math.floor(min / interval) * interval;
    const bins: Array<{ label: string; lo: number; hi: number; count: number }> = [];
    let cur = start;
    while (cur <= max && bins.length < 15) {
      const hi = cur + interval - 1;
      const count = sorted.filter((v) => v >= cur && v <= hi).length;
      bins.push({ label: `${toBnDigits(cur)}–${toBnDigits(hi)}`, lo: cur, hi, count });
      cur += interval;
    }
    const maxCount = Math.max(1, ...bins.map((b) => b.count));
    return { sorted, min, max, range, mean, median, bins, maxCount };
  }, [numbers, interval]);

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_220px] gap-3.5 sm:gap-4">
        <div className="rounded-2xl border-2 border-rose-200/70 bg-gradient-to-br from-rose-50/40 to-slate-50 p-3.5 sm:p-5 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
            উপাত্ত লিখো (কমা বা স্পেস দিয়ে, বাংলা বা ইংরেজি অঙ্ক):
          </label>
          <textarea
            rows={2}
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-3 text-sm font-mono dark:border-slate-600 dark:bg-slate-800"
          />
          <div className="mt-2.5 flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.name}
                onClick={() => {
                  setRaw(p.data);
                  setInterval(p.width);
                }}
                className="min-h-[40px] flex-1 sm:flex-none rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs sm:text-sm font-semibold text-rose-800 transition hover:bg-rose-100 active:scale-[0.98] dark:border-rose-800 dark:bg-rose-900/30 dark:text-rose-200 cursor-pointer"
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-center rounded-2xl border-2 border-rose-200/70 bg-rose-50/50 p-3.5 sm:p-5 dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
            <span>শ্রেণিব্যাপ্তি</span>
            <span className="rounded-lg bg-rose-100 px-2.5 py-0.5 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300">{toBnDigits(interval)}</span>
          </div>
          <input
            type="range"
            min={2}
            max={20}
            value={interval}
            onChange={(e) => setInterval(Number(e.target.value))}
            className="mt-3 h-2.5 w-full cursor-pointer accent-rose-600"
          />
        </div>
      </div>

      {stats && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3 text-center">
            {[
              { label: 'মোট উপাত্ত', val: toBnDigits(stats.sorted.length) },
              { label: 'সর্বনিম্ন / সর্বোচ্চ', val: `${toBnDigits(stats.min)} / ${toBnDigits(stats.max)}` },
              { label: 'পরিসর', val: toBnDigits(stats.range) },
              { label: 'গড়', val: toBnDigits(stats.mean.toFixed(1)) },
              { label: 'মধ্যক', val: toBnDigits(stats.median.toFixed(1)) },
            ].map((s, idx) => (
              <div
                key={s.label}
                className={`rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800 ${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{s.label}</div>
                <div className="text-base sm:text-lg font-extrabold text-rose-700 dark:text-rose-300">{s.val}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5">
            {/* Frequency Table */}
            <div className="overflow-x-auto rounded-2xl border-2 border-rose-200/70 bg-white dark:border-slate-700 dark:bg-slate-900">
              <table className="w-full min-w-[260px] text-xs sm:text-sm text-center">
                <thead className="bg-rose-50 dark:bg-rose-900/30">
                  <tr>
                    <th className="p-2.5 font-bold">শ্রেণিব্যাপ্তি</th>
                    <th className="p-2.5 font-bold">ট্যালি চিহ্ন</th>
                    <th className="p-2.5 font-bold">গণসংখ্যা</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.bins.map((b) => (
                    <tr key={b.label} className="border-t border-slate-100 dark:border-slate-800">
                      <td className="p-2 font-semibold">{b.label}</td>
                      <td className="p-2 font-mono text-rose-600 dark:text-rose-300">
                        {Array.from({ length: Math.floor(b.count / 5) }).map((_, i) => (
                          <span key={i} className="mr-1.5 line-through font-bold">||||</span>
                        ))}
                        {'|'.repeat(b.count % 5)}
                      </td>
                      <td className="p-2 font-bold">{toBnDigits(b.count)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Interactive SVG Bar Chart */}
            <div className="rounded-2xl border-2 border-rose-200/70 bg-gradient-to-b from-white to-rose-50/30 p-3.5 sm:p-5 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">
              <div className="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300 mb-3">স্তম্ভলেখ (Bar Chart / Histogram)</div>
              <div className="overflow-x-auto pb-1">
                <div className={stats.bins.length > 7 ? 'min-w-[380px]' : 'min-w-0'}>
                  <div className="flex items-end justify-around gap-1.5 sm:gap-2 h-48 border-b-2 border-l-2 border-slate-400 px-2 pb-1">
                    {stats.bins.map((b) => (
                      <div key={b.label} className="flex flex-1 flex-col items-center justify-end h-full group">
                        <span className="text-[11px] font-bold text-rose-600 dark:text-rose-300 mb-1">
                          {toBnDigits(b.count)}
                        </span>
                        <div
                          className="w-full max-w-[44px] rounded-t-lg bg-gradient-to-t from-rose-600 to-pink-400 transition-all group-hover:from-rose-700 group-hover:to-amber-400"
                          style={{ height: `${Math.max(4, (b.count / stats.maxCount) * 82)}%` }}
                          title={`${b.label}: ${toBnDigits(b.count)}`}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-around gap-1.5 sm:gap-2 px-2 mt-1.5">
                    {stats.bins.map((b) => (
                      <div key={b.label} className="flex-1 text-center text-[10px] font-semibold text-slate-600 dark:text-slate-300 truncate">
                        {b.label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
