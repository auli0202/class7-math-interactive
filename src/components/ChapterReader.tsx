import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BookOpen,
  FlaskConical,
  Globe2,
  ClipboardCheck,
  Sigma,
  ChevronDown,
  ChevronUp,
  Volume2,
  Square,
  StickyNote,
  Printer,
  CheckCircle2,
  FileText,
  ArrowRight,
  ArrowLeft,
  List,
  X,
} from 'lucide-react';
import type { ChapterData, ContentBlock, WorkedExample } from '../data/types';
import { MathBlock, MathText } from './MathText';
import { MathVisualRenderer } from './TextbookMathWidgets';
import { LabHost } from './labs/LabHost';
import { ExerciseCard } from './ExerciseCard';
import { RealLifeVisual } from './RealLifeVisual';
import { LESSON_FIGURES, BLOCK_FIGURES, KAJ_FIGURES } from './TextbookFigures';
import { PdfViewer, getChapterStartPdfPage } from './PdfViewer';
import { speakBengali, stopSpeaking, toBnDigits } from '../utils/bn';

interface ChapterReaderProps {
  chapter: ChapterData;
  initialTab?: 'lessons' | 'lab' | 'reallife' | 'exercises' | 'formulas' | 'pdf';
  onTabChange?: (tab: 'lessons' | 'lab' | 'reallife' | 'exercises' | 'formulas' | 'pdf') => void;
  solvedIds: Set<string>;
  readLessonIds: Set<string>;
  doneExampleIds: Set<string>;
  bookmarkedIds: Set<string>;
  chapterNote: string;
  onSaveNote: (chapterId: number, note: string) => void;
  onMarkSolved: (problemId: string, correct: boolean) => void;
  onToggleLessonRead: (lessonId: string) => void;
  onToggleExampleDone: (exampleId: string) => void;
  onToggleBookmark: (problemId: string) => void;
  onPrevChapter?: () => void;
  onNextChapter?: () => void;
  showEnglish: boolean;
  mobileHeaderHidden?: boolean;
}

/** Maps each chapter's exercise sets to the exact lesson after which they appear in the NCTB PDF textbook. */
const EXERCISE_AFTER_LESSON: Record<number, Record<string, string[]>> = {
  1: { 'l1-3': ['অনুশীলনী ১.১'], 'l1-8': ['অনুশীলনী ১.২'] },
  2: { 'ch2-l2': ['অনুশীলনী ২.১'], 'ch2-l3': ['অনুশীলনী ২.২'], 'ch2-l4': ['অনুশীলনী ২.৩'] },
  3: { 'ch3-l5': ['অনুশীলনী ৩'] },
  4: { 'ch4-l1': ['অনুশীলনী ৪.১'], 'ch4-l2': ['অনুশীলনী ৪.২'], 'ch4-l3': ['অনুশীলনী ৪.৩'] },
  5: { 'ch5-l1': ['অনুশীলনী ৫.১'], 'ch5-l2': ['অনুশীলনী ৫.২'], 'ch5-l3': ['অনুশীলনী ৫.৩'], 'ch5-l4': ['অনুশীলনী ৫.৪'] },
  6: { 'ch6-l1': ['অনুশীলনী ৬.১'], 'ch6-l2': ['অনুশীলনী ৬.২'] },
  7: { 'ch7-l1': ['অনুশীলনী ৭.১'], 'ch7-l2': ['অনুশীলনী ৭.২'], 'ch7-l3': ['অনুশীলনী ৭.৩'] },
  8: { 'ch8-l4': ['অনুশীলনী ৮'] },
  9: { 'ch9-l1': ['অনুশীলনী ৯.১'], 'ch9-l2': ['অনুশীলনী ৯.২'], 'ch9-l3': ['অনুশীলনী ৯.৩'] },
  10: { 'ch10-l1': ['অনুশীলনী ১০.১'], 'ch10-l2': ['অনুশীলনী ১০.২'], 'ch10-l3': ['অনুশীলনী ১০.৩'] },
  11: { 'ch11-l3': ['অনুশীলনী ১১'] },
};

const toSafeId = (raw: string) => `exset-${raw.replace(/\s+/g, '-')}`;

const ExampleCard: React.FC<{
  ex: WorkedExample;
  done: boolean;
  onToggleDone: () => void;
  practiceMode: boolean;
}> = ({ ex, done, onToggleDone, practiceMode }) => {
  const [shown, setShown] = useState(0);
  const effectiveShown = practiceMode ? shown : ex.steps.length;

  return (
    <div className="my-4 py-1">
      <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
        <div className="min-w-0 flex-1 text-[17px] leading-[1.82] text-ink">
          <span className="font-extrabold text-ink mr-1.5">
            <MathText text={ex.labelBn} />।
          </span>
          <span className="font-semibold">
            <MathText text={ex.problemBn} />
          </span>
          {done && (
            <span className="ml-2 inline-flex items-center gap-0.5 rounded bg-emerald-600 px-1.5 py-0.5 text-[11px] font-bold text-white align-middle">
              <CheckCircle2 className="h-3 w-3" /> শেষ
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-1.5 shrink-0 no-print">
          {practiceMode && (
            <button
              onClick={() => setShown((s) => (s < ex.steps.length ? s + 1 : 0))}
              className="rounded border border-[var(--paper-border)] bg-[var(--paper-subtle)] px-2 py-0.5 text-xs font-bold text-ink hover:border-ink cursor-pointer"
            >
              {shown === 0
                ? 'সমাধান দেখাও'
                : shown < ex.steps.length
                ? `পরের ধাপ (${toBnDigits(shown)}/${toBnDigits(ex.steps.length)})`
                : 'লুকাও'}
            </button>
          )}
          <button
            onClick={onToggleDone}
            className={`inline-flex items-center justify-center gap-1 rounded-full sm:rounded-lg p-1.5 sm:px-2.5 sm:py-1 text-xs font-bold transition cursor-pointer ${
              done
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border border-emerald-600/60 text-emerald-800 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-950/50'
            }`}
            aria-label={done ? 'দেখা শেষ হিসেবে মার্ক করা' : 'দেখা শেষ হলে মার্ক করো'}
            title={done ? 'দেখা শেষ হিসেবে মার্ক করা' : 'দেখা শেষ হলে মার্ক করো'}
          >
            <CheckCircle2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
            <span className="hidden sm:inline">{done ? 'মার্ক করা' : 'মার্ক'}</span>
          </button>
        </div>
      </div>

      {effectiveShown > 0 && (
        <div className="mt-1.5 pl-2.5 sm:pl-6 space-y-1 text-[16px] sm:text-[17px] font-medium leading-[1.84] text-ink border-l-2 border-[var(--paper-border)]">
          <div>
            <span className="font-extrabold text-ink">সমাধান: </span>
          </div>
          <MathVisualRenderer visual={ex.visual} visuals={ex.visuals} />
          {ex.steps.slice(0, effectiveShown).map((st, idx) => (
            <div key={idx}>
              <MathText text={st} block />
            </div>
          ))}
          {effectiveShown === ex.steps.length && (
            <div className="pt-0.5 font-extrabold text-ink">
              উত্তর: <MathText text={ex.answerBn} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/** Authentic NCTB-style textbook block rendering (crisp paper boxes, clean prose, sharp tables). */
const BlockRenderer: React.FC<{ block: ContentBlock; accentColor: string }> = ({ block, accentColor }) => {
  switch (block.type) {
    case 'definition':
    case 'theorem':
    case 'rule':
      return (
        <div
          className="my-3.5 border-[1.5px] border-ink/40 bg-[var(--paper-subtle)]/55 px-3 sm:px-5 py-2.5 sm:py-3.5"
          style={{ borderLeftWidth: '4px', borderLeftColor: accentColor }}
        >
          {block.titleBn && (
            <div className="text-[16px] sm:text-[17px] font-extrabold text-ink mb-1">
              <MathText text={block.titleBn} />
            </div>
          )}
          <div className="text-[16px] sm:text-[17px] font-medium leading-[1.84] text-ink">
            <MathText text={block.bodyBn} block />
          </div>
          {block.items && (
            <ul className="mt-2 list-disc pl-5 sm:pl-6 space-y-1 text-[16px] sm:text-[17px] font-medium leading-[1.84] text-ink">
              {block.items.map((it, i) => (
                <li key={i}>
                  <MathText text={it} />
                </li>
              ))}
            </ul>
          )}
          <MathVisualRenderer visual={block.visual} visuals={block.visuals} />
        </div>
      );
    case 'callout':
      return (
        <div className="my-3.5 border-[1.5px] border-amber-700/50 bg-amber-50/45 px-3 sm:px-5 py-2.5 sm:py-3 dark:border-amber-500/60 dark:bg-amber-950/25">
          {block.titleBn && (
            <div className="text-[16px] sm:text-[17px] font-extrabold text-ink mb-1">
              <MathText text={block.titleBn} />
            </div>
          )}
          <div className="text-[16px] sm:text-[17px] font-medium leading-[1.84] text-ink">
            <MathText text={block.bodyBn} block />
          </div>
        </div>
      );
    case 'formula':
      return (
        <div className="my-4 border-[1.5px] border-ink/45 bg-[var(--paper-surface)] px-4 py-3 text-center">
          {block.titleBn && (
            <div className="text-[15px] font-extrabold text-ink mb-1">
              <MathText text={block.titleBn} />
            </div>
          )}
          {block.latex && <MathBlock latex={block.latex} />}
          {block.bodyBn && (
            <div className="mt-1.5 text-[17px] font-medium leading-[1.82] text-ink">
              <MathText text={block.bodyBn} />
            </div>
          )}
        </div>
      );
    case 'list':
      return (
        <div className="my-3 space-y-1.5">
          {block.titleBn && (
            <div className="text-[17px] font-extrabold text-ink">
              <MathText text={block.titleBn} />
            </div>
          )}
          {block.bodyBn && (
            <div className="text-[17px] font-medium leading-[1.82] text-ink">
              <MathText text={block.bodyBn} block />
            </div>
          )}
          {block.items && (
            <ul className="list-disc pl-6 space-y-1 text-[17px] font-medium leading-[1.82] text-ink">
              {block.items.map((it, i) => (
                <li key={i}>
                  <MathText text={it} />
                </li>
              ))}
            </ul>
          )}
        </div>
      );
    case 'table':
      return (
        <div className="my-4 overflow-x-auto">
          {block.titleBn && (
            <div className="text-[17px] font-extrabold text-ink mb-1.5">
              <MathText text={block.titleBn} />
            </div>
          )}
          {block.bodyBn && (
            <div className="text-[17px] font-medium leading-[1.82] text-ink mb-2">
              <MathText text={block.bodyBn} block />
            </div>
          )}
          <table className="w-full text-[16px] border-collapse border-[1.5px] border-ink/60 text-ink">
            {block.headers && (
              <thead>
                <tr>
                  {block.headers.map((h, i) => (
                    <th
                      key={i}
                      className="border border-ink/50 bg-[var(--paper-subtle)] px-3 py-2 text-left font-extrabold text-ink"
                    >
                      <MathText text={h} />
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {block.rows?.map((row, rIdx) => (
                <tr key={rIdx} className="odd:bg-[var(--paper-surface)] even:bg-[var(--paper-subtle)]/45">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="border border-ink/45 px-3 py-2 font-medium text-ink">
                      <MathText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return (
        <div className="my-3 text-[17px] font-medium leading-[1.82] text-ink">
          {block.titleBn && (
            <div className="font-extrabold text-ink mb-1">
              <MathText text={block.titleBn} />
            </div>
          )}
          <MathText text={block.bodyBn} block />
          <MathVisualRenderer visual={block.visual} visuals={block.visuals} />
        </div>
      );
  }
};

export const ChapterReader: React.FC<ChapterReaderProps> = ({
  chapter,
  initialTab = 'lessons',
  onTabChange,
  solvedIds,
  readLessonIds,
  doneExampleIds,
  bookmarkedIds,
  chapterNote,
  onSaveNote,
  onMarkSolved,
  onToggleLessonRead,
  onToggleExampleDone,
  onToggleBookmark,
  onPrevChapter,
  onNextChapter,
  showEnglish,
  mobileHeaderHidden = false,
}) => {
  const [tab, setTab] = useState<'lessons' | 'lab' | 'reallife' | 'exercises' | 'formulas' | 'pdf'>(initialTab);
  const [selectedSet, setSelectedSet] = useState<string>('ALL');
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [openKaj, setOpenKaj] = useState<Record<string, boolean>>({});
  const [showNote, setShowNote] = useState(false);
  const [showInlinePdf, setShowInlinePdf] = useState(false);
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [showAllLessons, setShowAllLessons] = useState(true);
  const [practiceExamples, setPracticeExamples] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const tocRef = useRef<HTMLDivElement>(null);
  const tocPanelRef = useRef<HTMLDivElement>(null);
  const pendingScrollId = useRef<string | null>(null);

  // Sync internal tab when parent changes via browser Back/Forward
  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const switchTab = (nextTab: typeof tab) => {
    setTab(nextTab);
    onTabChange?.(nextTab);
  };

  const exerciseMap = EXERCISE_AFTER_LESSON[chapter.id] || {};
  const inlineFlowSets = new Set<string>();
  chapter.lessons.forEach((l) => {
    l.flow?.forEach((it) => {
      if (it.kind === 'exercises') inlineFlowSets.add(it.exerciseSet);
    });
  });
  const visibleLessons = showAllLessons
    ? chapter.lessons
    : chapter.lessons.slice(activeLessonIdx, activeLessonIdx + 1);

  const solvedCount = chapter.exercises.filter((e) => solvedIds.has(e.id)).length;
  const readLessonsCount = chapter.lessons.filter((l) => readLessonIds.has(l.id)).length;
  const totalItems = chapter.lessons.length + chapter.exercises.length;
  const doneItems = readLessonsCount + solvedCount;
  const pct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

  const filteredExercises = chapter.exercises.filter((ex) => {
    if (selectedSet !== 'ALL' && ex.exerciseSet !== selectedSet) return false;
    if (selectedType !== 'ALL' && ex.type !== selectedType) return false;
    return true;
  });

  // Close TOC popover when clicking outside or pressing Escape
  useEffect(() => {
    if (!tocOpen) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        tocRef.current &&
        !tocRef.current.contains(target) &&
        (!tocPanelRef.current || !tocPanelRef.current.contains(target))
      ) {
        setTocOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTocOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [tocOpen]);

  // Execute pending scroll after tab/mode change mounts target section
  useEffect(() => {
    if (tab !== 'lessons' || !pendingScrollId.current) return;
    const targetId = pendingScrollId.current;
    pendingScrollId.current = null;
    const timer = window.setTimeout(() => {
      if (targetId === '__TOP__') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [tab, showAllLessons, activeLessonIdx]);

  const jumpToTextbookSection = (targetId: string, lessonIdx?: number) => {
    setTocOpen(false);
    if (!showAllLessons && lessonIdx !== undefined) {
      setActiveLessonIdx(lessonIdx);
    } else if (!showAllLessons && targetId.startsWith('exset-')) {
      setShowAllLessons(true);
    }
    if (tab !== 'lessons') {
      pendingScrollId.current = targetId;
      switchTab('lessons');
      return;
    }
    if (targetId === '__TOP__') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 30);
    }
  };

  const handleSpeak = (id: string, text: string) => {
    if (speakingId === id) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }
    const ok = speakBengali(text, () => setSpeakingId(null));
    if (ok) setSpeakingId(id);
  };

  return (
    <div className="space-y-4 pb-24">
      {/* Pinned Minimal Chapter Navigation Ribbon — glides to top-0 on mobile scroll-down for pure reading space */}
      <div
        className={`sticky z-30 sm:-mx-6 lg:-mx-8 transition-[top] duration-200 no-print lg:top-16 ${
          mobileHeaderHidden ? 'top-0' : 'top-11 sm:top-16'
        }`}
        ref={tocRef}
      >
        <nav
          aria-label="অধ্যায়ের বিভাগ"
          className="px-2.5 sm:px-6 lg:px-8 flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap sm:overflow-visible items-center gap-1.5 sm:gap-2 border-b border-[var(--paper-border)] bg-[var(--paper-canvas)]/96 py-1.5 sm:py-2 backdrop-blur-md"
        >
          {/* পাঠ ও উদাহরণ button WITH always-accessible Table of Contents sheet/dropdown */}
          <button
            onClick={() => {
              if (tab !== 'lessons') {
                switchTab('lessons');
                setTocOpen(true);
              } else {
                setTocOpen((v) => !v);
              }
            }}
            aria-expanded={tocOpen}
            aria-haspopup="menu"
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-[13px] font-bold transition cursor-pointer ${
              tab === 'lessons'
                ? 'text-white shadow-sm'
                : 'text-ink-2 hover:bg-[var(--paper-subtle)] hover:text-ink'
            }`}
            style={tab === 'lessons' ? { backgroundColor: chapter.color } : undefined}
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span>পাঠ ও উদাহরণ</span>
            <span
              className={`rounded-full px-1.5 text-[11px] font-extrabold ${
                tab === 'lessons' ? 'bg-white/25 text-white' : 'text-ink-muted'
              }`}
            >
              {toBnDigits(chapter.lessons.length)}
            </span>
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${tocOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Remaining Chapter Tabs */}
          {[
            { id: 'lab', label: 'ইন্টারঅ্যাক্টিভ ল্যাব', icon: FlaskConical },
            { id: 'reallife', label: 'বাস্তব প্রয়োগ', icon: Globe2, count: chapter.realLifeApplications.length },
            { id: 'exercises', label: 'অনুশীলনী', icon: ClipboardCheck, count: chapter.exercises.length },
            { id: 'formulas', label: 'সূত্রাবলি', icon: Sigma, count: chapter.formulas.length },
            { id: 'pdf', label: 'মূল PDF পৃষ্ঠা', icon: FileText },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => {
                  setTocOpen(false);
                  switchTab(t.id as typeof tab);
                }}
                className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl px-3 py-1.5 text-[13px] font-bold transition cursor-pointer ${
                  active
                    ? 'text-white shadow-sm'
                    : 'text-ink-2 hover:bg-[var(--paper-subtle)] hover:text-ink'
                }`}
                style={active ? { backgroundColor: chapter.color } : undefined}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{t.label}</span>
                {t.count !== undefined && (
                  <span
                    className={`rounded-full px-1.5 text-[11px] font-extrabold ${
                      active ? 'bg-white/25 text-white' : 'text-ink-muted'
                    }`}
                  >
                    {toBnDigits(t.count)}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Portal-based TOC Bottom Sheet (Mobile) & Modal/Popover (Desktop) — guaranteed above all sticky/overflow contexts! */}
        {tocOpen &&
          createPortal(
            <div className="fixed inset-0 z-[100] flex items-end sm:items-start sm:justify-center sm:pt-28 no-print">
              <div
                className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
                onClick={() => setTocOpen(false)}
                aria-hidden="true"
              />
              <div
                ref={tocPanelRef}
                role="menu"
                className="relative z-10 w-full sm:max-w-[420px] max-h-[78vh] rounded-t-3xl sm:rounded-2xl border-t-2 border-x-2 sm:border-2 border-[var(--paper-border)] bg-[var(--paper-surface)] shadow-2xl overflow-y-auto overscroll-contain"
              >
                {/* Mobile drag handle */}
                <div className="flex justify-center pt-2.5 pb-1 sm:hidden">
                  <span className="h-1.5 w-12 rounded-full bg-slate-300 dark:bg-slate-600" />
                </div>

                <div className="sticky top-0 flex items-center justify-between gap-2 border-b border-[var(--paper-border)] bg-[var(--paper-surface)] px-4 py-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-ink">
                    <List className="h-3.5 w-3.5" style={{ color: chapter.color }} />
                    পাঠ্যসূচি — {chapter.chapterLabelBn}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[var(--paper-subtle)] px-2 py-0.5 text-[11px] font-extrabold text-ink-muted">
                      {toBnDigits(pct)}%
                    </span>
                    <button
                      onClick={() => setTocOpen(false)}
                      aria-label="বন্ধ করো"
                      className="rounded-lg p-1 text-ink-muted hover:bg-[var(--paper-subtle)] hover:text-ink cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

              <div className="p-2.5 space-y-1">
                <button
                  onClick={() => jumpToTextbookSection('__TOP__')}
                  className="w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-[13.5px] font-bold text-ink hover:bg-[var(--paper-subtle)] cursor-pointer"
                >
                  <span>অধ্যায়ের শুরু ও শিখনফল</span>
                  <span className="text-[11px] font-bold text-ink-muted">পৃষ্ঠা {chapter.pageRangeBn}</span>
                </button>

                <div className="my-1 border-t border-[var(--paper-border)]" />

                {chapter.lessons.map((l, idx) => {
                  const done = readLessonIds.has(l.id);
                  const setsAfter = exerciseMap[l.id] || [];
                  const inlineSetsInLesson = (l.flow || [])
                    .filter((it): it is { kind: 'exercises'; exerciseSet: string } => it.kind === 'exercises')
                    .map((it) => it.exerciseSet);
                  const allLessonSets = [
                    ...inlineSetsInLesson,
                    ...setsAfter.filter((s) => !inlineFlowSets.has(s)),
                  ];
                  return (
                    <React.Fragment key={l.id}>
                      <button
                        onClick={() => jumpToTextbookSection(l.id, idx)}
                        className="w-full flex items-start gap-2.5 rounded-xl px-3 py-2.5 text-left hover:bg-[var(--paper-subtle)] cursor-pointer"
                      >
                        <span
                          className="mt-0.5 shrink-0 rounded-lg px-2 py-0.5 text-[11px] font-extrabold text-white"
                          style={{ backgroundColor: done ? '#059669' : chapter.color }}
                        >
                          {l.numberBn}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[13.5px] font-bold text-ink leading-snug">
                            <MathText text={l.titleBn} />
                          </span>
                          <span className="text-[11px] font-semibold text-ink-muted">
                            উদাহরণ {toBnDigits(l.examples.length)}টি
                            {l.kajActivities && l.kajActivities.length > 0
                              ? ` • কাজ ${toBnDigits(l.kajActivities.length)}টি`
                              : ''}
                          </span>
                        </span>
                        {done && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />}
                      </button>

                      {allLessonSets.map((setName) => {
                        const setCount = chapter.exercises.filter((e) => e.exerciseSet === setName).length;
                        const setSolved = chapter.exercises.filter(
                          (e) => e.exerciseSet === setName && solvedIds.has(e.id)
                        ).length;
                        return (
                          <button
                            key={setName}
                            onClick={() => jumpToTextbookSection(toSafeId(setName))}
                            className="w-full flex items-center justify-between gap-2 rounded-xl pl-5 pr-3 py-2 text-left text-[13px] font-bold text-ink-2 hover:bg-[var(--paper-subtle)] cursor-pointer"
                          >
                            <span className="flex items-center gap-1.5">
                              <ClipboardCheck className="h-3.5 w-3.5 shrink-0" style={{ color: chapter.color }} />
                              {setName}
                            </span>
                            <span className="text-[11px] font-extrabold text-ink-muted">
                              {toBnDigits(setSolved)}/{toBnDigits(setCount)}
                            </span>
                          </button>
                        );
                      })}
                    </React.Fragment>
                  );
                })}
              </div>

              <div className="sticky bottom-0 flex flex-wrap gap-2 border-t border-[var(--paper-border)] bg-[var(--paper-subtle)] p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:pb-2.5">
                <button
                  onClick={() => {
                    setPracticeExamples((v) => !v);
                    setTocOpen(false);
                  }}
                  className={`flex-1 rounded-xl border px-3 py-2 text-xs font-extrabold cursor-pointer ${
                    practiceExamples
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-[var(--paper-border)] bg-[var(--paper-surface)] text-ink'
                  }`}
                >
                  {practiceExamples ? 'সমাধান দেখাও' : 'সমাধান লুকিয়ে পড়ো'}
                </button>
                <button
                  onClick={() => {
                    setShowAllLessons((v) => !v);
                    setTocOpen(false);
                  }}
                  className="flex-1 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-surface)] px-3 py-2 text-xs font-extrabold text-ink cursor-pointer"
                >
                  {showAllLessons ? 'একটি করে পাঠ' : 'সম্পূর্ণ অধ্যায়'}
                </button>
              </div>
              </div>
            </div>,
            document.body
          )}
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: AUTHENTIC NCTB PDF-STYLE CONTINUOUS TEXTBOOK SHEET             */}
      {/* ===================================================================== */}
      {tab === 'lessons' && (
        <article
          className="atelier-card mx-0 sm:mx-auto max-w-[920px] rounded-none sm:rounded-2xl border-x-0 sm:border-x-2 border-y border-[var(--paper-border)] px-3.5 sm:px-10 md:px-12 py-4 sm:py-9 shadow-none sm:shadow-sm"
          style={{ borderTopWidth: '4px', borderTopColor: chapter.color }}
        >
          {/* Minimal Top Progress Strip — ultra-slim 1-row bar on mobile */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 sm:pb-4 sm:mb-6 border-b border-[var(--paper-border)] no-print">
            <div className="flex items-center gap-2.5 flex-1 min-w-[120px]">
              <div className="h-2.5 flex-1 max-w-[240px] overflow-hidden rounded-full bg-slate-300 dark:bg-slate-700">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${pct}%`, backgroundColor: chapter.color }}
                />
              </div>
              <span className="serif-numeral text-base sm:text-lg font-extrabold text-[#064e3b] dark:text-teal-300 leading-none shrink-0">
                {toBnDigits(pct)}%
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => setPracticeExamples((v) => !v)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold cursor-pointer ${
                  practiceExamples
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-[var(--paper-border)] bg-[var(--paper-subtle)] text-ink hover:border-ink'
                }`}
              >
                {practiceExamples ? 'সমাধান দেখাও' : 'সমাধান লুকাও'}
              </button>
              <button
                onClick={() => setShowInlinePdf((v) => !v)}
                className={`hidden sm:inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold cursor-pointer ${
                  showInlinePdf
                    ? 'border-teal-600 bg-teal-600 text-white'
                    : 'border-[var(--paper-border)] bg-[var(--paper-surface)] text-ink hover:border-ink'
                }`}
                title="এই অধ্যায়ের মূল PDF পৃষ্ঠা সাথেই দেখো"
              >
                <FileText className="h-3.5 w-3.5" /> {showInlinePdf ? 'PDF বন্ধ করো' : 'মূল PDF সাথে দেখো'}
              </button>
              <button
                onClick={() => setShowNote((v) => !v)}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-surface)] px-2.5 py-1.5 text-xs font-bold text-ink hover:border-ink cursor-pointer"
                title="আমার নোট"
              >
                <StickyNote className="h-3.5 w-3.5" /> নোট
              </button>
              <button
                onClick={() => window.print()}
                className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-[var(--paper-border)] bg-[var(--paper-surface)] px-2.5 py-1.5 text-xs font-bold text-ink hover:border-ink cursor-pointer"
                title="প্রিন্ট"
              >
                <Printer className="h-3.5 w-3.5" /> প্রিন্ট
              </button>
            </div>
          </div>

          {/* Optional Inline Original PDF Reference Panel */}
          {showInlinePdf && (
            <div className="mb-6 rounded-xl border-2 border-[var(--paper-border)] bg-[var(--paper-subtle)]/50 p-3 no-print">
              <PdfViewer
                initialPage={getChapterStartPdfPage(chapter.id)}
                title={`${chapter.chapterLabelBn} — মূল PDF বই (পৃষ্ঠা ${chapter.pageRangeBn})`}
                compact
              />
            </div>
          )}

          {/* Study Note Editor (only shown when toggled) */}
          {showNote && (
            <div className="mb-6 rounded-xl border border-amber-400 bg-amber-50/70 p-4 dark:border-amber-800 dark:bg-amber-950/20 no-print">
              <label className="text-xs font-bold text-amber-900 dark:text-amber-300 block mb-1.5">
                এই অধ্যায়ের জন্য তোমার ব্যক্তিগত নোট (স্বয়ংক্রিয়ভাবে সংরক্ষিত হবে):
              </label>
              <textarea
                rows={3}
                value={chapterNote}
                onChange={(e) => onSaveNote(chapter.id, e.target.value)}
                placeholder="গুরুত্বপূর্ণ সূত্র, যে অঙ্কগুলো কঠিন মনে হয়েছে বা পরীক্ষার টিপস লিখে রাখো..."
                className="w-full rounded-lg border border-amber-300 bg-white p-3 text-sm outline-none focus:ring-2 focus:ring-amber-400/30 dark:border-amber-800 dark:bg-slate-900"
              />
            </div>
          )}

          {/* Centered NCTB Textbook Chapter Title Block (exact match to printed PDF) */}
          <header className="text-center mb-4 sm:mb-6 space-y-0.5 sm:space-y-1">
            <div className="text-sm sm:text-[17px] font-bold text-ink-2 tracking-wide">
              {chapter.chapterLabelBn}
            </div>
            <h1 className="text-[23px] sm:text-[34px] font-extrabold text-ink leading-[1.25]">
              {chapter.titleBn}
            </h1>
            {showEnglish && (
              <p className="text-sm font-semibold text-ink-muted">{chapter.titleEn}</p>
            )}
            <div className="text-xs font-bold text-ink-muted pt-0.5">
              মূল পাঠ্যবইয়ের পৃষ্ঠা: {chapter.pageRangeBn}
            </div>
          </header>

          {/* Opening Overview Paragraph (plain full-width textbook prose) */}
          <p className="text-[16px] sm:text-[17px] font-medium text-ink leading-[1.88] mb-6">
            <MathText text={chapter.overviewBn} />
          </p>

          {/* Learning Outcomes — clean NCTB single-column numbered list */}
          {chapter.learningOutcomesBn.length > 0 && (
            <div className="mb-8 pb-6 border-b-[1.5px] border-[var(--paper-border)]">
              <div className="text-lg sm:text-[19px] font-extrabold text-ink mb-2.5">
                এই অধ্যায় শেষে শিক্ষার্থীরা—
              </div>
              <ol className="space-y-1.5 pl-1">
                {chapter.learningOutcomesBn.map((lo, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[17px] font-medium leading-[1.82] text-ink"
                  >
                    <span className="font-extrabold shrink-0" style={{ color: chapter.color }}>
                      {toBnDigits(idx + 1)}।
                    </span>
                    <span><MathText text={lo} /></span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Continuous Textbook Flow: Lesson → Examples → কাজ → Inline অনুশীলনী */}
          <div className="space-y-10">
            {visibleLessons.map((lesson) => {
              const lessonIdx = chapter.lessons.findIndex((l) => l.id === lesson.id);
              const isRead = readLessonIds.has(lesson.id);
              const setsAfter = showAllLessons ? exerciseMap[lesson.id] || [] : [];
              const hasBlockFigs = lesson.contentBlocks.some((_, bi) => Boolean(BLOCK_FIGURES[`${lesson.id}:${bi}`]));

              return (
                <React.Fragment key={lesson.id}>
                  <section id={lesson.id} className="scroll-mt-32 space-y-2">
                    {/* Textbook Section Heading */}
                    <div className="flex flex-wrap items-start justify-between gap-2 pb-1.5 mb-2 border-b border-[var(--paper-border)]">
                      <div className="min-w-0 flex-1">
                        <h2 className="text-[19px] sm:text-[24px] font-extrabold text-ink leading-snug">
                          <span className="mr-2" style={{ color: chapter.color }}>
                            {lesson.numberBn}
                          </span>
                          <MathText text={lesson.titleBn} />
                        </h2>
                        {showEnglish && lesson.titleEn && (
                          <div className="text-xs font-semibold text-ink-muted">{lesson.titleEn}</div>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 no-print">
                        <button
                          onClick={() => onToggleLessonRead(lesson.id)}
                          aria-label={isRead ? 'পড়া শেষ' : 'পড়া শেষ হলে মার্ক করো'}
                          title={isRead ? 'পড়া শেষ' : 'পড়া শেষ হলে মার্ক করো'}
                          className={`inline-flex items-center justify-center gap-1 rounded-full sm:rounded-lg p-2 sm:px-2.5 sm:py-1 text-xs font-extrabold transition cursor-pointer ${
                            isRead
                              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                              : 'border border-emerald-600/70 text-emerald-800 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-950/50'
                          }`}
                        >
                          <CheckCircle2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                          <span className="hidden sm:inline">{isRead ? 'পড়া শেষ' : 'মার্ক করো'}</span>
                        </button>
                        <button
                          onClick={() =>
                            handleSpeak(
                              lesson.id,
                              `${lesson.titleBn}. ${lesson.contentBlocks.map((b) => b.bodyBn).join('. ')}`
                            )
                          }
                          className="inline-flex items-center rounded-lg border border-[var(--paper-border)] bg-[var(--paper-subtle)] p-1.5 text-ink hover:border-ink cursor-pointer"
                          title="শুনে পড়ো"
                        >
                          {speakingId === lesson.id ? (
                            <Square className="h-3.5 w-3.5 text-rose-600" />
                          ) : (
                            <Volume2 className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Sequential PDF-Order Flow: interleaves পৃষ্ঠা markers, blocks, diagrams, উদাহরণ, and কাজ */}
                    <div>
                      {!hasBlockFigs && LESSON_FIGURES[lesson.id]}
                      {lesson.flow && lesson.flow.length > 0 ? (
                        lesson.flow.map((item, fIdx) => {
                          if (item.kind === 'page') {
                            return (
                              <div
                                key={`pg-${fIdx}`}
                                className="my-5 flex items-center gap-3 text-xs font-extrabold text-ink-muted select-none"
                              >
                                <span className="h-px flex-1 bg-ink/20" />
                                <span className="rounded-full border border-ink/25 bg-[var(--paper-subtle)] px-3 py-0.5">
                                  পাঠ্যবইয়ের পৃষ্ঠা {item.pageBn}
                                </span>
                                <span className="h-px flex-1 bg-ink/20" />
                              </div>
                            );
                          }
                          if (item.kind === 'block') {
                            const blk = lesson.contentBlocks[item.index];
                            if (!blk) return null;
                            const fig = BLOCK_FIGURES[`${lesson.id}:${item.index}`];
                            return (
                              <React.Fragment key={`blk-${fIdx}`}>
                                <BlockRenderer block={blk} accentColor={chapter.color} />
                                {fig}
                              </React.Fragment>
                            );
                          }
                          if (item.kind === 'example') {
                            const ex = lesson.examples.find((e) => e.id === item.id);
                            if (!ex) return null;
                            return (
                              <ExampleCard
                                key={`ex-${fIdx}-${ex.id}`}
                                ex={ex}
                                done={doneExampleIds.has(ex.id)}
                                onToggleDone={() => onToggleExampleDone(ex.id)}
                                practiceMode={practiceExamples}
                              />
                            );
                          }
                          if (item.kind === 'kaj') {
                            const kaj = lesson.kajActivities?.find((k) => k.id === item.id);
                            if (!kaj) return null;
                            const isOpen = !!openKaj[kaj.id];
                            return (
                              <div
                                key={`kaj-${fIdx}-${kaj.id}`}
                                className="my-4 border-[1.5px] border-ink/55 bg-[var(--paper-subtle)]/65"
                              >
                                <div className="flex items-center justify-between gap-2 border-b border-ink/40 bg-slate-700 px-3.5 py-1 text-white dark:bg-slate-600">
                                  <span className="text-[13px] font-extrabold tracking-wide">
                                    <MathText text={kaj.titleBn} />
                                  </span>
                                  <button
                                    onClick={() => setOpenKaj((prev) => ({ ...prev, [kaj.id]: !prev[kaj.id] }))}
                                    className="inline-flex items-center gap-1 rounded bg-white/15 px-2 py-0.5 text-[11px] font-bold text-white hover:bg-white/25 cursor-pointer no-print"
                                  >
                                    {isOpen ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                                    {isOpen ? 'উত্তর লুকাও' : 'সমাধান দেখো'}
                                  </button>
                                </div>
                                <div className="px-4 py-3 text-[17px] font-medium leading-[1.82] text-ink">
                                  <MathText text={kaj.promptBn} block />
                                  {KAJ_FIGURES[kaj.id]}
                                  {isOpen && (
                                    <div className="mt-3 pt-2.5 border-t border-ink/25 text-[17px] font-medium leading-[1.82] text-ink">
                                      <span className="font-extrabold">সমাধান: </span>
                                      <MathText text={kaj.solutionBn} block />
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          }
                          if (item.kind === 'exercises') {
                            const setProblems = chapter.exercises.filter((e) => e.exerciseSet === item.exerciseSet);
                            if (setProblems.length === 0) return null;
                            return (
                              <section
                                key={`exset-${fIdx}-${item.exerciseSet}`}
                                id={toSafeId(item.exerciseSet)}
                                className="scroll-mt-32 my-8 pt-6 border-t-2 border-ink/35"
                              >
                                <div className="text-center mb-4">
                                  <h3
                                    className="inline-block text-[21px] sm:text-[24px] font-extrabold text-ink border-b-2 pb-0.5"
                                    style={{ borderColor: chapter.color }}
                                  >
                                    {item.exerciseSet}
                                  </h3>
                                  <div className="text-xs font-bold text-ink-muted mt-1">
                                    মোট {toBnDigits(setProblems.length)}টি প্রশ্ন
                                  </div>
                                </div>
                                <div className="divide-y divide-[var(--paper-border)]">
                                  {setProblems.map((prob) => (
                                    <ExerciseCard
                                      key={prob.id}
                                      problem={prob}
                                      solved={solvedIds.has(prob.id)}
                                      bookmarked={bookmarkedIds.has(prob.id)}
                                      onMarkSolved={onMarkSolved}
                                      onToggleBookmark={onToggleBookmark}
                                    />
                                  ))}
                                </div>
                              </section>
                            );
                          }
                          return null;
                        })
                      ) : (
                        <>
                          {lesson.contentBlocks.map((blk, i) => (
                            <React.Fragment key={i}>
                              <BlockRenderer block={blk} accentColor={chapter.color} />
                              {BLOCK_FIGURES[`${lesson.id}:${i}`]}
                            </React.Fragment>
                          ))}
                          {lesson.examples.length > 0 && (
                            <div className="pt-2 space-y-2">
                              {lesson.examples.map((ex) => (
                                <ExampleCard
                                  key={ex.id}
                                  ex={ex}
                                  done={doneExampleIds.has(ex.id)}
                                  onToggleDone={() => onToggleExampleDone(ex.id)}
                                  practiceMode={practiceExamples}
                                />
                              ))}
                            </div>
                          )}
                          {lesson.kajActivities && lesson.kajActivities.length > 0 && (
                            <div className="space-y-4 pt-2">
                              {lesson.kajActivities.map((kaj) => {
                                const isOpen = !!openKaj[kaj.id];
                                return (
                                  <div
                                    key={kaj.id}
                                    className="border-[1.5px] border-ink/55 bg-[var(--paper-subtle)]/65"
                                  >
                                    <div className="flex items-center justify-between gap-2 border-b border-ink/40 bg-slate-700 px-3.5 py-1 text-white dark:bg-slate-600">
                                      <span className="text-[13px] font-extrabold tracking-wide">
                                        <MathText text={kaj.titleBn} />
                                      </span>
                                      <button
                                        onClick={() => setOpenKaj((prev) => ({ ...prev, [kaj.id]: !prev[kaj.id] }))}
                                        className="inline-flex items-center gap-1 rounded bg-white/15 px-2 py-0.5 text-[11px] font-bold text-white hover:bg-white/25 cursor-pointer no-print"
                                      >
                                        {isOpen ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                                        {isOpen ? 'উত্তর লুকাও' : 'সমাধান দেখো'}
                                      </button>
                                    </div>
                                    <div className="px-4 py-3 text-[17px] font-medium leading-[1.82] text-ink">
                                      <MathText text={kaj.promptBn} block />
                                      {KAJ_FIGURES[kaj.id]}
                                      {isOpen && (
                                        <div className="mt-3 pt-2.5 border-t border-ink/25 text-[17px] font-medium leading-[1.82] text-ink">
                                          <span className="font-extrabold">সমাধান: </span>
                                          <MathText text={kaj.solutionBn} block />
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </>
                      )}
                    </div>

                    {/* Focus Mode Stepper Footer */}
                    {!showAllLessons && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-6 no-print">
                        {lessonIdx > 0 ? (
                          <button
                            onClick={() => {
                              setActiveLessonIdx(lessonIdx - 1);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="inline-flex items-center gap-1.5 rounded-xl border-[1.5px] border-[var(--paper-border)] bg-[var(--paper-surface)] px-4 py-2 text-xs font-bold text-ink hover:border-ink cursor-pointer"
                          >
                            <ArrowLeft className="h-4 w-4" /> আগের পাঠ
                          </button>
                        ) : (
                          <div />
                        )}
                        <button
                          onClick={() => {
                            if (!isRead) onToggleLessonRead(lesson.id);
                            if (lessonIdx + 1 < chapter.lessons.length) {
                              setActiveLessonIdx(lessonIdx + 1);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            } else {
                              setShowAllLessons(true);
                              setTab('exercises');
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-white hover:opacity-95 cursor-pointer"
                          style={{ backgroundColor: chapter.color }}
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          {lessonIdx + 1 < chapter.lessons.length ? 'পরের পাঠ' : 'অনুশীলনী'}
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </section>

                  {/* Exact Inline Textbook অনুশীলনী Right Where It Appears in the PDF */}
                  {setsAfter
                    .filter((setName) => !inlineFlowSets.has(setName))
                    .map((setName) => {
                    const setProblems = chapter.exercises.filter((e) => e.exerciseSet === setName);
                    if (setProblems.length === 0) return null;
                    return (
                      <section
                        key={setName}
                        id={toSafeId(setName)}
                        className="scroll-mt-32 pt-6 border-t-2 border-ink/35"
                      >
                        <div className="text-center mb-4">
                          <h2 className="inline-block text-[22px] sm:text-[26px] font-extrabold text-ink border-b-2 pb-0.5" style={{ borderColor: chapter.color }}>
                            {setName}
                          </h2>
                          <div className="text-xs font-bold text-ink-muted mt-1">
                            মোট {toBnDigits(setProblems.length)}টি প্রশ্ন
                          </div>
                        </div>
                        <div className="divide-y divide-[var(--paper-border)]">
                          {setProblems.map((prob) => (
                            <ExerciseCard
                              key={prob.id}
                              problem={prob}
                              solved={solvedIds.has(prob.id)}
                              bookmarked={bookmarkedIds.has(prob.id)}
                              onMarkSolved={onMarkSolved}
                              onToggleBookmark={onToggleBookmark}
                            />
                          ))}
                        </div>
                      </section>
                    );
                  })}
                </React.Fragment>
              );
            })}
          </div>
        </article>
      )}

      {/* Compact chapter header for non-textbook tabs */}
      {tab !== 'lessons' && (
        <div className="atelier-card flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-3.5">
          <div className="min-w-0">
            <span className="text-xs font-extrabold" style={{ color: chapter.color }}>
              {chapter.chapterLabelBn} • পৃষ্ঠা {chapter.pageRangeBn}
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-ink leading-tight">
              {chapter.titleBn}
            </h1>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="h-2.5 w-24 overflow-hidden rounded-full bg-slate-300 dark:bg-slate-700">
              <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: chapter.color }} />
            </div>
            <span className="serif-numeral text-base font-extrabold text-[#064e3b] dark:text-teal-300">
              {toBnDigits(pct)}%
            </span>
          </div>
        </div>
      )}

      {/* Tab Content: INTERACTIVE LAB */}
      {tab === 'lab' && (
        <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {chapter.labTitleBn}
              </h2>
              {showEnglish && (
                <p className="text-xs font-semibold text-slate-500">{chapter.labTitleEn}</p>
              )}
            </div>
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300">
              লাইভ ইন্টারঅ্যাক্টিভ
            </span>
          </div>
          <LabHost labId={chapter.labId} />
        </section>
      )}

      {/* Tab Content: REAL-LIFE APPLICATIONS */}
      {tab === 'reallife' && (
        <section className="space-y-5">
          <div className="rounded-3xl border-2 border-[#0a685e] bg-gradient-to-br from-emerald-50 to-teal-50 p-6 dark:border-teal-500 dark:from-emerald-950/50 dark:to-teal-950/50">
            <h2 className="text-2xl font-extrabold text-emerald-950 dark:text-emerald-100 flex items-center gap-2">
              <Globe2 className="h-6 w-6 text-[#0a685e] dark:text-teal-300" />
              বাস্তব জীবনে "{chapter.titleBn}" কোথায় ও কীভাবে কাজে লাগে?
            </h2>
            <p className="mt-1.5 text-[16px] font-medium text-emerald-950 dark:text-emerald-100">
              শুধু পরীক্ষার খাতায় নয় — বাংলাদেশের দৈনন্দিন বাজার, জমি পরিমাপ, নির্মাণকাজ, ব্যবসা, খেলাধুলা ও প্রযুক্তিতে এই অধ্যায়ের গণিত সরাসরি ব্যবহৃত হয়।
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {chapter.realLifeApplications.map((app, appIdx) => (
              <article
                key={app.id}
                className="atelier-card flex flex-col rounded-2xl p-5 transition hover:shadow-md"
              >
                <RealLifeVisual
                  appId={app.id}
                  chapterId={chapter.id}
                  appIndex={appIdx}
                  color={chapter.color}
                  categoryBn={app.categoryBn}
                />
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-bold text-white"
                    style={{ backgroundColor: chapter.color }}
                  >
                    {app.categoryBn}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-ink">
                  <MathText text={app.titleBn} />
                </h3>
                {showEnglish && <div className="text-xs text-slate-500 mb-2">{app.titleEn}</div>}

                <div className="mt-2 space-y-3 text-[16px] leading-[1.75] text-ink flex-1">
                  <div>
                    <strong className="text-ink">পরিস্থিতি: </strong>
                    <MathText text={app.scenarioBn} />
                  </div>
                  <div>
                    <strong className="text-ink">গণিত কীভাবে সাহায্য করে: </strong>
                    <MathText text={app.howMathHelpsBn} />
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50/70 p-3.5 text-[16px] text-teal-950 dark:border-teal-800 dark:bg-teal-950/30 dark:text-teal-100">
                  <div className="text-xs font-bold text-teal-700 dark:text-teal-300 mb-1">
                    হাতে-কলমে বাস্তব উদাহরণ:
                  </div>
                  <MathText text={app.miniExampleBn} block />
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Tab Content: EXERCISES (Quick Filter View) */}
      {tab === 'exercises' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedSet('ALL')}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer ${
                  selectedSet === 'ALL'
                    ? 'bg-slate-900 text-white dark:bg-teal-600'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                সব অনুশীলনী ({toBnDigits(chapter.exercises.length)})
              </button>
              {chapter.exerciseSets.map((set) => (
                <button
                  key={set}
                  onClick={() => setSelectedSet(set)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    selectedSet === set
                      ? 'bg-teal-600 text-white'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {set}
                </button>
              ))}
            </div>

            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="ALL">সব ধরন</option>
              <option value="mcq">বহুনির্বাচনি (MCQ)</option>
              <option value="numeric">গাণিতিক উত্তর</option>
              <option value="short">সংক্ষিপ্ত প্রশ্ন</option>
              <option value="descriptive">বর্ণনামূলক</option>
              <option value="proof">প্রমাণ</option>
              <option value="construction">সম্পাদ্য</option>
            </select>
          </div>

          <div className="atelier-card mx-auto max-w-[920px] rounded-2xl px-5 sm:px-8 py-2 divide-y divide-[var(--paper-border)]">
            {filteredExercises.map((prob) => (
              <ExerciseCard
                key={prob.id}
                problem={prob}
                solved={solvedIds.has(prob.id)}
                bookmarked={bookmarkedIds.has(prob.id)}
                onMarkSolved={onMarkSolved}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        </section>
      )}

      {/* Tab Content: FORMULAS */}
      {tab === 'formulas' && (
        <section className="grid gap-4 md:grid-cols-2">
          {chapter.formulas.map((f) => (
            <div
              key={f.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="text-[16px] font-extrabold text-ink"><MathText text={f.titleBn} /></div>
              {showEnglish && <div className="text-xs text-slate-500">{f.titleEn}</div>}
              <div className="my-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/80">
                <MathBlock latex={f.latex} />
              </div>
              {f.noteBn && (
                <p className="text-[15px] leading-relaxed text-ink-2">
                  <MathText text={f.noteBn} />
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Tab Content: ORIGINAL PDF PAGES */}
      {tab === 'pdf' && (
        <section className="atelier-card rounded-3xl p-4 sm:p-6">
          <PdfViewer
            initialPage={getChapterStartPdfPage(chapter.id)}
            title={`${chapter.chapterLabelBn}: ${chapter.titleBn} (মূল পাঠ্যবইয়ের পৃষ্ঠা ${chapter.pageRangeBn})`}
            compact
          />
        </section>
      )}

      {/* Prev / Next Chapter Nav */}
      <div className="mx-auto max-w-[920px] px-3 sm:px-0 grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:justify-between sm:gap-4 pt-2 sm:pt-4 no-print">
        {onPrevChapter ? (
          <button
            onClick={onPrevChapter}
            className="rounded-2xl border border-slate-200 bg-white px-3.5 sm:px-5 py-3 text-xs sm:text-sm font-bold text-slate-800 shadow-sm hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 cursor-pointer text-center"
          >
            ← আগের অধ্যায়
          </button>
        ) : (
          <div />
        )}
        {onNextChapter && (
          <button
            onClick={onNextChapter}
            className="rounded-2xl bg-teal-600 px-3.5 sm:px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-teal-700 cursor-pointer text-center"
          >
            পরের অধ্যায় →
          </button>
        )}
      </div>
    </div>
  );
};
