import React, { useState } from 'react';
import { toBnDigits } from '../../utils/bn';

export const ProfitRatioLab: React.FC = () => {
  const [tab, setTab] = useState<'profit' | 'ratio' | 'boat'>('profit');

  // Profit-loss state
  const [costPrice, setCostPrice] = useState(500);
  const [sellPrice, setSellPrice] = useState(625);
  const [discountPct, setDiscountPct] = useState(0);

  const effectiveSell = sellPrice * (1 - discountPct / 100);
  const diff = effectiveSell - costPrice;
  const pct = costPrice > 0 ? (diff / costPrice) * 100 : 0;

  // Ratio state
  const [totalAmount, setTotalAmount] = useState(4200);
  const [r1, setR1] = useState(5);
  const [r2, setR2] = useState(7);
  const [r3, setR3] = useState(9);
  const rSum = Math.max(1, r1 + r2 + r3);

  // Boat & Stream state
  const [boatSpeed, setBoatSpeed] = useState(8);
  const [streamSpeed, setStreamSpeed] = useState(4);
  const [distance, setDistance] = useState(24);
  const downstream = boatSpeed + streamSpeed;
  const upstream = Math.max(0.5, boatSpeed - streamSpeed);

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'profit', label: 'লাভ-ক্ষতি ও ছাড় সিমুলেটর' },
          { id: 'ratio', label: 'সমানুপাতিক ভাগ (অংশীদারিত্ব)' },
          { id: 'boat', label: 'নৌকা ও স্রোতের বেগ ল্যাব' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as typeof tab)}
            className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs sm:px-4 sm:text-sm font-semibold transition cursor-pointer ${
              tab === t.id
                ? 'bg-sky-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'profit' && (
        <div className="grid grid-cols-1 gap-3.5 sm:gap-5 lg:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-5 dark:border-slate-700 dark:bg-slate-900/60">
            <div>
              <div className="flex flex-wrap justify-between gap-1 text-xs sm:text-sm font-semibold">
                <span>ক্রয়মূল্য (Cost Price)</span>
                <span className="text-sky-700 dark:text-sky-300">{toBnDigits(costPrice)} টাকা</span>
              </div>
              <input
                type="range"
                min={100}
                max={5000}
                step={25}
                value={costPrice}
                onChange={(e) => setCostPrice(Number(e.target.value))}
                className="mt-2 h-2.5 w-full cursor-pointer accent-sky-600"
              />
            </div>
            <div>
              <div className="flex flex-wrap justify-between gap-1 text-xs sm:text-sm font-semibold">
                <span>ধার্য বিক্রয়মূল্য (Marked Price)</span>
                <span className="text-indigo-700 dark:text-indigo-300">{toBnDigits(sellPrice)} টাকা</span>
              </div>
              <input
                type="range"
                min={100}
                max={6000}
                step={25}
                value={sellPrice}
                onChange={(e) => setSellPrice(Number(e.target.value))}
                className="mt-2 h-2.5 w-full cursor-pointer accent-indigo-600"
              />
            </div>
            <div>
              <div className="flex flex-wrap justify-between gap-1 text-xs sm:text-sm font-semibold">
                <span>ছাড় / ডিসকাউন্ট (%)</span>
                <span className="text-amber-700 dark:text-amber-300">{toBnDigits(discountPct)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                step={1}
                value={discountPct}
                onChange={(e) => setDiscountPct(Number(e.target.value))}
                className="mt-2 h-2.5 w-full cursor-pointer accent-amber-500"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-5 dark:border-slate-700 dark:bg-slate-900/60">
            <div>
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-bold text-white ${
                  diff >= 0 ? 'bg-emerald-600' : 'bg-rose-600'
                }`}
              >
                {diff > 0 ? 'লাভ হয়েছে!' : diff < 0 ? 'ক্ষতি হয়েছে!' : 'লাভ-ক্ষতি সমান (ব্রেক-ইভেন)'}
              </span>
              <div className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {toBnDigits(Math.abs(diff).toFixed(2))} টাকা{' '}
                <span className={`text-base sm:text-lg ${diff >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  ({toBnDigits(Math.abs(pct).toFixed(2))}%)
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                ছাড়ের পর প্রকৃত বিক্রয়মূল্য: <strong>{toBnDigits(effectiveSell.toFixed(2))} টাকা</strong>
              </p>
            </div>

            <div className="mt-5 space-y-2">
              <div className="text-xs font-semibold text-slate-500">তুলনামূলক চিত্র</div>
              <div className="space-y-2">
                <div>
                  <div className="mb-1 flex justify-between text-xs">
                    <span>ক্রয়মূল্য</span>
                    <span>{toBnDigits(costPrice)} ৳</span>
                  </div>
                  <div className="h-4 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-sky-500 transition-all"
                      style={{ width: `${Math.min(100, (costPrice / Math.max(costPrice, effectiveSell, 1)) * 100)}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-xs">
                    <span>প্রকৃত বিক্রয়মূল্য</span>
                    <span>{toBnDigits(effectiveSell.toFixed(0))} ৳</span>
                  </div>
                  <div className="h-4 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all ${diff >= 0 ? 'bg-emerald-500' : 'bg-rose-500'}`}
                      style={{ width: `${Math.min(100, (effectiveSell / Math.max(costPrice, effectiveSell, 1)) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'ratio' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-3.5 dark:border-slate-700 dark:bg-slate-900">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">মোট টাকা / পরিমাণ</label>
              <input
                type="number"
                value={totalAmount}
                min={10}
                onChange={(e) => setTotalAmount(Math.max(1, Number(e.target.value)))}
                className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-bold dark:border-slate-600 dark:bg-slate-800"
              />
            </div>
            {[
              { label: '১ম অংশ (রাশেদ)', val: r1, set: setR1, color: 'text-sky-600 dark:text-sky-400' },
              { label: '২য় অংশ (মিনা)', val: r2, set: setR2, color: 'text-indigo-600 dark:text-indigo-400' },
              { label: '৩য় অংশ (সাব্বির)', val: r3, set: setR3, color: 'text-emerald-600 dark:text-emerald-400' },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-3.5 dark:border-slate-700 dark:bg-slate-900">
                <label className={`text-xs font-semibold ${item.color}`}>{item.label}</label>
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={item.val}
                  onChange={(e) => item.set(Math.max(0, Number(e.target.value)))}
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-bold dark:border-slate-600 dark:bg-slate-800"
                />
              </div>
            ))}
          </div>

          <div className="h-11 flex w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-center bg-sky-500 text-xs font-bold text-white transition-all" style={{ width: `${(r1 / rSum) * 100}%` }}>
              {r1 > 0 && `${toBnDigits(((r1 / rSum) * 100).toFixed(0))}%`}
            </div>
            <div className="flex items-center justify-center bg-indigo-500 text-xs font-bold text-white transition-all" style={{ width: `${(r2 / rSum) * 100}%` }}>
              {r2 > 0 && `${toBnDigits(((r2 / rSum) * 100).toFixed(0))}%`}
            </div>
            <div className="flex items-center justify-center bg-emerald-500 text-xs font-bold text-white transition-all" style={{ width: `${(r3 / rSum) * 100}%` }}>
              {r3 > 0 && `${toBnDigits(((r3 / rSum) * 100).toFixed(0))}%`}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { name: '১ম অংশ (রাশেদ)', r: r1, bg: 'bg-sky-50 border-sky-200 dark:bg-sky-900/20 dark:border-sky-800' },
              { name: '২য় অংশ (মিনা)', r: r2, bg: 'bg-indigo-50 border-indigo-200 dark:bg-indigo-900/20 dark:border-indigo-800' },
              { name: '৩য় অংশ (সাব্বির)', r: r3, bg: 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-800' },
            ].map((p) => (
              <div key={p.name} className={`rounded-xl border p-3.5 sm:p-4 ${p.bg}`}>
                <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">{p.name}</div>
                <div className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                  {toBnDigits(((totalAmount * p.r) / rSum).toFixed(2))} ৳
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  অনুপাতের অংশ: {toBnDigits(p.r)}/{toBnDigits(rSum)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'boat' && (
        <div className="grid grid-cols-1 gap-3.5 sm:gap-5 lg:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-5 dark:border-slate-700 dark:bg-slate-900/60">
            <div>
              <div className="flex flex-wrap justify-between gap-1 text-xs sm:text-sm font-semibold">
                <span>স্থির পানিতে নৌকার বেগ</span>
                <span>{toBnDigits(boatSpeed)} কি.মি./ঘণ্টা</span>
              </div>
              <input type="range" min={2} max={25} value={boatSpeed} onChange={(e) => setBoatSpeed(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-sky-600" />
            </div>
            <div>
              <div className="flex flex-wrap justify-between gap-1 text-xs sm:text-sm font-semibold">
                <span>স্রোতের বেগ</span>
                <span>{toBnDigits(streamSpeed)} কি.মি./ঘণ্টা</span>
              </div>
              <input type="range" min={1} max={Math.max(1, boatSpeed - 1)} value={Math.min(streamSpeed, boatSpeed - 1)} onChange={(e) => setStreamSpeed(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-teal-600" />
            </div>
            <div>
              <div className="flex flex-wrap justify-between gap-1 text-xs sm:text-sm font-semibold">
                <span>মোট দূরত্ব</span>
                <span>{toBnDigits(distance)} কি.মি.</span>
              </div>
              <input type="range" min={5} max={100} value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="mt-2 h-2.5 w-full cursor-pointer accent-indigo-600" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 sm:p-4 dark:border-emerald-800 dark:bg-emerald-900/20">
              <div className="text-sm font-bold text-emerald-800 dark:text-emerald-200">স্রোতের অনুকূলে (একই দিকে)</div>
              <div className="mt-1 text-xl font-extrabold">{toBnDigits(downstream)} কি.মি./ঘণ্টা</div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                {toBnDigits(distance)} কি.মি. যেতে সময় লাগবে: <strong>{toBnDigits((distance / downstream).toFixed(2))} ঘণ্টা</strong>
              </div>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4 dark:border-amber-800 dark:bg-amber-900/20">
              <div className="text-sm font-bold text-amber-800 dark:text-amber-200">স্রোতের প্রতিকূলে (বিপরীত দিকে)</div>
              <div className="mt-1 text-xl font-extrabold">{toBnDigits(upstream)} কি.মি./ঘণ্টা</div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                {toBnDigits(distance)} কি.মি. যেতে সময় লাগবে: <strong>{toBnDigits((distance / upstream).toFixed(2))} ঘণ্টা</strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
