import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Home,
  FlaskConical,
  Globe2,
  Trophy,
  Sigma,
  KeyRound,
  Bookmark,
  Search,
  Moon,
  Sun,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  Flame,
  Sparkles,
  Languages,
  ArrowRight,
  Download,
  RotateCcw,
  Type,
  Contrast,
  Award,
  FileText,
  BookOpen,
} from 'lucide-react';
import {
  CHAPTERS,
  TOTAL_EXERCISES,
  TOTAL_FORMULAS,
  TOTAL_LESSONS,
  TOTAL_MCQ,
  TOTAL_REAL_LIFE,
} from './data';
import { ANSWER_KEY } from './data/answerKey';
import { ChapterIcon } from './components/ChapterIcon';
import { ChapterReader } from './components/ChapterReader';
import { LabHost } from './components/labs/LabHost';
import { QuizArena } from './components/QuizArena';
import { MathBlock, MathText } from './components/MathText';
import { ExerciseCard } from './components/ExerciseCard';
import { CommandSearch } from './components/CommandSearch';
import { FloatingTools } from './components/FloatingTools';
import { RealLifeVisual } from './components/RealLifeVisual';
import { RewardsPage, RewardToast } from './components/RewardsSystem';
import { PdfViewer } from './components/PdfViewer';
import { getLevelInfo, playRewardChime } from './utils/rewards';
import { toBnDigits } from './utils/bn';

type ChapterTab = 'lessons' | 'lab' | 'reallife' | 'exercises' | 'formulas' | 'pdf';

type ViewMode =
  | { page: 'home' }
  | { page: 'chapter'; chapterId: number; tab?: ChapterTab }
  | { page: 'labs' }
  | { page: 'reallife' }
  | { page: 'quiz' }
  | { page: 'rewards' }
  | { page: 'pdf' }
  | { page: 'formulas' }
  | { page: 'answerkey' }
  | { page: 'bookmarks' };

const VALID_TABS: ChapterTab[] = ['lessons', 'lab', 'reallife', 'exercises', 'formulas', 'pdf'];
const SCROLL_STORAGE_KEY = 'gonit7_scroll_positions_v1';

function getViewKey(v: ViewMode): string {
  if (v.page === 'chapter') return `chapter:${v.chapterId}:${v.tab ?? 'lessons'}`;
  return v.page;
}

function viewToHash(v: ViewMode): string {
  if (v.page === 'home') return '#/';
  if (v.page === 'chapter') return `#/chapter/${v.chapterId}/${v.tab ?? 'lessons'}`;
  return `#/${v.page}`;
}

function hashToView(rawHash: string): ViewMode {
  const clean = rawHash.replace(/^#\/?/, '').trim();
  if (!clean) return { page: 'home' };
  const parts = clean.split('/');
  if (parts[0] === 'chapter') {
    const chId = Number(parts[1]);
    if (chId >= 1 && chId <= 11) {
      const t = parts[2] as ChapterTab | undefined;
      return { page: 'chapter', chapterId: chId, tab: t && VALID_TABS.includes(t) ? t : 'lessons' };
    }
  }
  const simplePages: Array<Exclude<ViewMode['page'], 'chapter'>> = [
    'home', 'labs', 'reallife', 'quiz', 'rewards', 'pdf', 'formulas', 'answerkey', 'bookmarks',
  ];
  if (simplePages.includes(parts[0] as Exclude<ViewMode['page'], 'chapter'>)) {
    return { page: parts[0] } as ViewMode;
  }
  return { page: 'home' };
}

function loadScrollMap(): Record<string, number> {
  try {
    const raw = sessionStorage.getItem(SCROLL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

type FontPreset = 'hind' | 'noto' | 'serif' | 'baloo';

const FONT_OPTIONS: Array<{ id: FontPreset; label: string; sample: string }> = [
  { id: 'noto', label: 'গণিত সেরা (ডিফল্ট)', sample: 'Inter + Noto BN' },
  { id: 'hind', label: 'আধুনিক স্পষ্ট পাঠ', sample: 'Inter + Hind' },
  { id: 'serif', label: 'সাহিত্যিক ছাপা', sample: 'Tiro Bangla' },
  { id: 'baloo', label: 'মজার ক্লাসরুম', sample: 'Baloo Da 2' },
];

type ReadMode = 'normal' | 'sepia' | 'high';

const READ_MODES: Array<{ id: ReadMode; label: string; desc: string; swatch: string; textCol: string }> = [
  { id: 'sepia', label: 'পড়ার সেরা মোড (চোখের আরাম)', desc: 'হালকা হলুদ কাগজ ও গাঢ় কালি', swatch: '#f3ead3', textCol: '#1a120b' },
  { id: 'high', label: 'হাই কন্ট্রাস্ট (সাদা-কালো)', desc: 'সর্বোচ্চ স্পষ্ট পিসি স্ক্রিন মোড', swatch: '#ffffff', textCol: '#000000' },
  { id: 'normal', label: 'রঙিন মোড (ডিফল্ট)', desc: 'উজ্জ্বল সপ্তম শ্রেণি থিম', swatch: '#eef4ff', textCol: '#3730a3' },
];
interface ProgressState {
  solvedIds: string[];
  readLessonIds: string[];
  doneExampleIds: string[];
  bookmarkedIds: string[];
  notes: Record<number, string>;
  xp: number;
  todayXp: number;
  dailyBonusClaimedDate: string;
  streak: number;
  lastVisit: string;
  soundOn: boolean;
}

const STORAGE_KEY = 'gonit7_interactive_state_v1';

function loadState(): ProgressState {
  const today = new Date().toISOString().slice(0, 10);
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ProgressState>;
      const sameDay = parsed.lastVisit === today;
      const streak = sameDay ? parsed.streak || 1 : (parsed.streak || 0) + 1;
      return {
        solvedIds: parsed.solvedIds ?? [],
        readLessonIds: parsed.readLessonIds ?? [],
        doneExampleIds: parsed.doneExampleIds ?? [],
        bookmarkedIds: parsed.bookmarkedIds ?? [],
        notes: parsed.notes ?? {},
        xp: parsed.xp ?? 0,
        todayXp: sameDay ? parsed.todayXp ?? 0 : 0,
        dailyBonusClaimedDate: parsed.dailyBonusClaimedDate ?? '',
        streak,
        lastVisit: today,
        soundOn: parsed.soundOn ?? true,
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    solvedIds: [],
    readLessonIds: [],
    doneExampleIds: [],
    bookmarkedIds: [],
    notes: {},
    xp: 0,
    todayXp: 0,
    dailyBonusClaimedDate: '',
    streak: 1,
    lastVisit: today,
    soundOn: true,
  };
}

/* Signature Bengal Geometric Alpona / Compass Rose watermark */
const GeometricMandala: React.FC = () => (
  <svg
    viewBox="0 0 260 260"
    className="pointer-events-none select-none hidden sm:block absolute -right-12 -top-10 h-72 w-72 sm:h-80 sm:w-80 opacity-20"
    aria-hidden="true"
  >
    <g stroke="#fde68a" strokeWidth="1.4" fill="none" transform="translate(130,130)">
      <circle r="110" />
      <circle r="92" strokeDasharray="5 4" />
      <circle r="68" />
      <circle r="38" />
      {[0, 30, 60, 90, 120, 150].map((deg) => (
        <rect key={deg} x="-64" y="-64" width="128" height="128" transform={`rotate(${deg})`} strokeOpacity="0.6" />
      ))}
      {[0, 45, 90, 135].map((deg) => (
        <line key={`l${deg}`} x1="-116" y1="0" x2="116" y2="0" transform={`rotate(${deg})`} strokeOpacity="0.5" />
      ))}
      <circle r="6" fill="#fde68a" />
    </g>
  </svg>
);

export function App() {
  const [view, setView] = useState<ViewMode>(() => hashToView(window.location.hash));
  const scrollMapRef = useRef<Record<string, number>>(loadScrollMap());
  const viewKeyRef = useRef<string>(getViewKey(view));
  const pendingScrollYRef = useRef<number | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarHidden, setSidebarHidden] = useState(() => {
    try {
      return localStorage.getItem('gonit7_sidebar_hidden') === '1';
    } catch {
      return false;
    }
  });
  const [mobileChromeHidden, setMobileChromeHidden] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem('gonit7_theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [fontPreset, setFontPreset] = useState<FontPreset>(() => {
    try {
      const saved = localStorage.getItem('gonit7_font_v2') as FontPreset | null;
      return saved && ['hind', 'noto', 'serif', 'baloo'].includes(saved) ? saved : 'noto';
    } catch {
      return 'noto';
    }
  });
  const [readMode, setReadMode] = useState<ReadMode>(() => {
    try {
      const saved = localStorage.getItem('gonit7_contrast') as ReadMode | null;
      return saved && ['normal', 'sepia', 'high'].includes(saved) ? saved : 'normal';
    } catch {
      return 'normal';
    }
  });
  const [readMenuOpen, setReadMenuOpen] = useState(false);
  const [fontMenuOpen, setFontMenuOpen] = useState(false);
  const [showEnglish, setShowEnglish] = useState(true);
  const [fontScale, setFontScale] = useState(17.5);
  const [state, setState] = useState<ProgressState>(loadState);
  const [formulaFilter, setFormulaFilter] = useState<number | 'ALL'>('ALL');
  const [realLifeFilter, setRealLifeFilter] = useState<number | 'ALL'>('ALL');
  const [activeLabChapterId, setActiveLabChapterId] = useState<number>(1);
  const [answerKeyFilter, setAnswerKeyFilter] = useState<number | 'ALL'>('ALL');
  const [toast, setToast] = useState<{ message: string; xp?: number; big?: boolean } | null>(null);

  const showReward = (message: string, xp: number, big = false) => {
    setToast({ message, xp, big });
    playRewardChime(state.soundOn, big);
    window.setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('gonit7_theme', dark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [dark]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font', fontPreset);
    try {
      localStorage.setItem('gonit7_font_v2', fontPreset);
    } catch {
      // ignore
    }
  }, [fontPreset]);

  useEffect(() => {
    document.documentElement.setAttribute('data-contrast', readMode);
    try {
      localStorage.setItem('gonit7_contrast', readMode);
    } catch {
      // ignore
    }
  }, [readMode]);

  useEffect(() => {
    document.documentElement.style.setProperty('--reader-font-size', `${fontScale}px`);
  }, [fontScale]);

  useEffect(() => {
    try {
      localStorage.setItem('gonit7_sidebar_hidden', sidebarHidden ? '1' : '0');
    } catch {
      // ignore
    }
  }, [sidebarHidden]);

  // Persist scroll positions per view & wire native browser Back/Forward history
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    const initView = hashToView(window.location.hash);
    window.history.replaceState({ view: initView }, '', viewToHash(initView));
    const savedInit = scrollMapRef.current[getViewKey(initView)];
    if (typeof savedInit === 'number' && savedInit > 0) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => window.scrollTo({ top: savedInit, behavior: 'auto' }));
      });
    }
  }, []);

  useEffect(() => {
    viewKeyRef.current = getViewKey(view);
    if (pendingScrollYRef.current !== null) {
      const targetY = pendingScrollYRef.current;
      pendingScrollYRef.current = null;
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: targetY, behavior: 'auto' });
        });
      });
    }
  }, [view]);

  useEffect(() => {
    let saveTimer: number | null = null;
    const onScrollSave = () => {
      scrollMapRef.current[viewKeyRef.current] = window.scrollY;
      if (saveTimer === null) {
        saveTimer = window.setTimeout(() => {
          saveTimer = null;
          try {
            sessionStorage.setItem(SCROLL_STORAGE_KEY, JSON.stringify(scrollMapRef.current));
          } catch {
            // ignore
          }
        }, 250);
      }
    };
    const onPopState = (e: PopStateEvent) => {
      scrollMapRef.current[viewKeyRef.current] = window.scrollY;
      const nextView: ViewMode = (e.state && e.state.view) ? e.state.view : hashToView(window.location.hash);
      const nextKey = getViewKey(nextView);
      pendingScrollYRef.current = scrollMapRef.current[nextKey] ?? 0;
      setSidebarOpen(false);
      setView(nextView);
    };
    window.addEventListener('scroll', onScrollSave, { passive: true });
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('scroll', onScrollSave);
      window.removeEventListener('popstate', onPopState);
      if (saveTimer !== null) window.clearTimeout(saveTimer);
    };
  }, []);

  // Auto-hide mobile top/bottom bars while scrolling down for maximum reading space
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        if (window.innerWidth < 1024) {
          if (y > 72 && y - lastY > 12) {
            setMobileChromeHidden(true);
          } else if (lastY - y > 10 || y <= 40) {
            setMobileChromeHidden(false);
          }
        } else {
          setMobileChromeHidden(false);
        }
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background page scroll while mobile/tablet menu drawer is open
  useEffect(() => {
    if (sidebarOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [sidebarOpen]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const solvedSet = useMemo(() => new Set(state.solvedIds), [state.solvedIds]);
  const readLessonSet = useMemo(() => new Set(state.readLessonIds), [state.readLessonIds]);
  const doneExampleSet = useMemo(() => new Set(state.doneExampleIds), [state.doneExampleIds]);
  const bookmarkSet = useMemo(() => new Set(state.bookmarkedIds), [state.bookmarkedIds]);

  const handleToggleLessonRead = (lessonId: string) => {
    setState((prev) => {
      const exists = prev.readLessonIds.includes(lessonId);
      if (!exists) {
        const oldLv = getLevelInfo(prev.xp).level;
        const newLv = getLevelInfo(prev.xp + 5).level;
        if (newLv > oldLv) showReward(`অভিনন্দন! লেভেল ${toBnDigits(newLv)} অর্জন!`, 5, true);
        else showReward('পাঠ পড়া শেষ! দারুণ!', 5);
      }
      return {
        ...prev,
        readLessonIds: exists
          ? prev.readLessonIds.filter((id) => id !== lessonId)
          : [...prev.readLessonIds, lessonId],
        xp: exists ? prev.xp : prev.xp + 5,
        todayXp: exists ? prev.todayXp : prev.todayXp + 5,
      };
    });
  };

  const handleToggleExampleDone = (exampleId: string) => {
    setState((prev) => {
      const exists = prev.doneExampleIds.includes(exampleId);
      if (!exists) showReward('উদাহরণ অনুশীলন সম্পন্ন!', 3);
      return {
        ...prev,
        doneExampleIds: exists
          ? prev.doneExampleIds.filter((id) => id !== exampleId)
          : [...prev.doneExampleIds, exampleId],
        xp: exists ? prev.xp : prev.xp + 3,
        todayXp: exists ? prev.todayXp : prev.todayXp + 3,
      };
    });
  };

  const handleMarkSolved = (problemId: string, correct: boolean) => {
    if (!correct) return;
    setState((prev) => {
      if (prev.solvedIds.includes(problemId)) return prev;
      const oldLv = getLevelInfo(prev.xp).level;
      const newLv = getLevelInfo(prev.xp + 10).level;
      if (newLv > oldLv) showReward(`লেভেল আপ! লেভেল ${toBnDigits(newLv)}!`, 10, true);
      else showReward('সঠিক সমাধান! সাবাশ!', 10);
      return {
        ...prev,
        solvedIds: [...prev.solvedIds, problemId],
        xp: prev.xp + 10,
        todayXp: prev.todayXp + 10,
      };
    });
  };

  const handleAwardXp = (amount: number, solvedProblemId?: string) => {
    setState((prev) => {
      const oldLv = getLevelInfo(prev.xp).level;
      const newLv = getLevelInfo(prev.xp + amount).level;
      if (newLv > oldLv) showReward(`লেভেল আপ! লেভেল ${toBnDigits(newLv)}!`, amount, true);
      else showReward('কুইজ সঠিক উত্তর!', amount);
      return {
        ...prev,
        xp: prev.xp + amount,
        todayXp: prev.todayXp + amount,
        solvedIds:
          solvedProblemId && !prev.solvedIds.includes(solvedProblemId)
            ? [...prev.solvedIds, solvedProblemId]
            : prev.solvedIds,
      };
    });
  };

  const handleClaimDailyBonus = () => {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => {
      if (prev.dailyBonusClaimedDate === today) return prev;
      showReward('আজকের লক্ষ্য পূরণ বোনাস!', 20, true);
      return {
        ...prev,
        xp: prev.xp + 20,
        todayXp: prev.todayXp + 20,
        dailyBonusClaimedDate: today,
      };
    });
  };

  const handleToggleBookmark = (problemId: string) => {
    setState((prev) => ({
      ...prev,
      bookmarkedIds: prev.bookmarkedIds.includes(problemId)
        ? prev.bookmarkedIds.filter((id) => id !== problemId)
        : [...prev.bookmarkedIds, problemId],
    }));
  };

  const handleSaveNote = (chapterId: number, note: string) => {
    setState((prev) => ({ ...prev, notes: { ...prev.notes, [chapterId]: note } }));
  };

  const navigateTo = useCallback((nextView: ViewMode, restoreSaved = true) => {
    const currentKey = viewKeyRef.current;
    scrollMapRef.current[currentKey] = window.scrollY;
    try {
      sessionStorage.setItem(SCROLL_STORAGE_KEY, JSON.stringify(scrollMapRef.current));
    } catch {
      // ignore
    }
    const nextKey = getViewKey(nextView);
    const savedY = restoreSaved ? (scrollMapRef.current[nextKey] ?? 0) : 0;
    pendingScrollYRef.current = savedY;
    if (nextKey !== currentKey) {
      window.history.pushState({ view: nextView }, '', viewToHash(nextView));
    }
    setView(nextView);
    setSidebarOpen(false);
  }, []);

  const goChapter = (chapterId: number, tab: ChapterTab = 'lessons') => {
    navigateTo({ page: 'chapter', chapterId, tab }, true);
  };

  const goPage = (page: ViewMode['page']) => {
    navigateTo({ page } as ViewMode, true);
  };

  const exportProgress = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'gonit7-progress-backup.json';
    a.click();
  };

  const totalAllItems = TOTAL_EXERCISES + TOTAL_LESSONS;
  const doneAllItems = state.solvedIds.length + state.readLessonIds.length;
  const overallPct = totalAllItems > 0 ? Math.round((doneAllItems / totalAllItems) * 100) : 0;

  const bookmarkedProblems = useMemo(() => {
    return CHAPTERS.flatMap((c) =>
      c.exercises.filter((e) => bookmarkSet.has(e.id)).map((e) => ({ chapter: c, problem: e }))
    );
  }, [bookmarkSet]);

  const activeChapter =
    view.page === 'chapter' ? CHAPTERS.find((c) => c.id === view.chapterId) ?? CHAPTERS[0] : null;

  const activeLabChapter = CHAPTERS.find((c) => c.id === activeLabChapterId) ?? CHAPTERS[0];

  const levelInfo = getLevelInfo(state.xp);
  const badgeTitle = `লেভেল ${toBnDigits(levelInfo.level)} • ${levelInfo.titleBn}`;
  const todayStr = new Date().toISOString().slice(0, 10);
  const dailyBonusClaimed = state.dailyBonusClaimedDate === todayStr;

  return (
    <div className="min-h-screen overflow-x-clip atelier-bg text-ink">
      {/* Top Navbar — ultra-minimal h-11 on mobile for maximum reading space, auto-hides on scroll-down */}
      <header
        className={`fixed top-0 inset-x-0 z-40 h-11 sm:h-16 border-b sm:border-b-2 border-[var(--paper-border)] bg-[var(--paper-surface)]/98 backdrop-blur-md transition-transform duration-200 no-print lg:translate-y-0 ${
          mobileChromeHidden && !sidebarOpen ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="h-[3px] sm:h-1 w-full rainbow-stripe" aria-hidden="true" />
        <div className="flex h-[calc(2.75rem-3px)] sm:h-[calc(4rem-4px)] items-center justify-between gap-1.5 sm:gap-2.5 px-2 sm:px-5 lg:px-6">
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              onClick={() => setSidebarOpen((v) => !v)}
              className="rounded-lg border border-[var(--paper-border)] p-1 sm:p-2 text-ink hover:bg-[var(--paper-subtle)] lg:hidden cursor-pointer"
              aria-label="মেনু"
            >
              {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setSidebarHidden((v) => !v)}
              className="hidden lg:inline-flex items-center justify-center rounded-xl border-[1.5px] border-[var(--paper-border)] bg-[var(--paper-subtle)] p-2 text-ink hover:border-ink cursor-pointer transition"
              aria-label={sidebarHidden ? 'সাইডবার দেখাও' : 'সাইডবার লুকাও'}
              title={sidebarHidden ? 'সাইডবার দেখাও' : 'সাইডবার লুকাও'}
            >
              {sidebarHidden ? <PanelLeftOpen className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}
            </button>
            <button onClick={() => goPage('home')} className="flex items-center gap-2 text-left cursor-pointer">
              <div
                className="flex h-7 w-7 sm:h-10 sm:w-10 items-center justify-center rounded-lg sm:rounded-2xl border-[1.5px] sm:border-2 border-[#141e30] serif-numeral text-sm sm:text-xl font-bold text-white shadow-[1px_1px_0px_#141e30] sm:shadow-[2px_2px_0px_#141e30] dark:border-amber-300"
                style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #ec4899 55%, #f59e0b 100%)' }}
              >
                ৭
              </div>
              <div className="hidden sm:block leading-tight">
                <div className="text-sm font-extrabold font-display text-ink">গণিত ৭ — রঙিন অভিযাত্রা</div>
                <div className="text-[11px] font-bold text-indigo-700 dark:text-sky-300">
                  NCTB সপ্তম শ্রেণি (২০২৬)
                </div>
              </div>
            </button>
          </div>

          <button
            onClick={() => setSearchOpen(true)}
            className="flex min-w-0 flex-1 max-w-sm items-center gap-1.5 sm:gap-2 rounded-full sm:rounded-xl border sm:border-[1.5px] border-[var(--paper-border)] bg-[var(--paper-subtle)] px-2.5 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm font-medium text-ink-2 hover:border-ink cursor-pointer"
          >
            <Search className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#0a685e] dark:text-teal-300" />
            <span className="truncate">খুঁজো...</span>
            <kbd className="ml-auto hidden md:inline rounded-md border border-[var(--paper-border)] bg-[var(--paper-surface)] px-1.5 py-0.5 text-[10px] font-bold text-ink">
              Ctrl K
            </kbd>
          </button>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {/* Clickable XP & Streak Pill */}
            <button
              onClick={() => goPage('rewards')}
              className="hidden xl:flex items-center gap-2 rounded-xl border-[1.5px] border-amber-500 bg-amber-50 px-3 py-1.5 text-xs font-extrabold text-amber-950 hover:bg-amber-100 dark:border-amber-400 dark:bg-amber-950/60 dark:text-amber-200 cursor-pointer transition"
              title="তোমার পুরস্কার ও ব্যাজ দেখো"
            >
              <Flame className="h-3.5 w-3.5 text-[#b83a14] dark:text-orange-400" />
              <span>{toBnDigits(state.streak)} দিন</span>
              <span className="text-amber-600">|</span>
              <Sparkles className="h-3.5 w-3.5 text-amber-600 dark:text-amber-300" />
              <span>{toBnDigits(state.xp)} XP</span>
            </button>

            {/* Font Picker Dropdown */}
            <div className="relative">
              <button
                onClick={() => setFontMenuOpen((v) => !v)}
                className="inline-flex items-center gap-1 rounded-xl border-[1.5px] border-[var(--paper-border)] bg-[var(--paper-subtle)] px-2.5 py-2 text-xs font-bold text-ink hover:border-ink cursor-pointer"
                title="বাংলা ফন্ট পরিবর্তন করো"
              >
                <Type className="h-4 w-4 text-[#b83a14] dark:text-orange-300" />
                <span className="hidden md:inline">ফন্ট</span>
              </button>
              {fontMenuOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 rounded-2xl border-2 border-[var(--ink-primary)] bg-[var(--paper-surface)] p-2 shadow-[4px_4px_0px_var(--ink-primary)] z-50 dark:border-teal-400 dark:shadow-[4px_4px_0px_#0d9488]"
                  onMouseLeave={() => setFontMenuOpen(false)}
                >
                  <div className="px-2.5 py-1 text-[11px] font-extrabold text-ink-muted">বাংলা ফন্ট নির্বাচন করো:</div>
                  {FONT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => {
                        setFontPreset(opt.id);
                        setFontMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-bold transition cursor-pointer ${
                        fontPreset === opt.id
                          ? 'bg-[#0a685e] text-white'
                          : 'text-ink hover:bg-[var(--paper-subtle)]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="text-[10px] opacity-85">{opt.sample.split(' ')[0]}</span>
                    </button>
                  ))}
                  <div className="mt-1.5 flex items-center justify-between border-t border-[var(--paper-border)] px-2 pt-2">
                    <span className="text-[11px] font-bold text-ink-muted">অক্ষরের মাপ:</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setFontScale((s) => Math.max(14, s - 1))}
                        className="rounded-lg border border-[var(--paper-border)] px-2 py-0.5 text-xs font-bold text-ink hover:bg-[var(--paper-subtle)] cursor-pointer"
                      >
                        অ-
                      </button>
                      <span className="text-[11px] font-bold px-1">{toBnDigits(Math.round(fontScale))}</span>
                      <button
                        onClick={() => setFontScale((s) => Math.min(21, s + 1))}
                        className="rounded-lg border border-[var(--paper-border)] px-2 py-0.5 text-xs font-bold text-ink hover:bg-[var(--paper-subtle)] cursor-pointer"
                      >
                        অ+
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Best Reading & Contrast Mode Picker */}
            <div className="relative">
              <button
                onClick={() => {
                  setReadMenuOpen((v) => !v);
                  setFontMenuOpen(false);
                }}
                className={`inline-flex items-center gap-1 rounded-xl border-[1.5px] px-2.5 py-2 text-xs font-bold transition cursor-pointer ${
                  readMode !== 'normal'
                    ? 'border-[#141e30] bg-[#141e30] text-white dark:border-amber-300 dark:bg-amber-300 dark:text-slate-950'
                    : 'border-[var(--paper-border)] bg-[var(--paper-subtle)] text-ink hover:border-ink'
                }`}
                title="পড়ার ও কন্ট্রাস্ট মোড বেছে নাও"
              >
                <Contrast className="h-4 w-4" />
                <span className="hidden lg:inline">
                  {readMode === 'sepia' ? 'পড়ার মোড' : readMode === 'high' ? 'হাই কন্ট্রাস্ট' : 'কন্ট্রাস্ট'}
                </span>
              </button>
              {readMenuOpen && (
                <div
                  className="absolute right-0 mt-2 w-64 rounded-2xl border-2 border-[var(--ink-primary)] bg-[var(--paper-surface)] p-2 shadow-[4px_4px_0px_var(--ink-primary)] z-50 dark:border-teal-400"
                  onMouseLeave={() => setReadMenuOpen(false)}
                >
                  <div className="px-2.5 py-1 text-[11px] font-extrabold text-ink-muted">পড়ার ও কন্ট্রাস্ট মোড:</div>
                  {READ_MODES.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => {
                        setDark(false);
                        setReadMode(m.id);
                        setReadMenuOpen(false);
                      }}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition cursor-pointer ${
                        !dark && readMode === m.id
                          ? 'bg-[#0d9488] text-white'
                          : 'text-ink hover:bg-[var(--paper-subtle)]'
                      }`}
                    >
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-slate-700 text-xs font-extrabold"
                        style={{ backgroundColor: m.swatch, color: m.textCol }}
                      >
                        অ
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold truncate">{m.label}</div>
                        <div className="text-[10px] opacity-85 truncate">{m.desc}</div>
                      </div>
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      setDark(true);
                      setReadMode('normal');
                      setReadMenuOpen(false);
                    }}
                    className={`mt-1 flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition cursor-pointer ${
                      dark
                        ? 'bg-[#0d9488] text-white'
                        : 'text-ink hover:bg-[var(--paper-subtle)]'
                    }`}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-slate-400 bg-[#090e1f] text-xs font-extrabold text-white">
                      অ
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold truncate">রাতের ডার্ক মোড</div>
                      <div className="text-[10px] opacity-85 truncate">কম আলোতে আরামদায়ক পড়া</div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => setShowEnglish((v) => !v)}
              className={`hidden sm:inline-flex rounded-xl border-[1.5px] px-2.5 py-2 text-xs font-bold transition cursor-pointer ${
                showEnglish
                  ? 'border-[#1e3a6e] bg-[#1e3a6e] text-white dark:border-sky-300 dark:bg-sky-300 dark:text-slate-950'
                  : 'border-[var(--paper-border)] bg-[var(--paper-subtle)] text-ink'
              }`}
              title="ইংরেজি টার্ম দেখাও/লুকাও"
            >
              <Languages className="h-4 w-4" />
            </button>

            <button
              onClick={() => setDark((d) => !d)}
              className="rounded-xl border-[1.5px] border-[var(--paper-border)] bg-[var(--paper-subtle)] p-2 text-ink hover:border-ink cursor-pointer"
              aria-label="থিম পরিবর্তন"
              title="হালকা / অন্ধকার মোড"
            >
              {dark ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-[#1e3a6e]" />}
            </button>
          </div>
        </div>
      </header>

      <div className="pt-11 sm:pt-16 flex min-h-screen">
        {/* Mobile/Tablet Backdrop Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 top-11 sm:top-16 z-30 bg-slate-950/50 backdrop-blur-[1px] lg:hidden no-print"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Sidebar — independently scrollable & collapsible on all screen sizes */}
        <aside
          className={`fixed bottom-0 left-0 top-11 sm:top-16 z-40 w-[min(82vw,288px)] sm:w-72 shrink-0 overflow-y-auto overscroll-contain border-r-2 border-[var(--paper-border)] bg-[var(--paper-surface)] p-4 pb-20 lg:pb-6 transition-transform duration-200 no-print ${
            sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
          } ${sidebarHidden ? 'lg:-translate-x-full' : 'lg:translate-x-0'}`}
        >
          <nav className="space-y-1">
            {[
              { id: 'home', label: 'হোম ড্যাশবোর্ড', icon: Home },
              { id: 'labs', label: 'সব গণিত ল্যাব (১১টি)', icon: FlaskConical },
              { id: 'reallife', label: 'বাস্তব জীবনে গণিত', icon: Globe2 },
              { id: 'quiz', label: 'কুইজ অ্যারেনা (MCQ)', icon: Trophy },
              { id: 'rewards', label: 'পুরস্কার ও ব্যাজ', icon: Award },
              { id: 'pdf', label: 'মূল PDF বই (১৮১ পৃষ্ঠা)', icon: FileText },
              { id: 'formulas', label: 'সূত্রকোষ (Cheat-Sheet)', icon: Sigma },
              { id: 'answerkey', label: 'উত্তরমালা (বইয়ের)', icon: KeyRound },
              { id: 'bookmarks', label: `বুকমার্ক (${toBnDigits(state.bookmarkedIds.length)})`, icon: Bookmark },
            ].map((item) => {
              const Icon = item.icon;
              const active = view.page === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => goPage(item.id as ViewMode['page'])}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-bold transition cursor-pointer ${
                    active
                      ? 'bg-[#0a685e] text-white shadow-[2px_2px_0px_#141e30] dark:bg-teal-400 dark:text-slate-950 dark:shadow-[2px_2px_0px_#0d9488]'
                      : 'text-ink-2 hover:bg-[var(--paper-subtle)] hover:text-ink'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="my-4 border-t-2 border-dashed border-[var(--paper-border)]" />

          <div className="mb-2 flex items-center justify-between px-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-ink-muted">
              ১১টি অধ্যায়
            </span>
            <span className="text-xs font-extrabold text-[#0a685e] dark:text-teal-300">
              {toBnDigits(overallPct)}%
            </span>
          </div>

          <div className="space-y-1">
            {CHAPTERS.map((c) => {
              const doneEx = c.exercises.filter((e) => solvedSet.has(e.id)).length;
              const doneL = c.lessons.filter((l) => readLessonSet.has(l.id)).length;
              const tot = c.exercises.length + c.lessons.length;
              const p = tot ? Math.round(((doneEx + doneL) / tot) * 100) : 0;
              const active = view.page === 'chapter' && view.chapterId === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => goChapter(c.id, 'lessons')}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition cursor-pointer ${
                    active
                      ? 'border-[1.5px] border-[var(--ink-primary)] bg-[var(--paper-subtle)] text-ink'
                      : 'text-ink-2 hover:bg-[var(--paper-subtle)] hover:text-ink'
                  }`}
                >
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white font-bold shadow-sm serif-numeral text-sm"
                    style={{ backgroundColor: c.color }}
                  >
                    {toBnDigits(String(c.id).padStart(2, '0'))}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-bold">{c.titleBn}</div>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-300/80 dark:bg-slate-700">
                        <div className="h-full rounded-full" style={{ width: `${p}%`, backgroundColor: c.color }} />
                      </div>
                      <span className="text-[10px] font-extrabold text-ink-muted">{toBnDigits(p)}%</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-2xl border-[1.5px] border-[var(--paper-border)] bg-[var(--paper-subtle)] p-3 text-xs space-y-2">
            <div className="font-extrabold text-ink">পদবি: {badgeTitle}</div>
            <div className="flex gap-1.5">
              <button
                onClick={exportProgress}
                className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-surface)] py-1.5 font-bold text-ink hover:border-ink cursor-pointer"
              >
                <Download className="h-3 w-3" /> ব্যাকআপ
              </button>
              <button
                onClick={() => {
                  if (confirm('তোমার সব অগ্রগতি ও নোট মুছে ফেলতে চাও?')) {
                    setState({
                      solvedIds: [],
                      readLessonIds: [],
                      doneExampleIds: [],
                      bookmarkedIds: [],
                      notes: {},
                      xp: 0,
                      todayXp: 0,
                      dailyBonusClaimedDate: '',
                      streak: 1,
                      lastVisit: new Date().toISOString().slice(0, 10),
                      soundOn: true,
                    });
                  }
                }}
                className="inline-flex items-center justify-center rounded-lg border border-rose-300 bg-rose-50 px-2.5 py-1.5 text-rose-800 hover:bg-rose-100 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-200 cursor-pointer"
                title="রিসেট"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className={`flex-1 min-w-0 w-full transition-[padding] duration-200 ${sidebarHidden ? 'lg:pl-0' : 'lg:pl-72'}`}>
          <div
            className={`max-w-6xl mx-auto w-full pb-24 lg:pb-24 ${
              view.page === 'chapter'
                ? 'px-0 pt-0 sm:p-6 lg:p-8'
                : 'p-2.5 sm:p-6 lg:p-8'
            }`}
          >
          {/* HOME DASHBOARD */}
          {view.page === 'home' && (
            <div className="space-y-6 sm:space-y-8 pb-10">
              {/* Vibrant Class 7 Hero Banner */}
              <section
                className="relative overflow-hidden rounded-2xl sm:rounded-3xl border-2 border-[#1e1b4b] bg-[#312e81] p-5 sm:p-10 text-white shadow-[4px_4px_0px_#1e1b4b] sm:shadow-[6px_6px_0px_#1e1b4b] dark:border-sky-400 dark:shadow-[4px_4px_0px_#0284c7]"
                style={{
                  backgroundColor: '#312e81',
                  backgroundImage: 'linear-gradient(125deg, #3730a3 0%, #0284c7 48%, #059669 100%)',
                }}
              >
                <div className="pointer-events-none absolute inset-0 math-grid-bg" aria-hidden="true" />
                <GeometricMandala />
                <div className="relative z-10 max-w-3xl space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full border-2 border-amber-300 bg-amber-400/25 px-3.5 py-1 text-xs font-extrabold text-amber-100">
                    <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                    সপ্তম শ্রেণির রঙিন গণিত অভিযাত্রা • NCTB ২০২৬
                  </div>
                  <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-display leading-[1.3] text-white drop-shadow-sm">
                    সপ্তম শ্রেণির সম্পূর্ণ গণিত বই, এখন মজার ও ইন্টারঅ্যাক্টিভ!
                  </h1>
                  <p className="text-sm sm:text-base font-medium text-sky-50 max-w-2xl leading-relaxed">
                    ১১টি রঙিন অধ্যায়, ১১টি লাইভ ভিজ্যুয়াল ম্যাথ ল্যাব, বাস্তব জীবনের ৫৫টি মজার উদাহরণ, পুরস্কার ও ব্যাজ, এবং মূল ১৮১ পৃষ্ঠার PDF — সব এক জায়গায়!
                  </p>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5 sm:gap-3 pt-2">
                    <button
                      onClick={() => goChapter(1, 'lessons')}
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl border-2 border-[#141e30] bg-white px-5 py-3 text-sm font-extrabold text-[#141e30] shadow-[3px_3px_0px_#fbbf24] hover:-translate-y-0.5 transition cursor-pointer"
                    >
                      পড়া শুরু করো <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => goPage('labs')}
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl border-2 border-white/70 bg-[#14233d]/60 px-5 py-3 text-sm font-extrabold text-white hover:bg-[#14233d]/90 transition cursor-pointer"
                    >
                      <FlaskConical className="h-4 w-4 text-amber-300" /> ইন্টারঅ্যাক্টিভ ল্যাব
                    </button>
                    <button
                      onClick={() => goPage('reallife')}
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl border-2 border-[#141e30] bg-amber-400 px-5 py-3 text-sm font-extrabold text-[#141e30] shadow-[3px_3px_0px_#141e30] hover:bg-amber-300 transition cursor-pointer"
                    >
                      <Globe2 className="h-4 w-4" /> বাস্তব জীবনে গণিত
                    </button>
                  </div>
                </div>
              </section>

              {/* Colorful Rainbow Stats Strip — compact 3x2 grid on phones */}
              <section className="grid grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
                {[
                  { label: 'অধ্যায়', val: toBnDigits(11), accent: '#0d9488', bg: 'bg-teal-50 dark:bg-teal-950/50', bd: 'border-teal-400' },
                  { label: 'মোট পাঠ', val: toBnDigits(TOTAL_LESSONS), accent: '#4f46e5', bg: 'bg-indigo-50 dark:bg-indigo-950/50', bd: 'border-indigo-400' },
                  { label: 'প্রশ্ন', val: toBnDigits(TOTAL_EXERCISES), accent: '#059669', bg: 'bg-emerald-50 dark:bg-emerald-950/50', bd: 'border-emerald-400' },
                  { label: 'কুইজ', val: toBnDigits(TOTAL_MCQ), accent: '#9333ea', bg: 'bg-purple-50 dark:bg-purple-950/50', bd: 'border-purple-400' },
                  { label: 'সূত্রাবলি', val: toBnDigits(TOTAL_FORMULAS), accent: '#ea580c', bg: 'bg-orange-50 dark:bg-orange-950/50', bd: 'border-orange-400' },
                  { label: 'বাস্তব প্রয়োগ', val: toBnDigits(TOTAL_REAL_LIFE), accent: '#e11d48', bg: 'bg-rose-50 dark:bg-rose-950/50', bd: 'border-rose-400' },
                ].map((s) => (
                  <div key={s.label} className={`rounded-2xl border-2 px-2 py-3 sm:p-4 text-center shadow-sm transition hover:-translate-y-0.5 ${s.bg} ${s.bd}`}>
                    <div
                      className="serif-numeral text-2xl sm:text-3xl font-extrabold leading-none"
                      style={{ color: dark ? '#fde68a' : s.accent }}
                    >
                      {s.val}
                    </div>
                    <div className="mt-1 text-[11px] sm:text-xs font-extrabold text-ink">{s.label}</div>
                  </div>
                ))}
              </section>

              {/* Signature Chapter Shelf Grid */}
              <section className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-[var(--paper-border)] pb-3">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-ink">
                      সকল অধ্যায় (সূচিপত্র)
                    </h2>
                    <p className="text-sm font-medium text-ink-muted">
                      যেকোনো অধ্যায়ের পাঠ, ল্যাব, বাস্তব প্রয়োগ বা অনুশীলনীতে সরাসরি যাও:
                    </p>
                  </div>
                  <div className="rounded-xl border-[1.5px] border-[#0a685e] bg-[#0a685e]/10 px-3 py-1.5 text-xs font-extrabold text-[#0a685e] dark:border-teal-400 dark:bg-teal-950/60 dark:text-teal-200">
                    মোট অগ্রগতি: {toBnDigits(doneAllItems)} / {toBnDigits(totalAllItems)} ({toBnDigits(overallPct)}%)
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {CHAPTERS.map((c) => {
                    const doneEx = c.exercises.filter((e) => solvedSet.has(e.id)).length;
                    const doneL = c.lessons.filter((l) => readLessonSet.has(l.id)).length;
                    const tot = c.exercises.length + c.lessons.length;
                    const p = tot ? Math.round(((doneEx + doneL) / tot) * 100) : 0;
                    return (
                      <article
                        key={c.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => goChapter(c.id, 'lessons')}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            goChapter(c.id, 'lessons');
                          }
                        }}
                        className="atelier-card atelier-card-hover relative flex flex-col overflow-hidden rounded-3xl p-5 cursor-pointer"
                        style={{ borderTopWidth: '5px', borderTopColor: c.color }}
                      >
                        {/* Book Spine Tint Glow */}
                        <div className="absolute right-0 top-0 h-20 w-20 rounded-bl-full opacity-12 pointer-events-none" style={{ backgroundColor: c.color }} />

                        <div className="pl-2 flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span
                              className="serif-numeral text-4xl font-bold leading-none opacity-95"
                              style={{ color: dark ? '#f8fafc' : c.color }}
                            >
                              {toBnDigits(String(c.id).padStart(2, '0'))}
                            </span>
                            <div
                              className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm"
                              style={{ backgroundColor: c.color }}
                            >
                              <ChapterIcon name={c.icon} className="h-4.5 w-4.5" />
                            </div>
                          </div>
                          <span className="rounded-lg border border-[var(--paper-border)] bg-[var(--paper-subtle)] px-2.5 py-0.5 text-[11px] font-bold text-ink-2">
                            পৃষ্ঠা {c.pageRangeBn}
                          </span>
                        </div>

                        <div className="pl-2 mt-3">
                          <div className="text-xs font-bold text-ink-muted">{c.chapterLabelBn}</div>
                          <h3 className="text-lg font-extrabold font-display text-ink leading-snug">
                            {c.titleBn}
                          </h3>
                          {showEnglish && <div className="text-xs font-medium text-ink-muted">{c.titleEn}</div>}
                        </div>

                        <p className="pl-2 mt-2 line-clamp-2 text-xs font-medium text-ink-2 flex-1">
                          {c.overviewBn}
                        </p>

                        <div className="pl-2 mt-4">
                          <div className="flex justify-between text-[11px] font-bold text-ink-2 mb-1">
                            <span>পাঠ {toBnDigits(doneL)}/{toBnDigits(c.lessons.length)} • অনু. {toBnDigits(doneEx)}/{toBnDigits(c.exercises.length)}</span>
                            <span>{toBnDigits(p)}%</span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                            <div className="h-full rounded-full transition-all" style={{ width: `${p}%`, backgroundColor: c.color }} />
                          </div>
                        </div>

                        <div className="pl-2 mt-4 grid grid-cols-3 gap-1.5 text-xs font-extrabold">
                          <button
                            onClick={(e) => { e.stopPropagation(); goChapter(c.id, 'lessons'); }}
                            className="rounded-xl border border-[var(--paper-border)] bg-[var(--paper-subtle)] py-2.5 text-ink hover:bg-[#141e30] hover:text-white dark:hover:bg-teal-400 dark:hover:text-slate-950 transition cursor-pointer"
                          >
                            পাঠ
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); goChapter(c.id, 'exercises'); }}
                            className="rounded-xl border border-indigo-400 bg-indigo-50 py-2.5 text-indigo-900 hover:bg-indigo-700 hover:text-white dark:border-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-200 transition cursor-pointer"
                          >
                            অনুশীলনী
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); goChapter(c.id, 'reallife'); }}
                            className="rounded-xl border border-emerald-400 bg-emerald-50 py-2.5 text-emerald-900 hover:bg-emerald-700 hover:text-white dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-200 transition cursor-pointer"
                          >
                            বাস্তব প্রয়োগ
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {/* CHAPTER READER */}
          {view.page === 'chapter' && activeChapter && (
            <ChapterReader
              key={activeChapter.id}
              chapter={activeChapter}
              initialTab={view.tab ?? 'lessons'}
              onTabChange={(nextTab) => navigateTo({ page: 'chapter', chapterId: activeChapter.id, tab: nextTab }, true)}
              solvedIds={solvedSet}
              readLessonIds={readLessonSet}
              doneExampleIds={doneExampleSet}
              bookmarkedIds={bookmarkSet}
              chapterNote={state.notes[activeChapter.id] ?? ''}
              onSaveNote={handleSaveNote}
              onMarkSolved={handleMarkSolved}
              onToggleLessonRead={handleToggleLessonRead}
              onToggleExampleDone={handleToggleExampleDone}
              onToggleBookmark={handleToggleBookmark}
              onPrevChapter={activeChapter.id > 1 ? () => goChapter(activeChapter.id - 1, 'lessons') : undefined}
              onNextChapter={activeChapter.id < 11 ? () => goChapter(activeChapter.id + 1, 'lessons') : undefined}
              showEnglish={showEnglish}
              mobileHeaderHidden={mobileChromeHidden && !sidebarOpen}
            />
          )}

          {/* ALL LABS HUB */}
          {view.page === 'labs' && (
            <div className="space-y-6 pb-16">
              <div>
                <h1 className="text-3xl font-extrabold font-display text-ink flex items-center gap-2">
                  <FlaskConical className="h-7 w-7 text-[#b83a14] dark:text-orange-400" /> ১১টি ইন্টারঅ্যাক্টিভ গণিত ল্যাব
                </h1>
                <p className="mt-1 text-sm font-medium text-ink-2">
                  স্লাইডার, ড্র্যাগ, গ্রাফ ও ভিজ্যুয়াল প্রমাণের মাধ্যমে হাতে-কলমে গণিতের প্রতিটি ধারণা অনুভব করো!
                </p>
              </div>
              <div className="flex flex-nowrap overflow-x-auto no-scrollbar pb-1 sm:flex-wrap gap-2">
                {CHAPTERS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setActiveLabChapterId(c.id)}
                    className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full sm:rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                      activeLabChapterId === c.id
                        ? 'text-white shadow-[2px_2px_0px_#141e30]'
                        : 'atelier-card text-ink hover:bg-[var(--paper-subtle)]'
                    }`}
                    style={activeLabChapterId === c.id ? { backgroundColor: c.color } : undefined}
                  >
                    {toBnDigits(c.id)}. {c.titleBn}
                  </button>
                ))}
              </div>
              <div className="atelier-card rounded-2xl sm:rounded-3xl p-4 sm:p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span
                      className="inline-block rounded-full px-3 py-0.5 text-xs font-bold text-white mb-1"
                      style={{ backgroundColor: activeLabChapter.color }}
                    >
                      {activeLabChapter.chapterLabelBn}
                    </span>
                    <h2 className="text-2xl font-extrabold font-display text-ink">{activeLabChapter.labTitleBn}</h2>
                  </div>
                  <button
                    onClick={() => goChapter(activeLabChapter.id, 'lessons')}
                    className="rounded-xl border border-[var(--paper-border)] bg-[var(--paper-subtle)] px-3.5 py-1.5 text-xs font-bold text-ink hover:border-ink cursor-pointer"
                  >
                    এই অধ্যায়ে ফিরে যাও →
                  </button>
                </div>
                <LabHost labId={activeLabChapter.labId} />
              </div>
            </div>
          )}

          {/* REAL LIFE MATH HUB */}
          {view.page === 'reallife' && (
            <div className="space-y-6 pb-16">
              <div
                className="rounded-3xl border-2 border-[#141e30] bg-[#0a685e] bg-gradient-to-br from-[#0a685e] to-[#14233d] p-6 sm:p-7 text-white shadow-[5px_5px_0px_#141e30] dark:border-teal-400"
                style={{ backgroundColor: '#0a685e', backgroundImage: 'linear-gradient(135deg, #0a685e 0%, #14233d 100%)' }}
              >
                <h1 className="text-3xl font-extrabold font-display flex items-center gap-2">
                  <Globe2 className="h-8 w-8 text-amber-300" /> বাস্তব জীবনে গণিত — আমরা এগুলো কোথায় কাজে লাগাই?
                </h1>
                <p className="mt-2 text-sm font-medium text-amber-50 max-w-3xl">
                  প্রতিটি অধ্যায়ের অঙ্কগুলো বাংলাদেশের দৈনন্দিন জীবনে — বাজার ও অর্থনীতি, বাড়ি নির্মাণ ও জমি পরিমাপ, ক্রিকেট পরিসংখ্যান, ব্যবসা ও প্রযুক্তিতে — কীভাবে সরাসরি কাজে লাগে তার {toBnDigits(TOTAL_REAL_LIFE)}টি সুস্পষ্ট উদাহরণ!
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setRealLifeFilter('ALL')}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                    realLifeFilter === 'ALL'
                      ? 'bg-[#141e30] text-white dark:bg-teal-400 dark:text-slate-950'
                      : 'atelier-card text-ink'
                  }`}
                >
                  সব অধ্যায় ({toBnDigits(TOTAL_REAL_LIFE)})
                </button>
                {CHAPTERS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setRealLifeFilter(c.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer ${
                      realLifeFilter === c.id ? 'text-white' : 'atelier-card text-ink'
                    }`}
                    style={realLifeFilter === c.id ? { backgroundColor: c.color } : undefined}
                  >
                    {toBnDigits(c.id)}. {c.titleBn}
                  </button>
                ))}
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {CHAPTERS.filter((c) => realLifeFilter === 'ALL' || c.id === realLifeFilter).flatMap((c) =>
                  c.realLifeApplications.map((app, appIdx) => (
                    <article
                      key={app.id}
                      className="atelier-card flex flex-col rounded-2xl p-5"
                    >
                      <RealLifeVisual
                        appId={app.id}
                        chapterId={c.id}
                        appIndex={appIdx}
                        color={c.color}
                        categoryBn={app.categoryBn}
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span
                          className="rounded-full px-3 py-0.5 text-xs font-bold text-white"
                          style={{ backgroundColor: c.color }}
                        >
                          {c.chapterLabelBn} • {app.categoryBn}
                        </span>
                        <button
                          onClick={() => goChapter(c.id, 'lab')}
                          className="text-xs font-extrabold text-[#1e3a6e] hover:underline dark:text-sky-300 cursor-pointer"
                        >
                          ল্যাবে দেখো →
                        </button>
                      </div>
                      <h3 className="text-lg font-extrabold font-display text-ink"><MathText text={app.titleBn} /></h3>
                      {showEnglish && <div className="text-xs font-medium text-ink-muted mb-2">{app.titleEn}</div>}
                      <p className="text-sm text-ink-2 mt-1">
                        <strong className="text-ink">পরিস্থিতি:</strong> <MathText text={app.scenarioBn} />
                      </p>
                      <p className="text-sm text-ink-2 mt-2 flex-1">
                        <strong className="text-ink">গণিতের ভূমিকা:</strong> <MathText text={app.howMathHelpsBn} />
                      </p>
                      <div className="mt-4 rounded-xl border-[1.5px] border-teal-600/50 bg-teal-50 p-3.5 text-sm text-slate-900 dark:border-teal-500 dark:bg-teal-950/40 dark:text-teal-50">
                        <div className="text-xs font-extrabold text-[#0a685e] dark:text-teal-300 mb-1">বাস্তব হিসাব:</div>
                        <MathText text={app.miniExampleBn} block />
                      </div>
                    </article>
                  ))
                )}
              </div>
            </div>
          )}

          {/* QUIZ ARENA */}
          {view.page === 'quiz' && <QuizArena chapters={CHAPTERS} onAwardXp={handleAwardXp} />}

          {/* REWARDS & BADGES */}
          {view.page === 'rewards' && (
            <RewardsPage
              stats={{
                xp: state.xp,
                streak: state.streak,
                solvedIds: state.solvedIds,
                readLessonIds: state.readLessonIds,
                doneExampleIds: state.doneExampleIds,
                bookmarkedIds: state.bookmarkedIds,
                todayXp: state.todayXp,
              }}
              chapters={CHAPTERS}
              soundOn={state.soundOn}
              onToggleSound={() => setState((prev) => ({ ...prev, soundOn: !prev.soundOn }))}
              onClaimDailyBonus={handleClaimDailyBonus}
              dailyBonusClaimed={dailyBonusClaimed}
            />
          )}

          {/* FULL ORIGINAL PDF BOOK */}
          {view.page === 'pdf' && (
            <div className="space-y-5 pb-16">
              <div>
                <h1 className="text-3xl font-extrabold font-display text-ink flex items-center gap-2">
                  <FileText className="h-7 w-7 text-[#b83a14] dark:text-amber-400" /> মূল NCTB পাঠ্যবই (সম্পূর্ণ ১৮১ পৃষ্ঠা)
                </h1>
                <p className="mt-1 text-sm font-medium text-ink-2">
                  কভার, সূচিপত্র, প্রতিটি ত্রিভুজ, চতুর্ভুজ, ইলাস্ট্রেশন, গ্রাফ ও উত্তরমালাসহ মূল PDF হুবহু সংযুক্ত।
                </p>
              </div>
              <div className="atelier-card rounded-3xl p-4 sm:p-6">
                <PdfViewer initialPage={1} />
              </div>
            </div>
          )}

          {/* FORMULAS CHEAT SHEET */}
          {view.page === 'formulas' && (
            <div className="space-y-6 pb-16">
              <div>
                <h1 className="text-3xl font-extrabold font-display text-ink flex items-center gap-2">
                  <Sigma className="h-7 w-7 text-[#1e3a6e] dark:text-sky-300" /> সূত্রকোষ (সম্পূর্ণ বইয়ের {toBnDigits(TOTAL_FORMULAS)}টি সূত্র)
                </h1>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setFormulaFilter('ALL')}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                    formulaFilter === 'ALL' ? 'bg-[#141e30] text-white dark:bg-teal-400 dark:text-slate-950' : 'atelier-card text-ink'
                  }`}
                >
                  সব
                </button>
                {CHAPTERS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setFormulaFilter(c.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer ${
                      formulaFilter === c.id ? 'text-white' : 'atelier-card text-ink'
                    }`}
                    style={formulaFilter === c.id ? { backgroundColor: c.color } : undefined}
                  >
                    অধ্যায় {toBnDigits(c.id)}
                  </button>
                ))}
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {CHAPTERS.filter((c) => formulaFilter === 'ALL' || c.id === formulaFilter).flatMap((c) =>
                  c.formulas.map((f) => (
                    <div key={f.id} className="atelier-card rounded-2xl p-5">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full text-white" style={{ backgroundColor: c.color }}>
                        {c.chapterLabelBn}
                      </span>
                      <h3 className="mt-2 font-extrabold font-display text-ink"><MathText text={f.titleBn} /></h3>
                      {showEnglish && <div className="text-xs font-medium text-ink-muted">{f.titleEn}</div>}
                      <div className="my-3 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-subtle)] p-3 text-ink">
                        <MathBlock latex={f.latex} />
                      </div>
                      {f.noteBn && (
                        <p className="text-xs font-medium text-ink-2">
                          <MathText text={f.noteBn} />
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ANSWER KEY */}
          {view.page === 'answerkey' && (
            <div className="space-y-6 pb-16">
              <div>
                <h1 className="text-3xl font-extrabold font-display text-ink flex items-center gap-2">
                  <KeyRound className="h-7 w-7 text-[#b83a14] dark:text-amber-400" /> উত্তরমালা (পাঠ্যবই পৃষ্ঠা ১৭০–১৭৫)
                </h1>
                <p className="text-sm font-medium text-ink-2">
                  সব অনুশীলনীর মূল উত্তরমালা একসাথে (যেখানে মূল বইয়ে মুদ্রণত্রুটি ছিল সেগুলো স্পষ্টভাবে উল্লেখ করা হয়েছে)।
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setAnswerKeyFilter('ALL')}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                    answerKeyFilter === 'ALL' ? 'bg-[#141e30] text-white dark:bg-amber-400 dark:text-slate-950' : 'atelier-card text-ink'
                  }`}
                >
                  সব
                </button>
                {CHAPTERS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setAnswerKeyFilter(c.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer ${
                      answerKeyFilter === c.id ? 'text-white' : 'atelier-card text-ink'
                    }`}
                    style={answerKeyFilter === c.id ? { backgroundColor: c.color } : undefined}
                  >
                    অধ্যায় {toBnDigits(c.id)}
                  </button>
                ))}
              </div>
              <div className="space-y-4">
                {ANSWER_KEY.filter((s) => answerKeyFilter === 'ALL' || s.chapterId === answerKeyFilter).map((sec) => (
                  <div key={sec.exerciseSet} className="atelier-card rounded-2xl p-5">
                    <h3 className="text-lg font-extrabold font-display text-[#0a685e] dark:text-teal-300 mb-3">{sec.exerciseSet}</h3>
                    <div className="space-y-2">
                      {sec.items.map((it) => (
                        <div key={it.q} className="flex gap-3 border-t border-[var(--paper-border)] pt-2 text-sm text-ink">
                          <span className="min-w-[64px] font-extrabold text-ink-2">{it.q}:</span>
                          <div className="flex-1"><MathText text={it.a} /></div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BOOKMARKS */}
          {view.page === 'bookmarks' && (
            <div className="space-y-5 pb-16">
              <h1 className="text-3xl font-extrabold font-display text-ink flex items-center gap-2">
                <Bookmark className="h-7 w-7 text-[#b83a14] dark:text-amber-400" /> বুকমার্ক করা প্রশ্নাবলি ({toBnDigits(bookmarkedProblems.length)})
              </h1>
              {bookmarkedProblems.length === 0 ? (
                <div className="atelier-card rounded-3xl border-dashed p-10 text-center text-ink-2 font-medium">
                  এখনো কোনো প্রশ্ন বুকমার্ক করোনি। অনুশীলনীর যেকোনো প্রশ্নে বুকমার্ক আইকনে ক্লিক করে এখানে সংরক্ষণ করতে পারো।
                </div>
              ) : (
                <div className="atelier-card rounded-3xl px-5 sm:px-8 py-2 divide-y divide-[var(--paper-border)]">
                  {bookmarkedProblems.map(({ problem }) => (
                    <ExerciseCard
                      key={problem.id}
                      problem={problem}
                      solved={solvedSet.has(problem.id)}
                      bookmarked={true}
                      onMarkSolved={handleMarkSolved}
                      onToggleBookmark={handleToggleBookmark}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
          </div>
        </main>
      </div>

      {/* Mobile Icon-Only Minimal Bottom Bar — auto-hides on scroll-down */}
      <nav
        aria-label="মোবাইল নেভিগেশন"
        className={`fixed bottom-0 inset-x-0 z-30 border-t border-[var(--paper-border)] bg-[var(--paper-surface)]/98 shadow-[0_-2px_12px_rgba(15,23,42,0.08)] backdrop-blur-md transition-transform duration-200 lg:hidden no-print pb-[env(safe-area-inset-bottom)] ${
          mobileChromeHidden && !sidebarOpen ? 'translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="grid grid-cols-5 h-11 px-1">
          {[
            {
              id: 'home',
              label: 'হোম',
              icon: Home,
              active: view.page === 'home',
              onClick: () => goPage('home'),
            },
            {
              id: 'chapter',
              label: 'পাঠ্যবই',
              icon: BookOpen,
              active: view.page === 'chapter',
              onClick: () => goChapter(activeChapter ? activeChapter.id : 1, 'lessons'),
            },
            {
              id: 'labs',
              label: 'ল্যাব',
              icon: FlaskConical,
              active: view.page === 'labs',
              onClick: () => goPage('labs'),
            },
            {
              id: 'quiz',
              label: 'কুইজ',
              icon: Trophy,
              active: view.page === 'quiz',
              onClick: () => goPage('quiz'),
            },
            {
              id: 'menu',
              label: 'মেনু',
              icon: Menu,
              active: sidebarOpen,
              onClick: () => setSidebarOpen((v) => !v),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={item.onClick}
                aria-label={item.label}
                title={item.label}
                className={`flex items-center justify-center transition cursor-pointer ${
                  item.active
                    ? 'text-[#0a685e] dark:text-teal-300'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <span
                  className={`flex items-center justify-center rounded-full px-3.5 py-1.5 transition ${
                    item.active ? 'bg-teal-100 dark:bg-teal-900/60' : ''
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Global Search & Floating Tools */}
      <CommandSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        chapters={CHAPTERS}
        onNavigate={goChapter}
      />
      <FloatingTools compactHidden={mobileChromeHidden} />
      {toast && <RewardToast message={toast.message} xp={toast.xp} big={toast.big} />}
    </div>
  );
}

export default App;
