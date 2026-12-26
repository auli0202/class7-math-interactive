import React from 'react';

interface RealLifeVisualProps {
  appId?: string;
  chapterId: number;
  appIndex: number;
  color: string;
  categoryBn: string;
}

const SCENES_BY_ID: Record<string, () => React.ReactNode> = {
  // ===== CH 1: মূলদ ও অমূলদ সংখ্যা (5 completely distinct visuals) =====
  'rl1-1': () => (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      <rect x="20" y="10" width="76" height="76" fill="#0f766e" fillOpacity="0.12" stroke="#0f766e" strokeWidth="2.5" />
      {[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => (
        <rect key={`${r}-${c}`} x={22 + c * 18} y={12 + r * 18} width="16" height="16" rx="2" fill={(r + c) % 2 === 0 ? '#0d9488' : '#99f6e4'} stroke="#0f766e" strokeWidth="0.8" />
      )))}
      <text x="190" y="34" textAnchor="middle" fontSize="13" fontWeight="800" className="svg-ink">ঘরের মেঝে ও টাইলস</text>
      <text x="190" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">৪ × ৪ = ১৬টি বর্গ টাইলস</text>
      <text x="190" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="svg-ink">প্রতি সারিতে = √মোট টাইলস</text>
    </svg>
  ),
  'rl1-2': () => (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      <rect x="16" y="10" width="96" height="76" rx="8" fill="#dcfce7" stroke="#15803d" strokeWidth="2" />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
        <g key={`${r}-${c}`} transform={`translate(${28 + c * 22}, ${24 + r * 23})`}>
          <line x1="0" y1="3" x2="0" y2="10" stroke="#713f12" strokeWidth="2.2" />
          <circle cx="0" cy="0" r="6" fill="#16a34a" />
        </g>
      )))}
      <text x="196" y="34" textAnchor="middle" fontSize="13" fontWeight="800" className="svg-ink">আমবাগান ও চারা রোপণ</text>
      <text x="196" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803d">সমদূরত্ব ও সমান সারি</text>
      <text x="196" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="svg-ink">সারি = √(মোট চারা)</text>
    </svg>
  ),
  'rl1-3': () => (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      {/* Bangladesh flag */}
      <line x1="28" y1="12" x2="28" y2="86" className="svg-stroke-ink" strokeWidth="2.5" />
      <rect x="29" y="14" width="36" height="22" fill="#006a4e" />
      <circle cx="46" cy="25" r="6.5" fill="#f42a41" />
      {/* Students in square assembly */}
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
        <g key={`${r}-${c}`} transform={`translate(${86 + c * 18}, ${34 + r * 20})`}>
          <circle cx="0" cy="0" r="4.5" fill="#4f46e5" />
          <rect x="-4" y="5" width="8" height="7" rx="2" fill="#0284c7" />
        </g>
      )))}
      <text x="208" y="34" textAnchor="middle" fontSize="13" fontWeight="800" className="svg-ink">বিদ্যালয় সমাবেশ</text>
      <text x="208" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f46e5">বর্গাকার সারি ও দল</text>
      <text x="208" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="svg-ink">অবশিষ্ট = অতিরিক্ত শিক্ষার্থী</text>
    </svg>
  ),
  'rl1-4': () => (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      <rect x="32" y="16" width="60" height="60" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2.4" />
      <line x1="32" y1="76" x2="92" y2="16" stroke="#e11d48" strokeWidth="3" />
      <polyline points="82,76 82,66 92,66" fill="none" stroke="#4f46e5" strokeWidth="1.8" />
      <text x="62" y="89" textAnchor="middle" fontSize="10" fontWeight="800" className="svg-ink">১ মি.</text>
      <text x="20" y="49" textAnchor="end" fontSize="10" fontWeight="800" className="svg-ink">১</text>
      <text x="58" y="40" textAnchor="middle" fontSize="11" fontWeight="800" fill="#be123c" transform="rotate(-45 58 40)">√২</text>
      <text x="192" y="34" textAnchor="middle" fontSize="13" fontWeight="800" className="svg-ink">কর্ণ পরিমাপে √২</text>
      <text x="192" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#be123c">√২ ≈ ১.৪১৪২ (অমূলদ)</text>
      <text x="192" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="svg-ink">কোণা ঠিক রাখার প্রকৌশল</text>
    </svg>
  ),
  'rl1-5': () => (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      {[0, 1, 2].map((s) => (
        <g key={s} transform={`translate(${24 + s * 30}, ${68})`}>
          {[0, 1, 2, 3].slice(0, s + 2).map((k) => (
            <ellipse key={k} cx="10" cy={-k * 10} rx="12" ry="5" fill="#f59e0b" stroke="#92400e" strokeWidth="1.2" />
          ))}
        </g>
      ))}
      <text x="194" y="34" textAnchor="middle" fontSize="13" fontWeight="800" className="svg-ink">সমিতির চাঁদা ও মজুরি</text>
      <text x="194" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">জন × টাকা = মোট (n²)</text>
      <text x="194" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="svg-ink">√মোট টাকা = সদস্য সংখ্যা</text>
    </svg>
  ),

  // ===== CH 2: সমানুপাত ও লাভ-ক্ষতি =====
  'ch2-app-market': () => (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      <rect x="20" y="20" width="90" height="18" rx="5" fill="#0284c7" />
      <rect x="20" y="46" width="118" height="18" rx="5" fill="#059669" />
      <rect x="110" y="46" width="28" height="18" rx="4" fill="#fbbf24" />
      <text x="65" y="33" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">ক্রয়মূল্য</text>
      <text x="65" y="59" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">বিক্রয়মূল্য</text>
      <text x="124" y="59" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#000">লাভ</text>
      <text x="208" y="38" textAnchor="middle" fontSize="12.5" fontWeight="800" className="svg-ink">বাজারে লাভ-ক্ষতি</text>
      <text x="208" y="58" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#059669">ছাড় ও শতকরা %</text>
    </svg>
  ),
  'ch2-app-partnership': () => (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      <g transform="translate(64,48)">
        <circle r="32" fill="#e2e8f0" />
        <path d="M0,0 L0,-32 A32,32 0 0,1 30,10 Z" fill="#4f46e5" />
        <path d="M0,0 L30,10 A32,32 0 0,1 -25,20 Z" fill="#0d9488" />
        <path d="M0,0 L-25,20 A32,32 0 0,1 0,-32 Z" fill="#f59e0b" />
        <circle r="10" fill="#fff" />
      </g>
      <text x="190" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" className="svg-ink">ব্যবসায় মুনাফা বণ্টন</text>
      <text x="190" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f46e5">মূলধনের অনুপাত ২ : ৩ : ৫</text>
      <text x="190" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="svg-ink">সমানুপাতিক ভাগ</text>
    </svg>
  ),
  'ch2-app-recipe': () => (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      <path d="M30,44 L104,44 L94,76 L40,76 Z" fill="#f59e0b" fillOpacity="0.8" stroke="#92400e" strokeWidth="2.2" />
      <rect x="26" y="38" width="82" height="7" rx="3" fill="#b45309" />
      <path d="M52,32 Q56,22 52,14 M68,32 Q72,22 68,14 M84,32 Q88,22 84,14" fill="none" stroke="#94a3b8" strokeWidth="2" />
      <text x="194" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" className="svg-ink">রান্নার রেসিপি অনুপাত</text>
      <text x="194" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">চাল : ডাল : পানি</text>
      <text x="194" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="svg-ink">সদস্য বাড়লে সমানুপাত</text>
    </svg>
  ),
  'ch2-app-construction': () => (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
        <rect key={`${r}-${c}`} x={22 + c * 28 + (r % 2) * 10} y={24 + r * 18} width="26" height="15" rx="2" fill="#ea580c" stroke="#fff" strokeWidth="1.5" />
      )))}
      <text x="196" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" className="svg-ink">শ্রমিক ও সময় হিসাব</text>
      <text x="196" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ea580c">জন ↑ ⇒ দিন ↓ (ব্যস্ত)</text>
      <text x="196" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="svg-ink">ঐকিক নিয়মে হিসাব</text>
    </svg>
  ),
  'ch2-app-transport': () => (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      <path d="M16,66 Q38,56 60,66 T104,66 T132,66" fill="none" stroke="#0284c7" strokeWidth="3" />
      <polygon points="32,54 108,54 96,65 44,65" fill="#b83a14" />
      <polygon points="68,20 68,52 98,52" fill="#fbbf24" />
      <text x="200" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" className="svg-ink">নৌকা ও স্রোতের বেগ</text>
      <text x="200" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0284c7">অনুকূল: নৌকা + স্রোত</text>
      <text x="200" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="svg-ink">প্রতিকূল: নৌকা − স্রোত</text>
    </svg>
  ),

  // ===== CH 3: পরিমাপ =====
  'ch3-app-1': () => (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      <rect x="20" y="18" width="96" height="58" fill="#86efac" stroke="#15803d" strokeWidth="3" strokeDasharray="6 3" />
      <text x="68" y="50" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#14532d">দ × প্র</text>
      <text x="198" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" className="svg-ink">জমির ক্ষেত্রফল ও বেড়া</text>
      <text x="198" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803d">পরিসীমা = ২(দৈর্ঘ্য+প্রস্থ)</text>
      <text x="198" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="svg-ink">শতক • কাঠা • বর্গমিটার</text>
    </svg>
  ),
  'ch3-app-2': () => (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      <rect x="22" y="16" width="92" height="62" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
        <rect key={`${r}-${c}`} x={26 + c * 21} y={20 + r * 18} width="19" height="16" fill={(r + c) % 2 === 0 ? '#38bdf8' : '#0284c7'} />
      )))}
      <text x="198" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" className="svg-ink">টাইলস ও কার্পেট</text>
      <text x="198" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0284c7">মোট ক্ষেত্রফল ÷ ১ টাইলস</text>
      <text x="198" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="svg-ink">সঠিক সংখ্যা ও খরচ</text>
    </svg>
  ),
  'ch3-app-3': () => (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      <g transform="translate(22,18)">
        <polygon points="0,16 68,16 88,2 20,2" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
        <rect x="0" y="16" width="68" height="46" fill="#0ea5e9" fillOpacity="0.45" stroke="#0284c7" strokeWidth="2" />
        <polygon points="68,16 88,2 88,48 68,62" fill="#0284c7" fillOpacity="0.65" stroke="#0369a1" strokeWidth="2" />
      </g>
      <text x="198" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" className="svg-ink">পানির ট্যাঙ্কি ও লিটার</text>
      <text x="198" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0284c7">১ ঘনমিটার = ১০০০ লি.</text>
      <text x="198" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="svg-ink">আয়তন = দ × প্র × উ</text>
    </svg>
  ),
  'ch3-app-4': () => (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      <polygon points="36,76 92,76 80,32 48,32" fill="#fbbf24" stroke="#92400e" strokeWidth="2.2" />
      <circle cx="64" cy="24" r="9" fill="none" stroke="#92400e" strokeWidth="2.5" />
      <text x="64" y="60" textAnchor="middle" fontSize="11" fontWeight="800" fill="#451a03">১ কেজি</text>
      <text x="196" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" className="svg-ink">কেজি-গ্রাম কেনাকাটা</text>
      <text x="196" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">১ কেজি = ১০০০ গ্রাম</text>
      <text x="196" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="svg-ink">১ কুইন্টাল = ১০০ কেজি</text>
    </svg>
  ),
  'ch3-app-5': () => (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      <line x1="20" y1="62" x2="122" y2="62" className="svg-stroke-ink" strokeWidth="4" />
      <line x1="28" y1="62" x2="114" y2="62" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="8 6" />
      <circle cx="30" cy="40" r="8" fill="#e11d48" />
      <circle cx="110" cy="40" r="8" fill="#059669" />
      <path d="M38,40 L102,40" stroke="#4f46e5" strokeWidth="2.2" strokeDasharray="4 3" />
      <text x="200" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" className="svg-ink">দূরত্ব রূপান্তর</text>
      <text x="200" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f46e5">১ কি.মি. = ১০০০ মি.</text>
      <text x="200" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="svg-ink">১ মাইল ≈ ১.৬১ কি.মি.</text>
    </svg>
  ),
};

// Dynamic crisp unique fallback scene builder for Ch 4–11 ensuring EVERY SINGLE card has its own distinct graphic!
function renderChapterUnique(chapterId: number, idx: number, color: string): React.ReactNode {
  const titles: Record<number, Array<{ h: string; s: string; b: string; icon: 'grid' | 'bars' | 'scale' | 'tri' | 'track' | 'pipe' | 'zoom' | 'wave' | 'ring' | 'box' }>> = {
    4: [
      { h: 'পরিবর্তনশীল ক্ষেত্রফল', s: '(x+a)(x+b)', b: 'x² + (a+b)x + ab', icon: 'grid' },
      { h: 'মোট আয় ও দাম', s: 'মূল্য × পরিমাণ', b: 'প্রতি পিস ব্যয় হিসাব', icon: 'bars' },
      { h: 'ইট ও ব্লক প্যাটার্ন', s: 'n সারি × m কলাম', b: 'মোট ব্যয় মডেলিং', icon: 'box' },
      { h: 'স্প্রেডশিট সূত্র', s: '= (A1+B1)×C1', b: 'স্বয়ংক্রিয় হিসাব', icon: 'scale' },
      { h: 'কার্টন বণ্টন', s: 'মোট ÷ প্রতি কার্টন', b: 'বহুপদী ভাগ প্রয়োগ', icon: 'grid' },
    ],
    5: [
      { h: 'দ্রুত বর্গ ও গুণ', s: '৯৯² = (১০০−১)²', b: '= ৯৮০১ (মুখে মুখে!)', icon: 'box' },
      { h: 'পাড় বা রাস্তার ক্ষেত্রফল', s: 'a² − b²', b: '= (a+b)(a−b)', icon: 'grid' },
      { h: 'বাগানের নকশা বদল', s: '(a+b)²', b: '= a²+2ab+b²', icon: 'ring' },
      { h: 'গ.সা.গু. ও ল.সা.গু.', s: 'সমান দল • সময়সূচি', b: 'বিভাজন ও মিলন', icon: 'bars' },
      { h: 'জামদানি ও টাইলস নকশা', s: 'প্রতিসম বর্গ প্যাটার্ন', b: 'শিল্প ও স্থাপত্য', icon: 'tri' },
    ],
    6: [
      { h: 'গড় গতিবেগ নির্ণয়', s: '২xy / (x+y)', b: 'যাওয়া ও আসার হার', icon: 'wave' },
      { h: 'নল ও চৌবাচ্চা', s: '১/x + ১/y', b: 'একত্রে পূর্ণের সময়', icon: 'pipe' },
      { h: 'সমান্তরাল রোধ', s: '১/R = ১/r₁ + ১/r₂', b: 'বৈদ্যুতিক সার্কিট', icon: 'track' },
      { h: 'দ্রবণের মিশ্রণ', s: 'চিনি / (চিনি+পানি)', b: 'অনুপাত ও ঘনত্ব', icon: 'ring' },
      { h: 'কারখানা উৎপাদন হার', s: 'কাজ ÷ সময়', b: 'ভগ্নাংশের যোগ-বিয়োগ', icon: 'bars' },
    ],
    7: [
      { h: 'বাজেটের অজানা দাম', s: '3x + 20 = 110', b: '⇒ x = ৩০ টাকা', icon: 'scale' },
      { h: 'বয়স নির্ণয়ের ধাঁধা', s: 'x + 25 = 4x', b: 'পারিবারিক সমীকরণ', icon: 'ring' },
      { h: 'মোবাইল ও ডেটা প্যাক', s: 'প্ল্যান A বনাম B', b: 'বিল তুলনা', icon: 'bars' },
      { h: 'ট্রেন ও বাসের সময়', s: 'd = v × t', b: 'দূরত্ব পূর্বাভাস', icon: 'wave' },
      { h: 'GPS স্থানাঙ্ক গ্রিড', s: '(x, y) অবস্থান', b: 'মানচিত্র ও লেখচিত্র', icon: 'grid' },
    ],
    8: [
      { h: 'মেট্রোরেল ট্র্যাক', s: 'সমান্তরাল রেললাইন', b: 'সর্বদা সমান দূরত্ব', icon: 'track' },
      { h: 'খাতার রুল ও প্রিন্ট', s: 'সমান্তরাল রেখাগুচ্ছ', b: 'মুদ্রণ ও ডিজাইন', icon: 'bars' },
      { h: 'জানালার গ্রিল ও গেট', s: 'ছেদক ও অনুরূপ কোণ', b: 'নিরাপদ কাঠামো', icon: 'grid' },
      { h: 'সেতুর সাপোর্ট বিম', s: 'একান্তর কোণ সমান', b: 'ইঞ্জিনিয়ারিং ভারসাম্য', icon: 'tri' },
      { h: 'জেব্রা ক্রসিং ও লেন', s: 'AB ∥ CD ∥ EF', b: 'সড়ক নিরাপত্তা', icon: 'wave' },
    ],
    9: [
      { h: 'টিনের চালের ট্রাস', s: 'সমদ্বিবাহু ত্রিভুজ', b: 'বৃষ্টির পানি গড়ায়', icon: 'tri' },
      { h: 'পদ্মা সেতু ট্রাস ব্রিজ', s: 'দৃঢ়তম ত্রিভুজ ফ্রেম', b: 'ভারী লোড বহন', icon: 'track' },
      { h: 'নৌকার ত্রিভুজ পাল', s: 'বায়ুপ্রবাহ ও দিক', b: 'কোণ ও বল বিভাজন', icon: 'wave' },
      { h: 'জমি জরিপ (ত্রিভুজ)', s: '½ × ভূমি × উচ্চতা', b: 'বাঁকা জমির হিসাব', icon: 'grid' },
      { h: 'সাইকেল ফ্রেম ও টাওয়ার', s: '৩ বাহুতে দৃঢ়তা', b: 'যন্ত্রকৌশল নকশা', icon: 'ring' },
    ],
    10: [
      { h: 'একই মাপের পণ্য', s: 'সর্বসমতা (≅)', b: 'বোতল, বিস্কুট, ইট', icon: 'box' },
      { h: 'মানচিত্র স্কেল মডেল', s: 'সদৃশতা (∼)', b: 'অনুরূপ বাহু সমানুপাতিক', icon: 'grid' },
      { h: 'ছায়া দিয়ে উচ্চতা', s: 'সদৃশ ত্রিভুজ', b: 'গাছ/ভবনের মাপ', icon: 'tri' },
      { h: 'ফটোকপি জুম', s: 'ছোট-বড় অনুরূপ চিত্র', b: 'কোণ অপরিবর্তিত', icon: 'zoom' },
      { h: 'ক্যামেরা ও প্রজেক্টর', s: 'আলোক সদৃশতা', b: 'পর্দায় বড় ছবি', icon: 'ring' },
    ],
    11: [
      { h: 'ক্রিকেট ওভার রান', s: 'স্তম্ভলেখ বিশ্লেষণ', b: 'সর্বোচ্চ ওভার তুলনা', icon: 'bars' },
      { h: 'পরীক্ষার ফলাফল', s: 'গণসংখ্যা নিবেশন', b: 'শ্রেণিভিত্তিক নম্বর', icon: 'grid' },
      { h: 'বৃষ্টিপাত ও তাপমাত্রা', s: 'মাসিক ট্রেন্ড গ্রাফ', b: 'আবহাওয়া পূর্বাভাস', icon: 'wave' },
      { h: 'পারিবারিক বাজেট', s: 'খাতওয়ারি অনুপাত', b: 'আয়-ব্যয় চার্ট', icon: 'ring' },
      { h: 'বিক্রি ও ভিজিটর গ্রাফ', s: 'মাসিক বৃদ্ধি হার', b: 'ডিজিটাল বিশ্লেষণ', icon: 'zoom' },
    ],
  };

  const info = titles[chapterId]?.[idx] ?? { h: 'বাস্তব প্রয়োগ', s: 'গণিত', b: 'দৈনন্দিন ব্যবহার', icon: 'grid' };
  const hues = ['#0d9488', '#4f46e5', '#db2777', '#d97706', '#0284c7'];
  const c2 = hues[(chapterId + idx) % hues.length];

  const drawGraphic = () => {
    switch (info.icon) {
      case 'bars':
        return [24, 44, 34, 58, 42].map((h, i) => (
          <rect key={i} x={18 + i * 18} y={76 - h} width="13" height={h} rx="3" fill={i === 3 ? '#e11d48' : i % 2 === 0 ? color : c2} />
        ));
      case 'tri':
        return (
          <g>
            <polygon points="22,74 62,16 102,74" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="2.8" />
            <line x1="62" y1="16" x2="62" y2="74" stroke={c2} strokeWidth="2" strokeDasharray="4 2" />
          </g>
        );
      case 'track':
        return (
          <g>
            <line x1="16" y1="30" x2="108" y2="30" className="svg-stroke-ink" strokeWidth="3.5" />
            <line x1="16" y1="64" x2="108" y2="64" className="svg-stroke-ink" strokeWidth="3.5" />
            <line x1="34" y1="80" x2="90" y2="14" stroke={color} strokeWidth="3" />
          </g>
        );
      case 'pipe':
        return (
          <g>
            <rect x="24" y="28" width="76" height="46" rx="6" fill={c2} fillOpacity="0.2" stroke={c2} strokeWidth="2.5" />
            <rect x="26" y="48" width="72" height="24" rx="4" fill={color} fillOpacity="0.72" />
            <rect x="14" y="20" width="18" height="10" rx="2" fill={color} />
            <rect x="92" y="20" width="18" height="10" rx="2" fill={c2} />
          </g>
        );
      case 'scale':
        return (
          <g>
            <polygon points="52,78 72,78 62,46" fill="#475569" />
            <line x1="22" y1="46" x2="102" y2="46" stroke={color} strokeWidth="4" strokeLinecap="round" />
            <circle cx="32" cy="34" r="10" fill={c2} />
            <circle cx="92" cy="34" r="10" fill={color} />
          </g>
        );
      case 'ring':
        return (
          <g transform="translate(62,48)">
            <circle r="29" fill="none" stroke={color} strokeWidth="8" strokeOpacity="0.25" />
            <path d="M0,-29 A29,29 0 0,1 27,10" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" />
            <path d="M27,10 A29,29 0 0,1 -20,21" fill="none" stroke={c2} strokeWidth="8" strokeLinecap="round" />
          </g>
        );
      case 'zoom':
        return (
          <g>
            <rect x="20" y="44" width="24" height="28" rx="3" fill={c2} fillOpacity="0.4" stroke={c2} strokeWidth="2.2" />
            <rect x="58" y="18" width="44" height="54" rx="5" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="2.4" />
            <line x1="44" y1="44" x2="58" y2="18" stroke="#e11d48" strokeWidth="1.5" strokeDasharray="3 2" />
          </g>
        );
      case 'wave':
        return (
          <g>
            <path d="M18,64 Q36,22 54,48 T90,32 L106,20" fill="none" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="54" cy="48" r="4.5" fill={c2} />
            <circle cx="90" cy="32" r="4.5" fill="#e11d48" />
          </g>
        );
      case 'box':
        return (
          <g>
            {[0, 1].map((i) => (
              <rect key={i} x={24 + i * 40} y={24} width="32" height="44" rx="5" fill={i === 0 ? color : c2} fillOpacity="0.82" stroke="#fff" strokeWidth="2" />
            ))}
          </g>
        );
      default:
        return [0, 1].map((r) => [0, 1, 2].map((c) => (
          <rect key={`${r}-${c}`} x={22 + c * 27} y={22 + r * 26} width="23" height="22" rx="4" fill={(r + c) % 2 === 0 ? color : c2} fillOpacity="0.78" />
        )));
    }
  };

  return (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      {drawGraphic()}
      <text x="196" y="32" textAnchor="middle" fontSize="12.5" fontWeight="800" className="svg-ink">{info.h}</text>
      <text x="196" y="53" textAnchor="middle" fontSize="11" fontWeight="700" fill={color}>{info.s}</text>
      <text x="196" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="svg-ink">{info.b}</text>
    </svg>
  );
}

export const RealLifeVisual: React.FC<RealLifeVisualProps> = ({ appId, chapterId, appIndex, color, categoryBn }) => {
  const custom = appId ? SCENES_BY_ID[appId] : undefined;
  return (
    <div
      className="mb-3.5 overflow-hidden rounded-2xl border-[1.5px] border-[var(--paper-border)] bg-[var(--paper-subtle)] p-2.5"
      title={categoryBn}
    >
      {custom ? custom() : renderChapterUnique(chapterId, appIndex, color)}
    </div>
  );
};
