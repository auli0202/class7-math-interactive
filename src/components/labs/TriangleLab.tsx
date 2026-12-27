import React, { useState, useRef } from 'react';
import { toBnDigits } from '../../utils/bn';

interface Pt {
  x: number;
  y: number;
}

function dist(a: Pt, b: Pt) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function calcAngle(vertex: Pt, p1: Pt, p2: Pt) {
  const v1 = { x: p1.x - vertex.x, y: p1.y - vertex.y };
  const v2 = { x: p2.x - vertex.x, y: p2.y - vertex.y };
  const dot = v1.x * v2.x + v1.y * v2.y;
  const mag = Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y);
  if (mag === 0) return 0;
  return (Math.acos(Math.max(-1, Math.min(1, dot / mag))) * 180) / Math.PI;
}

export const TriangleLab: React.FC = () => {
  const [pts, setPts] = useState<[Pt, Pt, Pt]>([
    { x: 180, y: 40 },
    { x: 70, y: 205 },
    { x: 290, y: 205 },
  ]);
  const [dragging, setDragging] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const [A, B, C] = pts;
  const aLen = dist(B, C);
  const bLen = dist(A, C);
  const cLen = dist(A, B);

  const angA = calcAngle(A, B, C);
  const angB = calcAngle(B, A, C);
  const angC = calcAngle(C, A, B);
  const maxAng = Math.max(angA, angB, angC);

  const angleType =
    Math.abs(maxAng - 90) < 1.5
      ? 'সমকোণী ত্রিভুজ'
      : maxAng > 90
      ? 'স্থূলকোণী ত্রিভুজ'
      : 'সূক্ষ্মকোণী ত্রিভুজ';

  const sideType =
    Math.abs(aLen - bLen) < 6 && Math.abs(bLen - cLen) < 6
      ? 'সমবাহু ত্রিভুজ'
      : Math.abs(aLen - bLen) < 6 || Math.abs(bLen - cLen) < 6 || Math.abs(aLen - cLen) < 6
      ? 'সমদ্বিবাহু ত্রিভুজ'
      : 'বিষমবাহু ত্রিভুজ';

  const handleMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragging === null || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = Math.max(20, Math.min(340, ((e.clientX - rect.left) / rect.width) * 360));
    const y = Math.max(20, Math.min(220, ((e.clientY - rect.top) / rect.height) * 240));
    setPts((prev) => {
      const next: [Pt, Pt, Pt] = [...prev] as [Pt, Pt, Pt];
      next[dragging] = { x, y };
      return next;
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5 items-center">
      <div className="space-y-3.5 sm:space-y-4 rounded-2xl border-2 border-amber-200/80 bg-gradient-to-br from-amber-50/50 to-slate-50 p-3.5 sm:p-5 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          পাশের ত্রিভুজের <strong>A, B, C</strong> বিন্দুগুলো মাউস বা আঙুল দিয়ে ড্র্যাগ করো! দেখো সবসময় তিন কোণের সমষ্টি ১৮০° থাকে:
        </p>

        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => setPts([{ x: 180, y: 40 }, { x: 85, y: 205 }, { x: 275, y: 205 }])}
            className="min-h-[40px] rounded-xl bg-amber-100 px-3 py-2 text-xs sm:text-sm font-bold text-amber-900 transition hover:bg-amber-200 active:scale-[0.98] dark:bg-amber-900/30 dark:text-amber-200 cursor-pointer"
          >
            সমবাহু
          </button>
          <button
            onClick={() => setPts([{ x: 80, y: 60 }, { x: 80, y: 205 }, { x: 260, y: 205 }])}
            className="min-h-[40px] rounded-xl bg-sky-100 px-3 py-2 text-xs sm:text-sm font-bold text-sky-900 transition hover:bg-sky-200 active:scale-[0.98] dark:bg-sky-900/30 dark:text-sky-200 cursor-pointer"
          >
            সমকোণী
          </button>
          <button
            onClick={() => setPts([{ x: 60, y: 90 }, { x: 140, y: 205 }, { x: 300, y: 205 }])}
            className="min-h-[40px] rounded-xl bg-rose-100 px-3 py-2 text-xs sm:text-sm font-bold text-rose-900 transition hover:bg-rose-200 active:scale-[0.98] dark:bg-rose-900/30 dark:text-rose-200 cursor-pointer"
          >
            স্থূলকোণী
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
          {[
            { label: '∠A', val: angA },
            { label: '∠B', val: angB },
            { label: '∠C', val: angC },
          ].map((ang) => (
            <div key={ang.label} className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-3 dark:border-slate-700 dark:bg-slate-800">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">{ang.label}</div>
              <div className="text-base sm:text-lg font-extrabold text-amber-700 dark:text-amber-300">
                {toBnDigits(ang.val.toFixed(1))}°
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border-2 border-amber-200 bg-amber-50/80 p-3.5 sm:p-4 dark:border-amber-800 dark:bg-amber-900/20 text-sm space-y-1.5">
          <div><strong>∠A + ∠B + ∠C = {toBnDigits((angA + angB + angC).toFixed(0))}°</strong></div>
          <div>কোণভেদে: <strong>{angleType}</strong></div>
          <div>বাহুভেদে: <strong>{sideType}</strong></div>
          <div className="text-xs text-slate-600 dark:text-slate-300 pt-1">
            বাহুর দৈর্ঘ্য (স্কেল): AB = {toBnDigits((cLen / 20).toFixed(1))}, BC = {toBnDigits((aLen / 20).toFixed(1))}, CA = {toBnDigits((bLen / 20).toFixed(1))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border-2 border-amber-200/80 bg-gradient-to-b from-white to-amber-50/30 p-3.5 sm:p-4 dark:border-slate-700 dark:from-slate-900 dark:to-slate-900">
        <svg
          ref={svgRef}
          viewBox="0 0 360 240"
          className="w-full max-w-full h-auto touch-none select-none"
          onPointerMove={handleMove}
          onPointerUp={() => setDragging(null)}
          onPointerCancel={() => setDragging(null)}
          onPointerLeave={() => setDragging(null)}
        >
          <polygon
            points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
            fill="#F59E0B"
            fillOpacity="0.18"
            stroke="#D97706"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {pts.map((p, idx) => (
            <g
              key={idx}
              className="cursor-grab active:cursor-grabbing"
              onPointerDown={() => setDragging(idx)}
            >
              <circle cx={p.x} cy={p.y} r="18" fill="#D97706" fillOpacity="0.18" />
              <circle cx={p.x} cy={p.y} r="7.5" fill="#D97706" stroke="white" strokeWidth="2" />
              <text x={p.x + (idx === 1 ? -16 : idx === 2 ? 12 : 0)} y={p.y + (idx === 0 ? -14 : 18)} textAnchor="middle" fontSize="13" fontWeight="bold" className="svg-ink">
                {['A', 'B', 'C'][idx]}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};
