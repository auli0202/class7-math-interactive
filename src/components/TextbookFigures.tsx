import React from 'react';

const FigBox: React.FC<{ caption: string; children: React.ReactNode }> = ({ caption, children }) => (
  <figure className="my-3 overflow-hidden rounded-lg border-[1.5px] border-ink/35 bg-[var(--paper-surface)] px-4 py-3 text-center">
    <div className="mx-auto flex max-w-lg items-center justify-center">{children}</div>
    <figcaption className="mt-2 border-t border-ink/15 pt-1.5 text-[13px] font-bold text-ink-2">
      চিত্র: {caption}
    </figcaption>
  </figure>
);

export const EXERCISE_FIGURES: Record<string, React.ReactNode> = {
  'ch3-ex-22': (
    <FigBox caption="সামান্তরিক ABCD (AB = CD = 2x, AD = BC = x, DF = ৮ মি.) ও ট্রাপিজিয়াম BCDF">
      <svg viewBox="0 0 320 155" className="w-full max-w-sm">
        <polygon points="75,30 275,30 230,120 30,120" fill="#0d9488" fillOpacity="0.14" stroke="#0d9488" strokeWidth="2.5" />
        <line x1="75" y1="30" x2="75" y2="120" stroke="#b83a14" strokeWidth="2.2" strokeDasharray="5 3" />
        <polyline points="75,110 85,110 85,120" fill="none" stroke="#b83a14" strokeWidth="1.8" />
        <text x="66" y="24" fontSize="12" fontWeight="800" className="svg-ink">D</text>
        <text x="280" y="26" fontSize="12" fontWeight="800" className="svg-ink">C</text>
        <text x="234" y="135" fontSize="12" fontWeight="800" className="svg-ink">B</text>
        <text x="18" y="135" fontSize="12" fontWeight="800" className="svg-ink">A</text>
        <text x="72" y="135" fontSize="12" fontWeight="800" fill="#b83a14">F</text>
        <text x="175" y="22" fontSize="11" fontWeight="800" className="svg-ink">2x</text>
        <text x="148" y="137" fontSize="11" fontWeight="800" className="svg-ink">2x</text>
        <text x="38" y="72" fontSize="11" fontWeight="800" className="svg-ink">x</text>
        <text x="82" y="80" fontSize="10.5" fontWeight="800" fill="#b83a14">DF</text>
        <text x="260" y="80" fontSize="11" fontWeight="800" className="svg-ink">x</text>
      </svg>
    </FigBox>
  ),
  'ch8-ex-1': (
    <FigBox caption="অনুশীলনী ৮.১ — PQ ∥ SR, ∠PQR = 55°, ∠LRN = 90°">
      <svg viewBox="0 0 300 155" className="w-full max-w-xs">
        <line x1="40" y1="35" x2="210" y2="35" className="svg-stroke-ink" strokeWidth="2.6" />
        <line x1="40" y1="115" x2="265" y2="115" className="svg-stroke-ink" strokeWidth="2.6" />
        <line x1="85" y1="35" x2="185" y2="145" stroke="#ea580c" strokeWidth="2.6" />
        <line x1="185" y1="115" x2="185" y2="25" stroke="#0d9488" strokeWidth="2.2" />
        <polyline points="175,115 175,105 185,105" fill="none" stroke="#0d9488" strokeWidth="1.8" />
        <text x="28" y="40" fontSize="12" fontWeight="800" className="svg-ink">P</text>
        <text x="82" y="25" fontSize="12" fontWeight="800" className="svg-ink">Q</text>
        <text x="216" y="40" fontSize="12" fontWeight="800" className="svg-ink">M</text>
        <text x="26" y="120" fontSize="12" fontWeight="800" className="svg-ink">S</text>
        <text x="172" y="132" fontSize="12" fontWeight="800" className="svg-ink">R</text>
        <text x="180" y="20" fontSize="12" fontWeight="800" className="svg-ink">N</text>
        <text x="104" y="53" fontSize="11" fontWeight="800" fill="#ea580c">55°</text>
        <text x="150" y="100" fontSize="10" fontWeight="800" fill="#0d9488">90°</text>
      </svg>
    </FigBox>
  ),
  'ch8-ex-2': (
    <FigBox caption="অনুশীলনী ৮.২ — PQ ∥ SR, PQ = PR, ∠PRQ = 50°">
      <svg viewBox="0 0 300 150" className="w-full max-w-xs">
        <line x1="35" y1="35" x2="215" y2="35" className="svg-stroke-ink" strokeWidth="2.5" />
        <line x1="85" y1="120" x2="265" y2="120" className="svg-stroke-ink" strokeWidth="2.5" />
        <polygon points="85,35 170,35 180,120" fill="#f59e0b" fillOpacity="0.16" stroke="#b83a14" strokeWidth="2.4" />
        <line x1="170" y1="35" x2="205" y2="142" stroke="#0d9488" strokeWidth="2" />
        <text x="74" y="27" fontSize="12" fontWeight="800" className="svg-ink">P</text>
        <text x="172" y="27" fontSize="12" fontWeight="800" className="svg-ink">Q</text>
        <text x="167" y="136" fontSize="12" fontWeight="800" className="svg-ink">R</text>
        <text x="268" y="124" fontSize="12" fontWeight="800" className="svg-ink">S</text>
        <text x="210" y="144" fontSize="11" fontWeight="800" className="svg-ink">L</text>
        <text x="148" y="108" fontSize="11" fontWeight="800" fill="#b83a14">50°</text>
      </svg>
    </FigBox>
  ),
  'ch8-ex-3i': (
    <FigBox caption="অনুশীলনী ৮.৩ — AB ∥ CD ∥ EF সমান্তরাল সরলরেখা ও ছেদক">
      <svg viewBox="0 0 320 170" className="w-full max-w-sm">
        {[35, 85, 135].map((y, i) => (
          <g key={y}>
            <line x1="35" y1={y} x2="285" y2={y} className="svg-stroke-ink" strokeWidth="2.5" />
            <text x="16" y={y + 4} fontSize="11.5" fontWeight="800" className="svg-ink">{['A', 'C', 'E'][i]}</text>
            <text x="291" y={y + 4} fontSize="11.5" fontWeight="800" className="svg-ink">{['B', 'D', 'F'][i]}</text>
          </g>
        ))}
        <line x1="95" y1="12" x2="235" y2="158" stroke="#ea580c" strokeWidth="2.6" />
        <text x="128" y="54" fontSize="11.5" fontWeight="800" fill="#ea580c">x</text>
        <text x="177" y="104" fontSize="11.5" fontWeight="800" fill="#0d9488">y</text>
        <text x="225" y="128" fontSize="11.5" fontWeight="800" fill="#4f46e5">z</text>
      </svg>
    </FigBox>
  ),
  'ch8-ex-7a': (
    <FigBox caption="অনুশীলনী ৮.৭ — AB ∥ CD এবং ছেদক EF">
      <svg viewBox="0 0 320 155" className="w-full max-w-sm">
        <line x1="35" y1="50" x2="285" y2="50" className="svg-stroke-ink" strokeWidth="2.6" />
        <line x1="35" y1="115" x2="285" y2="115" className="svg-stroke-ink" strokeWidth="2.6" />
        <line x1="225" y1="14" x2="95" y2="146" stroke="#b83a14" strokeWidth="2.6" />
        <text x="18" y="54" fontSize="12" fontWeight="800" className="svg-ink">A</text>
        <text x="291" y="54" fontSize="12" fontWeight="800" className="svg-ink">B</text>
        <text x="18" y="119" fontSize="12" fontWeight="800" className="svg-ink">C</text>
        <text x="291" y="119" fontSize="12" fontWeight="800" className="svg-ink">D</text>
        <text x="228" y="16" fontSize="12" fontWeight="800" fill="#b83a14">E</text>
        <text x="82" y="150" fontSize="12" fontWeight="800" fill="#b83a14">F</text>
        <text x="193" y="42" fontSize="11" fontWeight="800" className="svg-ink">P</text>
        <text x="128" y="132" fontSize="11" fontWeight="800" className="svg-ink">Q</text>
      </svg>
    </FigBox>
  ),
  'ch8-ex-sample-5': (
    <FigBox caption="নমুনা ৫ — PQ ∥ RS এবং ছেদক AB">
      <svg viewBox="0 0 320 155" className="w-full max-w-sm">
        <line x1="35" y1="50" x2="285" y2="50" className="svg-stroke-ink" strokeWidth="2.6" />
        <line x1="35" y1="115" x2="285" y2="115" className="svg-stroke-ink" strokeWidth="2.6" />
        <line x1="110" y1="16" x2="215" y2="146" stroke="#0d9488" strokeWidth="2.6" />
        <text x="18" y="54" fontSize="12" fontWeight="800" className="svg-ink">P</text>
        <text x="291" y="54" fontSize="12" fontWeight="800" className="svg-ink">Q</text>
        <text x="18" y="119" fontSize="12" fontWeight="800" className="svg-ink">R</text>
        <text x="291" y="119" fontSize="12" fontWeight="800" className="svg-ink">S</text>
        <text x="98" y="18" fontSize="12" fontWeight="800" fill="#0d9488">A</text>
        <text x="220" y="148" fontSize="12" fontWeight="800" fill="#0d9488">B</text>
      </svg>
    </FigBox>
  ),
  'ch9-ex91-1': (
    <FigBox caption="অনুশীলনী ৯.১ #১ — সমকোণী △ABC (∠B = 90°, ∠A = 48°)">
      <svg viewBox="0 0 280 155" className="w-full max-w-xs">
        <polygon points="65,25 65,125 225,125" fill="#d97706" fillOpacity="0.16" stroke="#d97706" strokeWidth="2.6" />
        <polyline points="65,112 78,112 78,125" fill="none" stroke="#d97706" strokeWidth="2" />
        <text x="58" y="20" fontSize="12.5" fontWeight="800" className="svg-ink">A</text>
        <text x="50" y="135" fontSize="12.5" fontWeight="800" className="svg-ink">B</text>
        <text x="230" y="132" fontSize="12.5" fontWeight="800" className="svg-ink">C</text>
        <text x="72" y="56" fontSize="11" fontWeight="800" fill="#b83a14">48°</text>
        <text x="84" y="118" fontSize="10.5" fontWeight="800" className="svg-ink">90°</text>
        <text x="190" y="118" fontSize="11" fontWeight="800" fill="#0d9488">?</text>
      </svg>
    </FigBox>
  ),
  'ch9-ex91-3': (
    <FigBox caption="চতুর্ভুজ ABCD — কর্ণ AC দ্বারা দুটি ত্রিভুজে বিভক্ত (২ × ১৮০° = ৩৬০°)">
      <svg viewBox="0 0 290 150" className="w-full max-w-xs">
        <polygon points="55,40 220,25 245,120 40,115" fill="#0d9488" fillOpacity="0.14" stroke="#0d9488" strokeWidth="2.5" />
        <line x1="55" y1="40" x2="245" y2="120" stroke="#b83a14" strokeWidth="2.2" strokeDasharray="5 3" />
        <text x="42" y="36" fontSize="12" fontWeight="800" className="svg-ink">A</text>
        <text x="225" y="24" fontSize="12" fontWeight="800" className="svg-ink">B</text>
        <text x="250" y="128" fontSize="12" fontWeight="800" className="svg-ink">C</text>
        <text x="26" y="122" fontSize="12" fontWeight="800" className="svg-ink">D</text>
        <text x="115" y="96" fontSize="11" fontWeight="800" className="svg-ink">১৮০°</text>
        <text x="155" y="60" fontSize="11" fontWeight="800" className="svg-ink">১৮০°</text>
      </svg>
    </FigBox>
  ),
  'ch9-ex92-1': (
    <FigBox caption="অনুশীলনী ৯.২ #১–২ — △ABC এর BC বাহু D পর্যন্ত বর্ধিত ও CE ∥ AB">
      <svg viewBox="0 0 310 155" className="w-full max-w-xs">
        <polygon points="85,30 40,125 185,125" fill="#f59e0b" fillOpacity="0.15" stroke="#d97706" strokeWidth="2.5" />
        <line x1="185" y1="125" x2="275" y2="125" className="svg-stroke-ink" strokeWidth="2.5" />
        <line x1="185" y1="125" x2="232" y2="30" stroke="#0d9488" strokeWidth="2.5" />
        <text x="80" y="22" fontSize="12" fontWeight="800" className="svg-ink">A</text>
        <text x="28" y="132" fontSize="12" fontWeight="800" className="svg-ink">B</text>
        <text x="182" y="142" fontSize="12" fontWeight="800" className="svg-ink">C</text>
        <text x="280" y="130" fontSize="12" fontWeight="800" className="svg-ink">D</text>
        <text x="236" y="28" fontSize="12" fontWeight="800" fill="#0d9488">E</text>
      </svg>
    </FigBox>
  ),
  'ch9-ex92-15': (
    <FigBox caption="অনুশীলনী ৯.২ #১৫ — △PQR সমকোণী (∠QPR = 90°, PM ⊥ QR)">
      <svg viewBox="0 0 300 155" className="w-full max-w-xs">
        <polygon points="105,30 40,125 260,125" fill="#6366f1" fillOpacity="0.15" stroke="#4f46e5" strokeWidth="2.5" />
        <line x1="105" y1="30" x2="105" y2="125" stroke="#b83a14" strokeWidth="2.2" />
        <polyline points="105,113 117,113 117,125" fill="none" stroke="#b83a14" strokeWidth="1.8" />
        <text x="102" y="22" fontSize="12" fontWeight="800" className="svg-ink">P</text>
        <text x="26" y="132" fontSize="12" fontWeight="800" className="svg-ink">Q</text>
        <text x="100" y="142" fontSize="12" fontWeight="800" fill="#b83a14">M</text>
        <text x="266" y="132" fontSize="12" fontWeight="800" className="svg-ink">R</text>
      </svg>
    </FigBox>
  ),
  'ch10-e2': (
    <FigBox caption="অনুশীলনী ১০.১ #২ — চতুর্ভুজ ABCD (CD = CB, কর্ণ AC)">
      <svg viewBox="0 0 280 150" className="w-full max-w-xs">
        <polygon points="45,75 155,25 235,75 155,125" fill="#0d9488" fillOpacity="0.15" stroke="#0d9488" strokeWidth="2.5" />
        <line x1="45" y1="75" x2="235" y2="75" stroke="#b83a14" strokeWidth="2.2" />
        <text x="30" y="79" fontSize="12" fontWeight="800" className="svg-ink">A</text>
        <text x="152" y="18" fontSize="12" fontWeight="800" className="svg-ink">B</text>
        <text x="240" y="79" fontSize="12" fontWeight="800" className="svg-ink">C</text>
        <text x="152" y="142" fontSize="12" fontWeight="800" className="svg-ink">D</text>
      </svg>
    </FigBox>
  ),
  'ch10-e3': (
    <FigBox caption="অনুশীলনী ১০.১ #৩ — সামান্তরিক ABCD (কর্ণ AC)">
      <svg viewBox="0 0 300 140" className="w-full max-w-xs">
        <polygon points="65,30 250,30 215,115 30,115" fill="#4f46e5" fillOpacity="0.14" stroke="#4f46e5" strokeWidth="2.5" />
        <line x1="30" y1="115" x2="250" y2="30" stroke="#b83a14" strokeWidth="2.2" />
        <text x="16" y="122" fontSize="12" fontWeight="800" className="svg-ink">A</text>
        <text x="220" y="122" fontSize="12" fontWeight="800" className="svg-ink">B</text>
        <text x="255" y="30" fontSize="12" fontWeight="800" className="svg-ink">C</text>
        <text x="52" y="28" fontSize="12" fontWeight="800" className="svg-ink">D</text>
      </svg>
    </FigBox>
  ),
  'ch10-e7': (
    <FigBox caption="অনুশীলনী ১০.২ #৪ — সরলরেখা D-B-C-E ও সমদ্বিবাহু △ABC (AB = AC)">
      <svg viewBox="0 0 320 145" className="w-full max-w-xs">
        <line x1="25" y1="115" x2="295" y2="115" className="svg-stroke-ink" strokeWidth="2.5" />
        <polygon points="160,25 100,115 220,115" fill="#0d9488" fillOpacity="0.16" stroke="#0d9488" strokeWidth="2.5" />
        <line x1="160" y1="25" x2="45" y2="115" stroke="#b83a14" strokeWidth="2" />
        <line x1="160" y1="25" x2="275" y2="115" stroke="#b83a14" strokeWidth="2" />
        <text x="157" y="18" fontSize="12" fontWeight="800" className="svg-ink">A</text>
        <text x="38" y="132" fontSize="12" fontWeight="800" className="svg-ink">D</text>
        <text x="95" y="132" fontSize="12" fontWeight="800" className="svg-ink">B</text>
        <text x="216" y="132" fontSize="12" fontWeight="800" className="svg-ink">C</text>
        <text x="272" y="132" fontSize="12" fontWeight="800" className="svg-ink">E</text>
      </svg>
    </FigBox>
  ),
  'ch10-e11': (
    <FigBox caption="অনুশীলনী ১০.৩ #১ — সামান্তরিক ABCD">
      <svg viewBox="0 0 290 135" className="w-full max-w-xs">
        <polygon points="70,25 245,25 205,105 30,105" fill="#0284c7" fillOpacity="0.16" stroke="#0284c7" strokeWidth="2.5" />
        <text x="58" y="22" fontSize="12" fontWeight="800" className="svg-ink">D</text>
        <text x="250" y="26" fontSize="12" fontWeight="800" className="svg-ink">C</text>
        <text x="210" y="118" fontSize="12" fontWeight="800" className="svg-ink">B</text>
        <text x="18" y="118" fontSize="12" fontWeight="800" className="svg-ink">A</text>
      </svg>
    </FigBox>
  ),
  'ch10-e14': (
    <FigBox caption="অনুশীলনী ১০.৩ #৬ — সমকোণী △PTN (PN = 3, PT = 4, TN = 5)">
      <svg viewBox="0 0 270 150" className="w-full max-w-xs">
        <polygon points="65,30 65,120 205,120" fill="#10b981" fillOpacity="0.16" stroke="#059669" strokeWidth="2.5" />
        <polyline points="65,108 77,108 77,120" fill="none" stroke="#059669" strokeWidth="2" />
        <text x="56" y="24" fontSize="12" fontWeight="800" className="svg-ink">N</text>
        <text x="52" y="132" fontSize="12" fontWeight="800" className="svg-ink">P</text>
        <text x="210" y="128" fontSize="12" fontWeight="800" className="svg-ink">T</text>
        <text x="48" y="78" fontSize="11" fontWeight="800" className="svg-ink">3</text>
        <text x="132" y="136" fontSize="11" fontWeight="800" className="svg-ink">4</text>
        <text x="142" y="68" fontSize="11" fontWeight="800" fill="#b83a14">5</text>
      </svg>
    </FigBox>
  ),
  'ch11-ex-14': (
    <FigBox caption="অনুশীলনী ১১ #১৪ — গণসংখ্যা নিবেশন সারণির আয়তলেখ (প্রচুরক ≈ ৩৫.৫)">
      <svg viewBox="0 0 320 150" className="w-full max-w-sm">
        <line x1="36" y1="122" x2="305" y2="122" className="svg-stroke-ink" strokeWidth="2" />
        <line x1="36" y1="14" x2="36" y2="122" className="svg-stroke-ink" strokeWidth="2" />
        {[10, 20, 35, 20, 15, 10, 8, 5, 3].map((v, i) => {
          const h = (v / 35) * 92;
          return (
            <g key={i}>
              <rect
                x={44 + i * 28}
                y={121 - h}
                width="26"
                height={h}
                fill={v === 35 ? '#e11d48' : '#0a685e'}
                fillOpacity={v === 35 ? 0.85 : 0.72}
                stroke="#fff"
                strokeWidth="1.2"
              />
              <text x={57 + i * 28} y={117 - h} textAnchor="middle" fontSize="8.5" fontWeight="800" className="svg-ink">{v}</text>
            </g>
          );
        })}
        <text x="170" y="140" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">শ্রেণিব্যাপ্তি (১১–২০ থেকে ৯১–১০০)</text>
      </svg>
    </FigBox>
  ),
  'ch11-ex-15': (
    <FigBox caption="অনুশীলনী ১১ #১৫ — T-20 ক্রিকেট রান ও উইকেট পতন (• চিহ্ন)">
      <svg viewBox="0 0 340 150" className="w-full max-w-sm">
        <line x1="28" y1="120" x2="330" y2="120" className="svg-stroke-ink" strokeWidth="2" />
        <line x1="28" y1="14" x2="28" y2="120" className="svg-stroke-ink" strokeWidth="2" />
        {[6,8,10,8,12,8,6,12,7,15,10,12,14,10,8,12,8,14,8,6].map((r, i) => {
          const h = (r / 15) * 86;
          const x = 34 + i * 14.5;
          const w = [6,11,14,15,16,17].includes(i + 1);
          return (
            <g key={i}>
              <rect x={x} y={119 - h} width="12" height={h} fill="#0284c7" fillOpacity="0.82" rx="1.5" />
              {w && <circle cx={x + 6} cy={113 - h} r="3.2" fill="#e11d48" />}
              {i + 1 === 17 && <circle cx={x + 6} cy={105 - h} r="3.2" fill="#e11d48" />}
            </g>
          );
        })}
        <text x="180" y="138" textAnchor="middle" fontSize="9.5" fontWeight="800" className="svg-ink">ওভার ১–২০ (লাল বিন্দু = উইকেট পতন)</text>
      </svg>
    </FigBox>
  ),
};

// Share matching figures for multi-part problems
EXERCISE_FIGURES['ch8-ex-3ii'] = EXERCISE_FIGURES['ch8-ex-3i'];
EXERCISE_FIGURES['ch8-ex-3iii'] = EXERCISE_FIGURES['ch8-ex-3i'];
EXERCISE_FIGURES['ch8-ex-7b'] = EXERCISE_FIGURES['ch8-ex-7a'];
EXERCISE_FIGURES['ch8-ex-7c'] = EXERCISE_FIGURES['ch8-ex-7a'];
EXERCISE_FIGURES['ch9-ex92-2'] = EXERCISE_FIGURES['ch9-ex92-1'];

export const LESSON_FIGURES: Record<string, React.ReactNode> = {
  'l1-2': (
    <FigBox caption="মৌলিক গুণনীয়ক জোড়া গঠন (যেমন: ১৪৪ = ২×২ × ২×২ × ৩×৩ ⇒ √১৪৪ = ১২)">
      <svg viewBox="0 0 340 100" className="w-full max-w-md">
        <rect x="132" y="8" width="76" height="24" rx="6" fill="#0a685e" />
        <text x="170" y="24" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fff">১৪৪</text>
        <line x1="150" y1="32" x2="95" y2="52" className="svg-stroke-ink" strokeWidth="2" />
        <line x1="190" y1="32" x2="245" y2="52" className="svg-stroke-ink" strokeWidth="2" />
        <rect x="52" y="52" width="86" height="24" rx="6" fill="#0284c7" />
        <text x="95" y="68" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">(২×২)(২×২)</text>
        <rect x="202" y="52" width="86" height="24" rx="6" fill="#b83a14" />
        <text x="245" y="68" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">(৩×৩)</text>
        <text x="170" y="94" textAnchor="middle" fontSize="10.5" fontWeight="800" className="svg-ink">প্রতি জোড়া থেকে ১টি ⇒ ২ × ২ × ৩ = ১২</text>
      </svg>
    </FigBox>
  ),
  'ch2-l1': (
    <FigBox caption="ধারাবাহিক অনুপাত: ক:খ ও খ:গ থেকে ক:খ:গ গঠন">
      <svg viewBox="0 0 340 96" className="w-full max-w-md">
        <rect x="18" y="18" width="82" height="32" rx="8" fill="#0284c7" />
        <text x="59" y="38" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">ক : খ</text>
        <rect x="129" y="18" width="82" height="32" rx="8" fill="#0a685e" />
        <text x="170" y="38" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">খ = সমান</text>
        <rect x="240" y="18" width="82" height="32" rx="8" fill="#6366f1" />
        <text x="281" y="38" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">খ : গ</text>
        <text x="170" y="80" textAnchor="middle" fontSize="11.5" fontWeight="800" className="svg-ink">মধ্যপদ (খ) সমান করলে ⇒ ক : খ : গ</text>
      </svg>
    </FigBox>
  ),
  'ch2-l4': (
    <FigBox caption="স্রোতের অনুকূলে ও প্রতিকূলে নৌকার বেগ">
      <svg viewBox="0 0 340 100" className="w-full max-w-md">
        <rect x="18" y="16" width="142" height="44" rx="10" fill="#059669" fillOpacity="0.16" stroke="#059669" strokeWidth="2" />
        <text x="89" y="34" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#059669">অনুকূলে বেগ (→→)</text>
        <text x="89" y="51" textAnchor="middle" fontSize="10" fontWeight="700" className="svg-ink">নৌকার বেগ + স্রোতের বেগ</text>
        <rect x="180" y="16" width="142" height="44" rx="10" fill="#d97706" fillOpacity="0.16" stroke="#d97706" strokeWidth="2" />
        <text x="251" y="34" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#b45309">প্রতিকূলে বেগ (→←)</text>
        <text x="251" y="51" textAnchor="middle" fontSize="10" fontWeight="700" className="svg-ink">নৌকার বেগ − স্রোতের বেগ</text>
        <path d="M 18 82 Q 48 72 78 82 T 138 82 T 198 82 T 258 82 T 318 82" fill="none" stroke="#0284c7" strokeWidth="3" />
      </svg>
    </FigBox>
  ),
  'ch3-l5': (
    <FigBox caption="বাগান ও এর চারপাশে রাস্তার/পাড়ের ক্ষেত্রফল বিভাজন">
      <svg viewBox="0 0 320 120" className="w-full max-w-sm">
        <rect x="46" y="14" width="228" height="90" rx="4" fill="#fde68a" stroke="#d97706" strokeWidth="2.5" />
        <rect x="70" y="32" width="180" height="54" fill="#10b981" stroke="#047857" strokeWidth="2" />
        <text x="160" y="63" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fff">ভেতরের ক্ষেত্রফল</text>
        <text x="160" y="26" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#92400e">রাস্তা / পাড় (চওড়া w)</text>
        <text x="160" y="116" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">রাস্তার ক্ষেত্রফল = মোট ক্ষেত্রফল − ভেতরের ক্ষেত্রফল</text>
      </svg>
    </FigBox>
  ),
  'ch4-l1': (
    <FigBox caption="বীজগণিতীয় গুণের চিহ্ন বিধি ও ক্ষেত্রফল মডেল">
      <svg viewBox="0 0 340 100" className="w-full max-w-md">
        {[
          { lbl: '(+) × (+) = +', c: '#059669' },
          { lbl: '(−) × (−) = +', c: '#059669' },
          { lbl: '(+) × (−) = −', c: '#e11d48' },
          { lbl: '(−) × (+) = −', c: '#e11d48' },
        ].map((it, i) => (
          <g key={i} transform={`translate(${12 + i * 82}, 16)`}>
            <rect width="76" height="44" rx="8" fill={it.c} fillOpacity="0.16" stroke={it.c} strokeWidth="2" />
            <text x="38" y="27" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">{it.lbl}</text>
          </g>
        ))}
        <text x="170" y="84" textAnchor="middle" fontSize="10.5" fontWeight="800" className="svg-ink">একই চিহ্ন = ধনাত্মক (+), বিপরীত চিহ্ন = ঋণাত্মক (−)</text>
      </svg>
    </FigBox>
  ),
  'ch4-l2': (
    <FigBox caption="বীজগণিতীয় ভাগ ও সূচক বিধি (aᵐ ÷ aⁿ = aᵐ⁻ⁿ)">
      <svg viewBox="0 0 340 90" className="w-full max-w-md">
        <rect x="28" y="16" width="120" height="42" rx="10" fill="#4f46e5" fillOpacity="0.14" stroke="#4f46e5" strokeWidth="2" />
        <text x="88" y="42" textAnchor="middle" fontSize="13" fontWeight="800" className="svg-ink">aᵐ ÷ aⁿ = aᵐ⁻ⁿ</text>
        <rect x="192" y="16" width="120" height="42" rx="10" fill="#0a685e" fillOpacity="0.14" stroke="#0a685e" strokeWidth="2" />
        <text x="252" y="42" textAnchor="middle" fontSize="13" fontWeight="800" className="svg-ink">a⁰ = 1 (a ≠ 0)</text>
        <text x="170" y="78" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">ভাগফল × ভাজক + ভাগশেষ = ভাজ্য</text>
      </svg>
    </FigBox>
  ),
  'ch4-l3': (
    <FigBox caption="বন্ধনী অপসারণের সঠিক ক্রম: রেখা → ( ) → { } → [ ]">
      <svg viewBox="0 0 340 84" className="w-full max-w-md">
        {['১. রেখা বন্ধনী', '২. প্রথম ( )', '৩. দ্বিতীয় { }', '৪. তৃতীয় [ ]'].map((lbl, i) => (
          <g key={lbl} transform={`translate(${10 + i * 82}, 18)`}>
            <rect width="74" height="40" rx="8" fill={['#0a685e', '#0284c7', '#7c3aed', '#b83a14'][i]} />
            <text x="37" y="25" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">{lbl}</text>
          </g>
        ))}
        <text x="170" y="74" textAnchor="middle" fontSize="9.5" fontWeight="800" className="svg-ink">ভেতর থেকে বাইরের দিকে ক্রমান্বয়ে সরলীকরণ</text>
      </svg>
    </FigBox>
  ),
  'ch5-l1': (
    <FigBox caption="(a + b)² = a² + 2ab + b² এর জ্যামিতিক প্রমাণ (পাঠ্যবই পৃ. ৭০)">
      <svg viewBox="0 0 260 175" className="w-full max-w-xs">
        <g transform="translate(55,14)">
          <rect x="0" y="0" width="96" height="96" fill="#7c3aed" fillOpacity="0.82" stroke="#fff" strokeWidth="2" />
          <text x="48" y="52" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">a²</text>
          <rect x="96" y="0" width="52" height="96" fill="#0ea5e9" fillOpacity="0.82" stroke="#fff" strokeWidth="2" />
          <text x="122" y="52" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">ab</text>
          <rect x="0" y="96" width="96" height="52" fill="#10b981" fillOpacity="0.82" stroke="#fff" strokeWidth="2" />
          <text x="48" y="126" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">ab</text>
          <rect x="96" y="96" width="52" height="52" fill="#f59e0b" fillOpacity="0.9" stroke="#fff" strokeWidth="2" />
          <text x="122" y="126" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">b²</text>
          <text x="48" y="-4" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">a</text>
          <text x="122" y="-4" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">b</text>
        </g>
      </svg>
    </FigBox>
  ),
  'ch5-l3': (
    <FigBox caption="a² − b² = (a + b)(a − b) — উৎপাদকে বিশ্লেষণের জ্যামিতিক চিত্র">
      <svg viewBox="0 0 320 115" className="w-full max-w-sm">
        <g transform="translate(26,12)">
          <rect x="0" y="0" width="84" height="84" fill="#7c3aed" fillOpacity="0.82" stroke="#fff" strokeWidth="2" />
          <rect x="52" y="52" width="32" height="32" fill="#faf6ee" stroke="#e11d48" strokeWidth="2" strokeDasharray="4 2" />
          <text x="28" y="42" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">a²−b²</text>
          <text x="68" y="72" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#e11d48">−b²</text>
        </g>
        <text x="138" y="58" fontSize="18" fontWeight="800" className="svg-ink">=</text>
        <rect x="166" y="28" width="126" height="50" rx="8" fill="#10b981" fillOpacity="0.85" />
        <text x="229" y="58" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">(a + b)(a − b)</text>
      </svg>
    </FigBox>
  ),
  'ch7-l1': (
    <FigBox caption="সমীকরণ সমাধানের দাঁড়িপাল্লা নীতি: উভয় পক্ষে সমান কাজ করলে ভারসাম্য ঠিক থাকে">
      <svg viewBox="0 0 320 105" className="w-full max-w-sm">
        <polygon points="145,90 175,90 160,48" fill="#475569" />
        <line x1="58" y1="48" x2="262" y2="48" stroke="#db2777" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="38" y="20" width="86" height="26" rx="8" fill="#1e3a6e" />
        <text x="81" y="37" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">বামপক্ষ (LHS)</text>
        <rect x="196" y="20" width="86" height="26" rx="8" fill="#0a685e" />
        <text x="239" y="37" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">ডানপক্ষ (RHS)</text>
        <circle cx="160" cy="48" r="6" fill="#f59e0b" stroke="#fff" strokeWidth="2" />
      </svg>
    </FigBox>
  ),
  'ch7-l2': (
    <FigBox caption="বাস্তব সমস্যা থেকে সমীকরণ গঠনের ৪টি ধাপ">
      <svg viewBox="0 0 340 80" className="w-full max-w-md">
        {['১. চলক ধরো (x)', '২. সমীকরণ গঠন', '৩. সমাধান করো', '৪. শুদ্ধি পরীক্ষা'].map((lbl, i) => (
          <g key={lbl} transform={`translate(${8 + i * 83}, 16)`}>
            <rect width="76" height="42" rx="8" fill={['#db2777', '#7c3aed', '#0284c7', '#059669'][i]} />
            <text x="38" y="25" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">{lbl}</text>
          </g>
        ))}
      </svg>
    </FigBox>
  ),
  'ch7-l3': (
    <FigBox caption="কার্তেসীয় স্থানাঙ্ক সমতল ও ৪টি চতুর্ভাগ (পাঠ্যবই পৃ. ১১২)">
      <svg viewBox="-125 -95 250 190" className="w-full max-w-xs">
        {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => (
          <React.Fragment key={i}>
            <line x1={i * 22} y1={-82} x2={i * 22} y2={82} className={i === 0 ? 'svg-stroke-ink' : 'svg-grid-line'} strokeWidth={i === 0 ? 2 : 0.8} />
            <line x1={-100} y1={i * 18} x2={100} y2={i * 18} className={i === 0 ? 'svg-stroke-ink' : 'svg-grid-line'} strokeWidth={i === 0 ? 2 : 0.8} />
          </React.Fragment>
        ))}
        <text x="52" y="-42" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">১ম (+, +)</text>
        <text x="-52" y="-42" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">২য় (−, +)</text>
        <text x="-52" y="48" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">৩য় (−, −)</text>
        <text x="52" y="48" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">৪র্থ (+, −)</text>
        <text x="106" y="4" fontSize="10" fontWeight="800" className="svg-ink">X</text>
        <text x="4" y="-84" fontSize="10" fontWeight="800" className="svg-ink">Y</text>
      </svg>
    </FigBox>
  ),
  'ch8-l1': (
    <FigBox caption="সমান্তরাল সরলরেখা ও ছেদক দ্বারা উৎপন্ন কোণসমূহ">
      <svg viewBox="0 0 320 130" className="w-full max-w-sm">
        <line x1="35" y1="40" x2="285" y2="40" className="svg-stroke-ink" strokeWidth="2.6" />
        <line x1="35" y1="90" x2="285" y2="90" className="svg-stroke-ink" strokeWidth="2.6" />
        <line x1="100" y1="12" x2="220" y2="118" stroke="#ea580c" strokeWidth="2.6" />
        <text x="160" y="124" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">অনুরূপ, একান্তর, বিপ্রতীপ ও অন্তঃস্থ কোণ</text>
      </svg>
    </FigBox>
  ),
  'ch8-l3': EXERCISE_FIGURES['ch8-ex-3i'],
  'ch8-l4': EXERCISE_FIGURES['ch8-ex-sample-5'],
  'ch10-l2': EXERCISE_FIGURES['ch10-e7'],
  'ch10-l3': (
    <FigBox caption="সদৃশ ত্রিভুজ (△ABC ∼ △DEF): অনুরূপ কোণ সমান ও অনুরূপ বাহু সমানুপাতিক">
      <svg viewBox="0 0 320 120" className="w-full max-w-sm">
        <polygon points="62,48 32,98 92,98" fill="#0d9488" fillOpacity="0.22" stroke="#0d9488" strokeWidth="2.4" />
        <text x="62" y="88" textAnchor="middle" fontSize="9.5" fontWeight="800" className="svg-ink">△ABC</text>
        <text x="132" y="76" textAnchor="middle" fontSize="22" fontWeight="800" fill="#4f46e5">∼</text>
        <polygon points="222,14 166,98 278,98" fill="#4f46e5" fillOpacity="0.2" stroke="#4f46e5" strokeWidth="2.4" />
        <text x="222" y="74" textAnchor="middle" fontSize="11" fontWeight="800" className="svg-ink">△DEF</text>
        <text x="160" y="114" textAnchor="middle" fontSize="9.5" fontWeight="800" className="svg-ink">AB/DE = BC/EF = CA/FD</text>
      </svg>
    </FigBox>
  ),
  'ch11-l2': EXERCISE_FIGURES['ch11-ex-14'],
  'l1-1': (
    <FigBox caption="মার্বেল সাজিয়ে বর্গসংখ্যার জ্যামিতিক ধারণা (১², ২², ৩², ৪²)">
      <svg viewBox="0 0 340 96" className="w-full max-w-md">
        {[1, 2, 3, 4].map((sz, idx) => {
          const ox = 22 + idx * 80;
          return (
            <g key={sz} transform={`translate(${ox}, 12)`}>
              {Array.from({ length: sz }).map((_, r) =>
                Array.from({ length: sz }).map((__, c) => (
                  <circle key={`${r}-${c}`} cx={c * 13 + 6} cy={r * 13 + 6} r="4.8" fill="#0a685e" />
                ))
              )}
              <text x={(sz * 13) / 2} y="76" textAnchor="middle" fontSize="11" fontWeight="800" className="svg-ink">
                {sz}² = {sz * sz}
              </text>
            </g>
          );
        })}
      </svg>
    </FigBox>
  ),
  'ch3-l2': (
    <FigBox caption="আয়তক্ষেত্র, সামান্তরিক ও ত্রিভুজের ক্ষেত্রফল চিত্র">
      <svg viewBox="0 0 340 105" className="w-full max-w-md">
        <rect x="14" y="20" width="90" height="58" fill="#059669" fillOpacity="0.2" stroke="#059669" strokeWidth="2.4" />
        <text x="59" y="53" textAnchor="middle" fontSize="10.5" fontWeight="800" className="svg-ink">দ × প্র</text>
        <text x="59" y="94" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">আয়তক্ষেত্র</text>

        <polygon points="135,20 220,20 205,78 120,78" fill="#0284c7" fillOpacity="0.2" stroke="#0284c7" strokeWidth="2.4" />
        <text x="170" y="53" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">ভূমি × উচ্চতা</text>
        <text x="170" y="94" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">সামান্তরিক</text>

        <polygon points="240,78 282,20 326,78" fill="#d97706" fillOpacity="0.2" stroke="#d97706" strokeWidth="2.4" />
        <text x="283" y="62" textAnchor="middle" fontSize="9.5" fontWeight="800" className="svg-ink">½×ভূমি×উচ্চতা</text>
        <text x="283" y="94" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">ত্রিভুজ</text>
      </svg>
    </FigBox>
  ),
  'ch8-l2': EXERCISE_FIGURES['ch8-ex-7a'],
  'ch10-l1': (
    <FigBox caption="সর্বসমতার ৪টি শর্ত: SSS, SAS, ASA, RHS">
      <svg viewBox="0 0 340 105" className="w-full max-w-md">
        <polygon points="65,16 20,86 110,86" fill="#0d9488" fillOpacity="0.2" stroke="#0d9488" strokeWidth="2.4" />
        <text x="65" y="64" textAnchor="middle" fontSize="11" fontWeight="800" className="svg-ink">△ABC</text>
        <text x="170" y="58" textAnchor="middle" fontSize="22" fontWeight="800" fill="#b83a14">≅</text>
        <polygon points="275,16 230,86 320,86" fill="#4f46e5" fillOpacity="0.2" stroke="#4f46e5" strokeWidth="2.4" />
        <text x="275" y="64" textAnchor="middle" fontSize="11" fontWeight="800" className="svg-ink">△DEF</text>
        <text x="170" y="99" textAnchor="middle" fontSize="9.5" fontWeight="800" className="svg-ink">অনুরূপ বাহু ও কোণ পরস্পর সমান</text>
      </svg>
    </FigBox>
  ),
  'ch11-l3': (
    <FigBox caption="পাঠ্যবইয়ের উদাহরণ ৩ (পৃ. ১৬৭) — আয়তলেখ হতে প্রচুরক (≈ ৫৪) নির্ণয়">
      <svg viewBox="0 0 320 155" className="w-full max-w-sm">
        <line x1="36" y1="122" x2="306" y2="122" className="svg-stroke-ink" strokeWidth="2" />
        <line x1="36" y1="14" x2="36" y2="122" className="svg-stroke-ink" strokeWidth="2" />
        {[8, 12, 20, 42, 24, 10, 6, 3].map((v, i) => {
          const h = (v / 42) * 95;
          const x = 44 + i * 32;
          return (
            <rect
              key={i}
              x={x}
              y={121 - h}
              width="30"
              height={h}
              fill={v === 42 ? '#0a685e' : '#0284c7'}
              fillOpacity={v === 42 ? 0.88 : 0.55}
              stroke="#fff"
              strokeWidth="1.2"
            />
          );
        })}
        {/* Diagonal lines to estimate mode inside tallest bar (i=3, x=140..170) */}
        <line x1="140" y1={121 - 95} x2="170" y2={121 - (24/42)*95} stroke="#e11d48" strokeWidth="2" />
        <line x1="170" y1={121 - 95} x2="140" y2={121 - (20/42)*95} stroke="#e11d48" strokeWidth="2" />
        <line x1="152" y1="53" x2="152" y2="122" stroke="#e11d48" strokeWidth="2" strokeDasharray="3 2" />
        <text x="152" y="138" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#e11d48">প্রচুরক ≈ ৫৪</text>
      </svg>
    </FigBox>
  ),
};

// Contextual inline figures — placed RIGHT BELOW the exact content block that discusses each concept (never stacked together at the top!)
export const BLOCK_FIGURES: Record<string, React.ReactNode> = {
  // Ch 1: placed right under "মার্বেল সাজানোর উদাহরণ", "মৌলিক গুণনীয়কের ধাপ", and "সংখ্যারেখায় মূলদ ও অমূলদ সংখ্যা"
  'l1-1:1': LESSON_FIGURES['l1-1'],
  'l1-2:4': LESSON_FIGURES['l1-2'],
  'l1-8:0': (
    <FigBox caption="সংখ্যারেখায় মূলদ সংখ্যা (২, ১¾) ও অমূলদ সংখ্যা (√৩ ≈ ১.৭৩) এর অবস্থান (পৃ. ১২)">
      <svg viewBox="0 0 380 86" className="w-full max-w-md h-auto">
        <line x1="20" y1="46" x2="360" y2="46" className="svg-stroke-ink" strokeWidth="2.2" />
        <polygon points="360,46 352,42 352,50" className="svg-ink" fill="currentColor" />
        {[0, 1, 2, 3].map((n) => {
          const x = 44 + n * 96;
          return (
            <g key={n}>
              <line x1={x} y1="38" x2={x} y2="54" className="svg-stroke-ink" strokeWidth="2" />
              <text x={x} y="72" textAnchor="middle" fontSize="11" fontWeight="800" className="svg-ink">
                {['০', '১', '২', '৩'][n]}
              </text>
            </g>
          );
        })}
        {/* 10 subdivisions between 1 and 2 */}
        {Array.from({ length: 9 }).map((_, i) => {
          const x = 140 + (i + 1) * 9.6;
          return <line key={i} x1={x} y1="42" x2={x} y2="50" className="svg-stroke-ink" strokeWidth="1" opacity="0.65" />;
        })}
        <circle cx={140 + 7.3 * 9.6} cy="46" r="5" fill="#e11d48" />
        <text x={140 + 7.3 * 9.6} y="24" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#e11d48">√৩ ≈ ১.৭৩</text>
        <line x1={140 + 7.3 * 9.6} y1="28" x2={140 + 7.3 * 9.6} y2="40" stroke="#e11d48" strokeWidth="1.5" />
        <circle cx={236} cy="46" r="4.5" fill="#0d9488" />
        <text x={236} y="24" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0d9488">২</text>
      </svg>
    </FigBox>
  ),
  // Ch 3: placed right under area formula table
  'ch3-l2:3': LESSON_FIGURES['ch3-l2'],
  // Ch 8: placed right under matching theorems
  'ch8-l2:0': EXERCISE_FIGURES['ch8-ex-7a'],
  // Ch 9: EVERY single triangle illustration placed right under its EXACT matching PDF section!
  'ch9-l1:0': (
    <FigBox caption="ত্রিভুজ △ABC: তিনটি বাহু (AB, BC, CA), তিনটি শীর্ষবিন্দু (A, B, C) ও তিনটি কোণ (∠A, ∠B, ∠C)">
      <svg viewBox="0 0 320 120" className="w-full max-w-sm h-auto">
        <polygon points="150,20 55,98 255,98" fill="#d97706" fillOpacity="0.14" stroke="#d97706" strokeWidth="2.4" />
        <path d="M134,33 A22,22 0 0 0 165,33" fill="none" stroke="#4f46e5" strokeWidth="1.8" />
        <path d="M77,98 A22,22 0 0 0 70,84" fill="none" stroke="#0d9488" strokeWidth="1.8" />
        <path d="M233,98 A22,22 0 0 1 240,84" fill="none" stroke="#b83a14" strokeWidth="1.8" />
        <text x="146" y="13" fontSize="12" fontWeight="800" className="svg-ink">A</text>
        <text x="41" y="104" fontSize="12" fontWeight="800" className="svg-ink">B</text>
        <text x="261" y="104" fontSize="12" fontWeight="800" className="svg-ink">C</text>
        <text x="146" y="49" fontSize="10" fontWeight="800" fill="#4f46e5">∠A</text>
        <text x="80" y="92" fontSize="10" fontWeight="800" fill="#0d9488">∠B</text>
        <text x="215" y="92" fontSize="10" fontWeight="800" fill="#b83a14">∠C</text>
        <text x="155" y="114" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">পরিসীমা = AB + BC + CA</text>
      </svg>
    </FigBox>
  ),
  'ch9-l1:1': (
    <FigBox caption="ত্রিভুজের শ্রেণিবিভাগ — বাহুভেদে ৩ প্রকার ও কোণভেদে ৩ প্রকার (মোট ৬টি)">
      <svg viewBox="0 0 540 120" className="w-full h-auto">
        <text x="132" y="13" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">বাহুভেদে ত্রিভুজ</text>
        <text x="405" y="13" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">কোণভেদে ত্রিভুজ</text>
        <line x1="268" y1="10" x2="268" y2="112" className="svg-grid-line" strokeWidth="1.2" strokeDasharray="3 3" />

        <polygon points="14,90 48,28 82,90" fill="#0a685e" fillOpacity="0.18" stroke="#0a685e" strokeWidth="2.2" />
        <text x="48" y="108" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">সমবাহু</text>

        <polygon points="100,90 132,24 164,90" fill="#0284c7" fillOpacity="0.18" stroke="#0284c7" strokeWidth="2.2" />
        <text x="132" y="108" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">সমদ্বিবাহু</text>

        <polygon points="182,90 202,28 254,90" fill="#d97706" fillOpacity="0.18" stroke="#d97706" strokeWidth="2.2" />
        <text x="218" y="108" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">বিষমবাহু</text>

        <polygon points="286,90 318,30 354,90" fill="#059669" fillOpacity="0.18" stroke="#059669" strokeWidth="2.2" />
        <text x="320" y="108" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">সূক্ষ্মকোণী</text>

        <polygon points="376,28 376,90 434,90" fill="#4f46e5" fillOpacity="0.18" stroke="#4f46e5" strokeWidth="2.2" />
        <polyline points="376,78 388,78 388,90" fill="none" stroke="#4f46e5" strokeWidth="1.8" />
        <text x="405" y="108" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">সমকোণী</text>

        <polygon points="452,36 472,90 526,90" fill="#e11d48" fillOpacity="0.18" stroke="#e11d48" strokeWidth="2.2" />
        <text x="490" y="108" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">স্থূলকোণী</text>
      </svg>
    </FigBox>
  ),
  'ch9-l1:2': (
    <FigBox caption="(ক) মধ্যমা (AD) ও উচ্চতা (AM ⊥ BC)  |  (খ) বহিঃস্থ কোণ (∠ACD) ও বিপরীত অন্তঃস্থ কোণ">
      <svg viewBox="0 0 540 128" className="w-full h-auto">
        <g transform="translate(0,0)">
          <polygon points="102,18 26,96 230,96" fill="#0d9488" fillOpacity="0.13" stroke="#0d9488" strokeWidth="2.3" />
          <line x1="102" y1="18" x2="102" y2="96" stroke="#b83a14" strokeWidth="2.1" strokeDasharray="4 2" />
          <polyline points="102,84 114,84 114,96" fill="none" stroke="#b83a14" strokeWidth="1.7" />
          <line x1="102" y1="18" x2="128" y2="96" stroke="#4f46e5" strokeWidth="2.3" />
          <text x="99" y="12" fontSize="11" fontWeight="800" className="svg-ink">A</text>
          <text x="14" y="102" fontSize="11" fontWeight="800" className="svg-ink">B</text>
          <text x="234" y="102" fontSize="11" fontWeight="800" className="svg-ink">C</text>
          <text x="86" y="112" fontSize="9.5" fontWeight="800" fill="#b83a14">M (উচ্চতা)</text>
          <text x="132" y="112" fontSize="9.5" fontWeight="800" fill="#4f46e5">D (মধ্যমা)</text>
          <text x="128" y="125" textAnchor="middle" fontSize="9.5" fontWeight="800" className="svg-ink">(ক) মধ্যমা ও উচ্চতা</text>
        </g>
        <line x1="264" y1="14" x2="264" y2="116" className="svg-grid-line" strokeWidth="1.2" strokeDasharray="3 3" />
        <g transform="translate(274,0)">
          <polygon points="84,20 26,96 164,96" fill="#f59e0b" fillOpacity="0.14" stroke="#d97706" strokeWidth="2.3" />
          <line x1="164" y1="96" x2="246" y2="96" className="svg-stroke-ink" strokeWidth="2.3" />
          <path d="M188,96 A24,24 0 0 0 176,77" fill="none" stroke="#e11d48" strokeWidth="2" />
          <text x="81" y="13" fontSize="11" fontWeight="800" className="svg-ink">A</text>
          <text x="14" y="102" fontSize="11" fontWeight="800" className="svg-ink">B</text>
          <text x="159" y="112" fontSize="11" fontWeight="800" className="svg-ink">C</text>
          <text x="249" y="101" fontSize="11" fontWeight="800" className="svg-ink">D</text>
          <text x="188" y="82" fontSize="9.5" fontWeight="800" fill="#e11d48">বহিঃস্থ ∠ACD</text>
          <text x="68" y="64" fontSize="9" fontWeight="800" fill="#4f46e5">অন্তঃস্থ</text>
          <text x="130" y="125" textAnchor="middle" fontSize="9.5" fontWeight="800" className="svg-ink">(খ) বহিঃস্থ ও অন্তঃস্থ কোণ</text>
        </g>
      </svg>
    </FigBox>
  ),
  'ch9-l1:3': (
    <FigBox caption="উপপাদ্য ১ (পৃ. ১২৯): △ABC ও অঙ্কন (BC-কে D পর্যন্ত বর্ধিত করে CE ∥ BA)">
      <svg viewBox="0 0 500 124" className="w-full h-auto">
        <g transform="translate(0,0)">
          <polygon points="78,22 24,96 178,96" fill="#d97706" fillOpacity="0.13" stroke="#d97706" strokeWidth="2.3" />
          <text x="74" y="15" fontSize="11" fontWeight="800" className="svg-ink">A</text>
          <text x="12" y="102" fontSize="11" fontWeight="800" className="svg-ink">B</text>
          <text x="182" y="102" fontSize="11" fontWeight="800" className="svg-ink">C</text>
          <text x="75" y="42" fontSize="10" fontWeight="800" fill="#4f46e5">1</text>
          <text x="46" y="90" fontSize="10" fontWeight="800" fill="#0d9488">2</text>
          <text x="148" y="90" fontSize="10" fontWeight="800" fill="#b83a14">3</text>
          <text x="102" y="116" textAnchor="middle" fontSize="9.5" fontWeight="800" className="svg-ink">∠1 + ∠2 + ∠3 = ১৮০°</text>
        </g>
        <g transform="translate(226,0)">
          <polygon points="62,22 18,96 146,96" fill="#f59e0b" fillOpacity="0.14" stroke="#d97706" strokeWidth="2.3" />
          <line x1="146" y1="96" x2="246" y2="96" className="svg-stroke-ink" strokeWidth="2.2" />
          <polygon points="246,96 238,92 238,100" className="svg-ink" fill="currentColor" />
          <line x1="146" y1="96" x2="190" y2="22" stroke="#0d9488" strokeWidth="2.3" />
          <text x="58" y="15" fontSize="11" fontWeight="800" className="svg-ink">A</text>
          <text x="6" y="102" fontSize="11" fontWeight="800" className="svg-ink">B</text>
          <text x="142" y="112" fontSize="11" fontWeight="800" className="svg-ink">C</text>
          <text x="250" y="101" fontSize="11" fontWeight="800" className="svg-ink">D</text>
          <text x="193" y="19" fontSize="11" fontWeight="800" fill="#0d9488">E</text>
          <text x="58" y="42" fontSize="10" fontWeight="800" fill="#4f46e5">1</text>
          <text x="38" y="90" fontSize="10" fontWeight="800" fill="#0d9488">2</text>
          <text x="122" y="90" fontSize="10" fontWeight="800" fill="#b83a14">3</text>
          <text x="150" y="72" fontSize="10" fontWeight="800" fill="#4f46e5">1</text>
          <text x="176" y="90" fontSize="10" fontWeight="800" fill="#0d9488">2</text>
          <text x="128" y="116" textAnchor="middle" fontSize="9.5" fontWeight="800" className="svg-ink">BA ∥ CE অঙ্কন</text>
        </g>
      </svg>
    </FigBox>
  ),
  'ch9-l1:5': (
    <FigBox caption="অনুসিদ্ধান্ত ৩ ও ৪: সমকোণী ত্রিভুজের সূক্ষ্মকোণদ্বয় পূরক (৯০°) ও সমবাহু ত্রিভুজের প্রতিটি কোণ ৬০°">
      <svg viewBox="0 0 420 112" className="w-full max-w-md h-auto">
        <polygon points="48,18 48,88 158,88" fill="#4f46e5" fillOpacity="0.14" stroke="#4f46e5" strokeWidth="2.2" />
        <polyline points="48,76 60,76 60,88" fill="none" stroke="#4f46e5" strokeWidth="1.8" />
        <text x="64" y="83" fontSize="9.5" fontWeight="800" className="svg-ink">90°</text>
        <text x="53" y="42" fontSize="9.5" fontWeight="800" fill="#4f46e5">∠A</text>
        <text x="122" y="83" fontSize="9.5" fontWeight="800" fill="#b83a14">∠C</text>
        <text x="103" y="105" textAnchor="middle" fontSize="9.5" fontWeight="800" className="svg-ink">∠A + ∠C = ৯০°</text>

        <polygon points="242,88 298,18 354,88" fill="#0d9488" fillOpacity="0.14" stroke="#0d9488" strokeWidth="2.2" />
        <text x="298" y="44" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0d9488">60°</text>
        <text x="264" y="82" fontSize="9.5" fontWeight="800" fill="#0d9488">60°</text>
        <text x="320" y="82" fontSize="9.5" fontWeight="800" fill="#0d9488">60°</text>
        <text x="298" y="105" textAnchor="middle" fontSize="9.5" fontWeight="800" className="svg-ink">সমবাহু: প্রতিটি কোণ ৬০°</text>
      </svg>
    </FigBox>
  ),
  'ch9-l1:6': (
    <FigBox caption="উপপাদ্য ২: AC > AB হলে ∠ABC > ∠ACB (অঙ্কন: AD = AB ও B, D যোগ)">
      <svg viewBox="0 0 320 122" className="w-full max-w-xs h-auto">
        <polygon points="56,96 98,20 274,96" fill="#6366f1" fillOpacity="0.13" stroke="#4f46e5" strokeWidth="2.3" />
        <line x1="56" y1="96" x2="176" y2="54" stroke="#b83a14" strokeWidth="2" strokeDasharray="4 2" />
        <line x1="71" y1="54" x2="83" y2="60" stroke="#0d9488" strokeWidth="2" />
        <line x1="133" y1="31" x2="139" y2="42" stroke="#0d9488" strokeWidth="2" />
        <text x="95" y="14" fontSize="11.5" fontWeight="800" className="svg-ink">A</text>
        <text x="42" y="102" fontSize="11.5" fontWeight="800" className="svg-ink">B</text>
        <text x="279" y="102" fontSize="11.5" fontWeight="800" className="svg-ink">C</text>
        <text x="181" y="50" fontSize="11" fontWeight="800" fill="#b83a14">D</text>
        <text x="160" y="114" textAnchor="middle" fontSize="9.5" fontWeight="800" className="svg-ink">AB = AD ⇒ ∠ABD = ∠ADB</text>
      </svg>
    </FigBox>
  ),
  'ch9-l1:8': (
    <FigBox caption="উপপাদ্য ৩: ∠ABC > ∠ACB হলে বৃহত্তর কোণের বিপরীত বাহু AC > AB">
      <svg viewBox="0 0 310 116" className="w-full max-w-xs h-auto">
        <polygon points="56,92 102,20 264,92" fill="#0284c7" fillOpacity="0.13" stroke="#0284c7" strokeWidth="2.3" />
        <path d="M84,92 A28,28 0 0 0 70,70" fill="none" stroke="#e11d48" strokeWidth="2" />
        <path d="M236,92 A28,28 0 0 1 242,82" fill="none" stroke="#0d9488" strokeWidth="2" />
        <text x="98" y="14" fontSize="11.5" fontWeight="800" className="svg-ink">A</text>
        <text x="42" y="98" fontSize="11.5" fontWeight="800" className="svg-ink">B</text>
        <text x="269" y="98" fontSize="11.5" fontWeight="800" className="svg-ink">C</text>
        <text x="80" y="82" fontSize="9.5" fontWeight="800" fill="#e11d48">বড় কোণ</text>
        <text x="190" y="48" fontSize="10" fontWeight="800" fill="#e11d48">AC বড়</text>
      </svg>
    </FigBox>
  ),
  'ch9-l1:9': (
    <FigBox caption="উপপাদ্য ৪ (পাঠ ৯.৬): BA বাহুকে D পর্যন্ত বর্ধিত করে AD = AC ⇒ AB + AC > BC">
      <svg viewBox="0 0 330 144" className="w-full max-w-xs h-auto">
        <polygon points="108,66 56,122 268,122" fill="#059669" fillOpacity="0.13" stroke="#059669" strokeWidth="2.3" />
        <line x1="108" y1="66" x2="156" y2="16" stroke="#b83a14" strokeWidth="2.1" />
        <line x1="156" y1="16" x2="268" y2="122" stroke="#b83a14" strokeWidth="2" strokeDasharray="4 2" />
        <text x="94" y="64" fontSize="11.5" fontWeight="800" className="svg-ink">A</text>
        <text x="42" y="128" fontSize="11.5" fontWeight="800" className="svg-ink">B</text>
        <text x="272" y="128" fontSize="11.5" fontWeight="800" className="svg-ink">C</text>
        <text x="158" y="13" fontSize="11.5" fontWeight="800" fill="#b83a14">D</text>
        <text x="160" y="139" textAnchor="middle" fontSize="9.5" fontWeight="800" className="svg-ink">AD = AC ⇒ BD = AB + AC &gt; BC</text>
      </svg>
    </FigBox>
  ),
  'ch9-l2:1': (
    <FigBox caption="সম্পাদ্য ১ (পৃ. ১৩৬–১৩৭): তিনটি বাহু (a, b, c) দিয়ে ধাপে ধাপে ত্রিভুজ অঙ্কন">
      <svg viewBox="0 0 270 250" className="w-full max-w-[260px] h-auto">
        <text x="10" y="14" fontSize="9.5" fontWeight="800" className="svg-ink">প্রদত্ত বাহু:</text>
        <text x="18" y="31" fontSize="10" fontWeight="800" className="svg-ink">a</text>
        <line x1="34" y1="27" x2="184" y2="27" className="svg-stroke-ink" strokeWidth="2.2" />
        <text x="18" y="45" fontSize="10" fontWeight="800" className="svg-ink">b</text>
        <line x1="34" y1="41" x2="138" y2="41" stroke="#0d9488" strokeWidth="2.2" />
        <text x="18" y="59" fontSize="10" fontWeight="800" className="svg-ink">c</text>
        <line x1="34" y1="55" x2="112" y2="55" stroke="#b83a14" strokeWidth="2.2" />

        <text x="10" y="82" fontSize="9.5" fontWeight="800" className="svg-ink">ধাপ ১ (রশ্মি BD থেকে BC = a):</text>
        <line x1="24" y1="100" x2="244" y2="100" className="svg-stroke-ink" strokeWidth="2" />
        <polygon points="244,100 236,96 236,104" className="svg-ink" fill="currentColor" />
        <line x1="38" y1="95" x2="38" y2="105" className="svg-stroke-ink" strokeWidth="2" />
        <line x1="188" y1="95" x2="188" y2="105" className="svg-stroke-ink" strokeWidth="2" />
        <text x="34" y="114" fontSize="10" fontWeight="800" className="svg-ink">B</text>
        <text x="112" y="94" fontSize="10" fontWeight="800" className="svg-ink">a</text>
        <text x="184" y="114" fontSize="10" fontWeight="800" className="svg-ink">C</text>
        <text x="246" y="104" fontSize="10" fontWeight="800" className="svg-ink">D</text>

        <text x="10" y="136" fontSize="9.5" fontWeight="800" className="svg-ink">ধাপ ২–৩ (বৃত্তচাপ ও △ABC):</text>
        <line x1="24" y1="226" x2="244" y2="226" className="svg-stroke-ink" strokeWidth="2" />
        <polygon points="244,226 236,222 236,230" className="svg-ink" fill="currentColor" />
        <polygon points="38,226 106,158 188,226" fill="#0d9488" fillOpacity="0.14" stroke="#0d9488" strokeWidth="2.2" />
        <path d="M 86,162 A 76,76 0 0 1 118,162" fill="none" stroke="#b83a14" strokeWidth="1.6" strokeDasharray="4 2" />
        <path d="M 94,168 A 104,104 0 0 1 124,154" fill="none" stroke="#0284c7" strokeWidth="1.6" strokeDasharray="4 2" />
        <text x="103" y="150" fontSize="10.5" fontWeight="800" className="svg-ink">A</text>
        <text x="34" y="241" fontSize="10" fontWeight="800" className="svg-ink">B</text>
        <text x="112" y="240" fontSize="10" fontWeight="800" className="svg-ink">a</text>
        <text x="64" y="186" fontSize="10" fontWeight="800" fill="#b83a14">c</text>
        <text x="150" y="186" fontSize="10" fontWeight="800" fill="#0d9488">b</text>
        <text x="184" y="241" fontSize="10" fontWeight="800" className="svg-ink">C</text>
        <text x="246" y="230" fontSize="10" fontWeight="800" className="svg-ink">D</text>
      </svg>
    </FigBox>
  ),
  'ch9-l2:2': (
    <FigBox caption="সম্পাদ্য ২ (পৃ. ১৩৮): দুটি বাহু (a, b) ও অন্তর্ভুক্ত কোণ (∠x)">
      <svg viewBox="0 0 270 250" className="w-full max-w-[260px] h-auto">
        <text x="10" y="14" fontSize="9.5" fontWeight="800" className="svg-ink">প্রদত্ত বাহু ও কোণ:</text>
        <text x="18" y="29" fontSize="10" fontWeight="800" className="svg-ink">a</text>
        <line x1="34" y1="25" x2="174" y2="25" className="svg-stroke-ink" strokeWidth="2.2" />
        <text x="18" y="43" fontSize="10" fontWeight="800" className="svg-ink">b</text>
        <line x1="34" y1="39" x2="132" y2="39" stroke="#0284c7" strokeWidth="2.2" />
        <line x1="196" y1="54" x2="248" y2="54" className="svg-stroke-ink" strokeWidth="1.8" />
        <line x1="196" y1="54" x2="226" y2="20" stroke="#b83a14" strokeWidth="1.8" />
        <path d="M214,54 A18,18 0 0 0 208,40" fill="none" stroke="#b83a14" strokeWidth="1.6" />
        <text x="218" y="48" fontSize="9.5" fontWeight="800" fill="#b83a14">x</text>

        <text x="10" y="79" fontSize="9.5" fontWeight="800" className="svg-ink">ধাপ ১ (BC = a):</text>
        <line x1="24" y1="96" x2="244" y2="96" className="svg-stroke-ink" strokeWidth="2" />
        <polygon points="244,96 236,92 236,100" className="svg-ink" fill="currentColor" />
        <text x="34" y="110" fontSize="10" fontWeight="800" className="svg-ink">B</text>
        <text x="110" y="90" fontSize="10" fontWeight="800" className="svg-ink">a</text>
        <text x="184" y="110" fontSize="10" fontWeight="800" className="svg-ink">C</text>
        <text x="246" y="100" fontSize="10" fontWeight="800" className="svg-ink">D</text>

        <text x="10" y="132" fontSize="9.5" fontWeight="800" className="svg-ink">ধাপ ২–৩ (∠CBE = ∠x, BA = b ও △ABC):</text>
        <line x1="24" y1="226" x2="244" y2="226" className="svg-stroke-ink" strokeWidth="2" />
        <polygon points="244,226 236,222 236,230" className="svg-ink" fill="currentColor" />
        <line x1="38" y1="226" x2="132" y2="144" stroke="#0284c7" strokeWidth="1.8" strokeDasharray="4 2" />
        <polygon points="38,226 112,162 188,226" fill="#0284c7" fillOpacity="0.14" stroke="#0284c7" strokeWidth="2.2" />
        <path d="M68,226 A30,30 0 0 0 60,206" fill="none" stroke="#b83a14" strokeWidth="1.8" />
        <text x="72" y="218" fontSize="10" fontWeight="800" fill="#b83a14">x</text>
        <text x="134" y="148" fontSize="9.5" fontWeight="800" fill="#0284c7">E</text>
        <text x="108" y="156" fontSize="10.5" fontWeight="800" className="svg-ink">A</text>
        <text x="66" y="186" fontSize="10" fontWeight="800" fill="#0284c7">b</text>
        <text x="34" y="241" fontSize="10" fontWeight="800" className="svg-ink">B</text>
        <text x="112" y="240" fontSize="10" fontWeight="800" className="svg-ink">a</text>
        <text x="184" y="241" fontSize="10" fontWeight="800" className="svg-ink">C</text>
        <text x="246" y="230" fontSize="10" fontWeight="800" className="svg-ink">D</text>
      </svg>
    </FigBox>
  ),
  'ch9-l2:3': (
    <FigBox caption="সম্পাদ্য ৩ (পৃ. ১৩৮): একটি বাহু (a) ও সংলগ্ন দুটি কোণ (∠x, ∠y)">
      <svg viewBox="0 0 270 225" className="w-full max-w-[260px] h-auto">
        <text x="10" y="14" fontSize="9.5" fontWeight="800" className="svg-ink">প্রদত্ত বাহু ও কোণদ্বয়:</text>
        <text x="18" y="34" fontSize="10" fontWeight="800" className="svg-ink">a</text>
        <line x1="34" y1="30" x2="176" y2="30" className="svg-stroke-ink" strokeWidth="2.2" />
        <line x1="22" y1="74" x2="86" y2="74" className="svg-stroke-ink" strokeWidth="1.8" />
        <line x1="22" y1="74" x2="62" y2="44" stroke="#4f46e5" strokeWidth="1.8" />
        <path d="M44,74 A22,22 0 0 0 39,60" fill="none" stroke="#4f46e5" strokeWidth="1.6" />
        <text x="48" y="68" fontSize="9.5" fontWeight="800" fill="#4f46e5">x</text>
        <line x1="150" y1="74" x2="216" y2="74" className="svg-stroke-ink" strokeWidth="1.8" />
        <line x1="216" y1="74" x2="176" y2="44" stroke="#b83a14" strokeWidth="1.8" />
        <path d="M194,74 A22,22 0 0 1 199,60" fill="none" stroke="#b83a14" strokeWidth="1.6" />
        <text x="181" y="68" fontSize="9.5" fontWeight="800" fill="#b83a14">y</text>

        <text x="10" y="102" fontSize="9.5" fontWeight="800" className="svg-ink">ধাপ ১–২ (রশ্মি BE ও CF ছেদবিন্দু A):</text>
        <line x1="20" y1="200" x2="248" y2="200" className="svg-stroke-ink" strokeWidth="2" />
        <polygon points="248,200 240,196 240,204" className="svg-ink" fill="currentColor" />
        <line x1="36" y1="200" x2="152" y2="112" stroke="#4f46e5" strokeWidth="1.6" strokeDasharray="4 2" />
        <line x1="192" y1="200" x2="96" y2="112" stroke="#b83a14" strokeWidth="1.6" strokeDasharray="4 2" />
        <polygon points="36,200 120,136 192,200" fill="#4f46e5" fillOpacity="0.14" stroke="#4f46e5" strokeWidth="2.2" />
        <text x="118" y="128" fontSize="10.5" fontWeight="800" className="svg-ink">A</text>
        <text x="155" y="116" fontSize="9.5" fontWeight="800" fill="#4f46e5">E</text>
        <text x="86" y="116" fontSize="9.5" fontWeight="800" fill="#b83a14">F</text>
        <text x="64" y="192" fontSize="9.5" fontWeight="800" fill="#4f46e5">x</text>
        <text x="164" y="192" fontSize="9.5" fontWeight="800" fill="#b83a14">y</text>
        <text x="32" y="216" fontSize="10" fontWeight="800" className="svg-ink">B</text>
        <text x="112" y="215" fontSize="10" fontWeight="800" className="svg-ink">a</text>
        <text x="188" y="216" fontSize="10" fontWeight="800" className="svg-ink">C</text>
        <text x="250" y="204" fontSize="10" fontWeight="800" className="svg-ink">D</text>
      </svg>
    </FigBox>
  ),
  'ch9-l2:4': (
    <FigBox caption="সম্পাদ্য ৪ (পৃ. ১৩৯): দুটি কোণ (∠A, ∠B) ও বিপরীত বাহু (a), BA ∥ CE">
      <svg viewBox="0 0 270 210" className="w-full max-w-[260px] h-auto">
        <text x="10" y="14" fontSize="9.5" fontWeight="800" className="svg-ink">প্রদত্ত উপাত্ত: ∠A, ∠B ও বাহু a</text>
        <line x1="20" y1="36" x2="148" y2="36" className="svg-stroke-ink" strokeWidth="2" />
        <text x="82" y="30" fontSize="9.5" fontWeight="800" className="svg-ink">a</text>
        <line x1="170" y1="54" x2="210" y2="54" className="svg-stroke-ink" strokeWidth="1.6" />
        <line x1="170" y1="54" x2="196" y2="24" stroke="#7c3aed" strokeWidth="1.6" />
        <text x="190" y="48" fontSize="9" fontWeight="800" fill="#7c3aed">A</text>
        <line x1="220" y1="54" x2="260" y2="54" className="svg-stroke-ink" strokeWidth="1.6" />
        <line x1="220" y1="54" x2="248" y2="26" stroke="#b83a14" strokeWidth="1.6" />
        <text x="238" y="48" fontSize="9" fontWeight="800" fill="#b83a14">B</text>

        <text x="10" y="80" fontSize="9.5" fontWeight="800" className="svg-ink">BA ∥ CE অঙ্কন ও ছেদবিন্দু A:</text>
        <line x1="20" y1="184" x2="250" y2="184" className="svg-stroke-ink" strokeWidth="2" />
        <polygon points="250,184 242,180 242,188" className="svg-ink" fill="currentColor" />
        <line x1="38" y1="184" x2="128" y2="96" stroke="#b83a14" strokeWidth="1.8" strokeDasharray="4 2" />
        <line x1="172" y1="184" x2="248" y2="110" stroke="#b83a14" strokeWidth="1.8" />
        <line x1="172" y1="184" x2="88" y2="98" stroke="#7c3aed" strokeWidth="1.8" strokeDasharray="4 2" />
        <polygon points="38,184 106,118 172,184" fill="#7c3aed" fillOpacity="0.14" stroke="#7c3aed" strokeWidth="2.2" />
        <text x="130" y="96" fontSize="9.5" fontWeight="800" fill="#b83a14">F</text>
        <text x="248" y="108" fontSize="9.5" fontWeight="800" fill="#b83a14">E</text>
        <text x="80" y="98" fontSize="9.5" fontWeight="800" fill="#7c3aed">G</text>
        <text x="103" y="110" fontSize="10.5" fontWeight="800" className="svg-ink">A</text>
        <text x="58" y="177" fontSize="9.5" fontWeight="800" fill="#b83a14">B</text>
        <text x="190" y="177" fontSize="9.5" fontWeight="800" fill="#b83a14">B</text>
        <text x="158" y="156" fontSize="9.5" fontWeight="800" fill="#7c3aed">A</text>
        <text x="34" y="199" fontSize="10" fontWeight="800" className="svg-ink">B</text>
        <text x="104" y="199" fontSize="10" fontWeight="800" className="svg-ink">a</text>
        <text x="169" y="199" fontSize="10" fontWeight="800" className="svg-ink">C</text>
        <text x="252" y="188" fontSize="10" fontWeight="800" className="svg-ink">D</text>
      </svg>
    </FigBox>
  ),
  'ch9-l2:5': (
    <FigBox caption="সম্পাদ্য ৫ (পৃ. ১৪০): বাহু (b, c) ও ∠B — দুটি ত্রিভুজ △ABC ও △ABC′">
      <svg viewBox="0 0 270 190" className="w-full max-w-[260px] h-auto">
        <text x="10" y="14" fontSize="9.5" fontWeight="800" className="svg-ink">প্রদত্ত বাহু b, c ও ∠B:</text>
        <line x1="30" y1="28" x2="112" y2="28" stroke="#0d9488" strokeWidth="2.2" />
        <text x="16" y="32" fontSize="9.5" fontWeight="800" className="svg-ink">b</text>
        <line x1="30" y1="42" x2="148" y2="42" stroke="#d97706" strokeWidth="2.2" />
        <text x="16" y="46" fontSize="9.5" fontWeight="800" className="svg-ink">c</text>

        <text x="10" y="68" fontSize="9.5" fontWeight="800" className="svg-ink">বৃত্তচাপ BD-কে C ও C′ বিন্দুতে ছেদ করে:</text>
        <line x1="20" y1="162" x2="250" y2="162" className="svg-stroke-ink" strokeWidth="2" />
        <polygon points="250,162 242,158 242,166" className="svg-ink" fill="currentColor" />
        <line x1="36" y1="162" x2="176" y2="78" stroke="#d97706" strokeWidth="1.8" strokeDasharray="4 2" />
        <polygon points="36,162 128,107 96,162" fill="#d97706" fillOpacity="0.16" stroke="#d97706" strokeWidth="2.1" />
        <line x1="128" y1="107" x2="196" y2="162" stroke="#0d9488" strokeWidth="2.1" />
        <path d="M 88,162 A 64,64 0 0 0 202,162" fill="none" stroke="#b83a14" strokeWidth="1.6" strokeDasharray="4 2" />
        <text x="122" y="99" fontSize="10.5" fontWeight="800" className="svg-ink">A</text>
        <text x="179" y="80" fontSize="9.5" fontWeight="800" fill="#d97706">E</text>
        <text x="72" y="130" fontSize="9.5" fontWeight="800" fill="#d97706">c</text>
        <text x="104" y="142" fontSize="9.5" fontWeight="800" fill="#0d9488">b</text>
        <text x="166" y="136" fontSize="9.5" fontWeight="800" fill="#0d9488">b</text>
        <text x="32" y="177" fontSize="10" fontWeight="800" className="svg-ink">B</text>
        <text x="92" y="177" fontSize="10" fontWeight="800" className="svg-ink">C</text>
        <text x="192" y="177" fontSize="10" fontWeight="800" fill="#0d9488">C′</text>
        <text x="252" y="166" fontSize="10" fontWeight="800" className="svg-ink">D</text>
      </svg>
    </FigBox>
  ),
  'ch9-l2:6': (
    <FigBox caption="সম্পাদ্য ৬ (পৃ. ১৪১): সমকোণী ত্রিভুজের অতিভুজ (a) ও অপর বাহু (b)">
      <svg viewBox="0 0 270 198" className="w-full max-w-[260px] h-auto">
        <text x="10" y="14" fontSize="9.5" fontWeight="800" className="svg-ink">প্রদত্ত অতিভুজ a ও বাহু b:</text>
        <text x="16" y="30" fontSize="9.5" fontWeight="800" fill="#e11d48">a</text>
        <line x1="30" y1="26" x2="184" y2="26" stroke="#e11d48" strokeWidth="2.2" />
        <text x="16" y="44" fontSize="9.5" fontWeight="800" className="svg-ink">b</text>
        <line x1="30" y1="40" x2="122" y2="40" className="svg-stroke-ink" strokeWidth="2.2" />

        <text x="10" y="68" fontSize="9.5" fontWeight="800" className="svg-ink">BE ⊥ BC এবং C কেন্দ্র করে a ব্যাসার্ধের বৃত্তচাপ:</text>
        <line x1="26" y1="170" x2="246" y2="170" className="svg-stroke-ink" strokeWidth="2" />
        <polygon points="246,170 238,166 238,174" className="svg-ink" fill="currentColor" />
        <line x1="56" y1="170" x2="56" y2="82" className="svg-stroke-ink" strokeWidth="2" />
        <polygon points="56,170 56,94 176,170" fill="#e11d48" fillOpacity="0.14" stroke="#e11d48" strokeWidth="2.2" />
        <polyline points="56,158 68,158 68,170" fill="none" stroke="#e11d48" strokeWidth="1.8" />
        <path d="M 48,100 A 138,138 0 0 1 68,90" fill="none" stroke="#0d9488" strokeWidth="1.8" strokeDasharray="4 2" />
        <text x="53" y="79" fontSize="9.5" fontWeight="800" className="svg-ink">E</text>
        <text x="42" y="96" fontSize="10.5" fontWeight="800" className="svg-ink">A</text>
        <text x="122" y="122" fontSize="10" fontWeight="800" fill="#e11d48">a</text>
        <text x="52" y="185" fontSize="10" fontWeight="800" className="svg-ink">B</text>
        <text x="114" y="185" fontSize="10" fontWeight="800" className="svg-ink">b</text>
        <text x="172" y="185" fontSize="10" fontWeight="800" className="svg-ink">C</text>
        <text x="248" y="174" fontSize="10" fontWeight="800" className="svg-ink">D</text>
      </svg>
    </FigBox>
  ),
  // Ch 10 & Ch 11 contextual placement
  'ch10-l1:2': LESSON_FIGURES['ch10-l1'],
  'ch10-l3:0': LESSON_FIGURES['ch10-l3'],
  'ch11-l2:2': LESSON_FIGURES['ch11-l2'],
  'ch11-l3:0': LESSON_FIGURES['ch11-l3'],
};

/** Contextual diagrams appearing inside textbook কাজ boxes (matching scanned PDF pages). */
export const KAJ_FIGURES: Record<string, React.ReactNode> = {
  'ch9-l1-k2': (
    <FigBox caption="কাজ ২ (পৃ. ১২৯): অনুরূপ ৩টি ত্রিভুজ একত্রে সাজালে ∠1 + ∠2 + ∠3 = ১টি সরলকোণ (১৮০°)">
      <svg viewBox="0 0 420 118" className="w-full max-w-md h-auto">
        <polygon points="24,62 66,18 118,62" fill="#d97706" fillOpacity="0.16" stroke="#d97706" strokeWidth="2" />
        <text x="65" y="34" fontSize="9.5" fontWeight="800" fill="#4f46e5">1</text>
        <text x="42" y="57" fontSize="9.5" fontWeight="800" fill="#0d9488">2</text>
        <text x="96" y="57" fontSize="9.5" fontWeight="800" fill="#b83a14">3</text>

        <polygon points="154,62 196,18 248,62" fill="#0d9488" fillOpacity="0.16" stroke="#0d9488" strokeWidth="2" />
        <text x="195" y="34" fontSize="9.5" fontWeight="800" fill="#4f46e5">1</text>
        <text x="172" y="57" fontSize="9.5" fontWeight="800" fill="#0d9488">2</text>
        <text x="226" y="57" fontSize="9.5" fontWeight="800" fill="#b83a14">3</text>

        <polygon points="284,62 326,18 378,62" fill="#4f46e5" fillOpacity="0.16" stroke="#4f46e5" strokeWidth="2" />
        <text x="325" y="34" fontSize="9.5" fontWeight="800" fill="#4f46e5">1</text>
        <text x="302" y="57" fontSize="9.5" fontWeight="800" fill="#0d9488">2</text>
        <text x="356" y="57" fontSize="9.5" fontWeight="800" fill="#b83a14">3</text>

        <line x1="78" y1="106" x2="342" y2="106" className="svg-stroke-ink" strokeWidth="2" />
        <polygon points="108,106 160,68 202,106" fill="#0d9488" fillOpacity="0.18" stroke="#0d9488" strokeWidth="1.8" />
        <polygon points="160,68 202,106 254,68" fill="#4f46e5" fillOpacity="0.18" stroke="#4f46e5" strokeWidth="1.8" />
        <polygon points="202,106 254,68 296,106" fill="#d97706" fillOpacity="0.18" stroke="#d97706" strokeWidth="1.8" />
        <text x="202" y="99" textAnchor="middle" fontSize="9" fontWeight="800" className="svg-ink">৩ + ১ + ২ = ১৮০°</text>
      </svg>
    </FigBox>
  ),
};
