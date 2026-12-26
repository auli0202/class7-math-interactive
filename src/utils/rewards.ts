import type { ChapterData } from '../data/types';

export interface RewardStats {
  xp: number;
  streak: number;
  solvedIds: string[];
  readLessonIds: string[];
  doneExampleIds: string[];
  bookmarkedIds: string[];
  todayXp: number;
}

export interface LevelInfo {
  level: number;
  titleBn: string;
  minXp: number;
  nextXp: number;
  progressPct: number;
}

export interface BadgeDef {
  id: string;
  titleBn: string;
  descBn: string;
  icon: string;
  color: string;
  current: number;
  target: number;
  unlocked: boolean;
}

const LEVELS: Array<{ level: number; minXp: number; titleBn: string }> = [
  { level: 1, minXp: 0, titleBn: 'নবীন অভিযাত্রী' },
  { level: 2, minXp: 50, titleBn: 'সংখ্যা শিক্ষার্থী' },
  { level: 3, minXp: 120, titleBn: 'হিসাব শিল্পী' },
  { level: 4, minXp: 220, titleBn: 'বীজগণিত অনুসন্ধানী' },
  { level: 5, minXp: 350, titleBn: 'সমীকরণ যোদ্ধা' },
  { level: 6, minXp: 500, titleBn: 'জ্যামিতি স্থপতি' },
  { level: 7, minXp: 700, titleBn: 'তথ্য বিশ্লেষক' },
  { level: 8, minXp: 950, titleBn: 'গণিত পণ্ডিত' },
  { level: 9, minXp: 1250, titleBn: 'অধ্যায় বিজয়ী' },
  { level: 10, minXp: 1600, titleBn: 'গণিত চ্যাম্পিয়ন' },
];

export const DAILY_GOAL_XP = 30;

export function getLevelInfo(xp: number): LevelInfo {
  let current = LEVELS[0];
  let next = LEVELS[1];
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].minXp) {
      current = LEVELS[i];
      next = LEVELS[i + 1] ?? { level: 11, minXp: LEVELS[i].minXp + 400, titleBn: 'কিংবদন্তি' };
    }
  }
  const span = Math.max(1, next.minXp - current.minXp);
  const progressPct = Math.min(100, Math.round(((xp - current.minXp) / span) * 100));
  return {
    level: current.level,
    titleBn: current.titleBn,
    minXp: current.minXp,
    nextXp: next.minXp,
    progressPct,
  };
}

export function computeBadges(stats: RewardStats, chapters: ChapterData[]): BadgeDef[] {
  const solvedSet = new Set(stats.solvedIds);
  const readSet = new Set(stats.readLessonIds);

  const geoSolved = chapters
    .filter((c) => c.id >= 8 && c.id <= 10)
    .reduce((acc, c) => acc + c.exercises.filter((e) => solvedSet.has(e.id)).length, 0);

  const chaptersCompleted = chapters.filter(
    (c) =>
      c.lessons.length > 0 &&
      c.exercises.length > 0 &&
      c.lessons.every((l) => readSet.has(l.id)) &&
      c.exercises.every((e) => solvedSet.has(e.id))
  ).length;

  const totalActions = stats.solvedIds.length + stats.readLessonIds.length + stats.doneExampleIds.length;

  const defs: Array<Omit<BadgeDef, 'unlocked'>> = [
    {
      id: 'first-step',
      titleBn: 'প্রথম পদক্ষেপ',
      descBn: 'প্রথম যেকোনো ১টি পাঠ, উদাহরণ বা প্রশ্ন সম্পন্ন করো',
      icon: 'Sparkles',
      color: '#0a685e',
      current: Math.min(1, totalActions),
      target: 1,
    },
    {
      id: 'reader-5',
      titleBn: 'পাঠপ্রেমী',
      descBn: '৫টি পাঠ পড়া শেষ হিসেবে মার্ক করো',
      icon: 'BookOpen',
      color: '#0284c7',
      current: Math.min(5, stats.readLessonIds.length),
      target: 5,
    },
    {
      id: 'reader-15',
      titleBn: 'অধ্যবসায়ী পাঠক',
      descBn: '১৫টি পাঠ পড়া শেষ করো',
      icon: 'GraduationCap',
      color: '#1e3a6e',
      current: Math.min(15, stats.readLessonIds.length),
      target: 15,
    },
    {
      id: 'solver-5',
      titleBn: 'সমাধান বীর',
      descBn: '৫টি অনুশীলনী প্রশ্ন সমাধান করো',
      icon: 'CheckCircle2',
      color: '#059669',
      current: Math.min(5, stats.solvedIds.length),
      target: 5,
    },
    {
      id: 'solver-20',
      titleBn: 'অনুশীলনী যোদ্ধা',
      descBn: '২০টি অনুশীলনী প্রশ্ন সমাধান করো',
      icon: 'Target',
      color: '#7c3aed',
      current: Math.min(20, stats.solvedIds.length),
      target: 20,
    },
    {
      id: 'daily-bonus',
      titleBn: 'আজকের লক্ষ্যজয়ী',
      descBn: 'এক দিনে ৩০ XP অর্জন করো',
      icon: 'Flame',
      color: '#ea580c',
      current: Math.min(DAILY_GOAL_XP, stats.todayXp),
      target: DAILY_GOAL_XP,
    },
    {
      id: 'xp-100',
      titleBn: 'শতকের পথে',
      descBn: 'মোট ১০০ XP অর্জন করো',
      icon: 'Star',
      color: '#d97706',
      current: Math.min(100, stats.xp),
      target: 100,
    },
    {
      id: 'xp-300',
      titleBn: 'তারকা শিক্ষার্থী',
      descBn: 'মোট ৩০০ XP অর্জন করো',
      icon: 'Award',
      color: '#b83a14',
      current: Math.min(300, stats.xp),
      target: 300,
    },
    {
      id: 'xp-600',
      titleBn: 'গণিত মায়েস্ত্রো',
      descBn: 'মোট ৬০০ XP অর্জন করো',
      icon: 'Crown',
      color: '#be123c',
      current: Math.min(600, stats.xp),
      target: 600,
    },
    {
      id: 'geo-artist',
      titleBn: 'জ্যামিতি শিল্পী',
      descBn: 'অধ্যায় ৮–১০ থেকে ৫টি প্রশ্ন সমাধান করো',
      icon: 'Triangle',
      color: '#0d9488',
      current: Math.min(5, geoSolved),
      target: 5,
    },
    {
      id: 'chapter-master',
      titleBn: 'অধ্যায় বিজয়ী',
      descBn: 'যেকোনো ১টি সম্পূর্ণ অধ্যায় শেষ করো',
      icon: 'Trophy',
      color: '#ca8a04',
      current: Math.min(1, chaptersCompleted),
      target: 1,
    },
    {
      id: 'streak-3',
      titleBn: 'নিয়মিত চর্চাকারী',
      descBn: 'টানা ৩ দিন পড়াশোনা চালিয়ে যাও',
      icon: 'Zap',
      color: '#9333ea',
      current: Math.min(3, stats.streak),
      target: 3,
    },
  ];

  return defs.map((d) => ({ ...d, unlocked: d.current >= d.target }));
}

export function playRewardChime(enabled: boolean, big = false): void {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = big ? [523.25, 659.25, 783.99, 1046.5] : [587.33, 880];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.11, ctx.currentTime + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.08);
      osc.stop(ctx.currentTime + i * 0.08 + 0.26);
    });
  } catch {
    // ignore audio block errors
  }
}
