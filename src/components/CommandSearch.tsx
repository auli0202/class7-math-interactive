import React, { useEffect, useMemo, useState } from 'react';
import { Search, X, BookOpen, Globe2, Sigma, FlaskConical } from 'lucide-react';
import type { ChapterData } from '../data/types';
import { MathText } from './MathText';

interface SearchResult {
  id: string;
  chapterId: number;
  tab: 'lessons' | 'lab' | 'reallife' | 'exercises' | 'formulas';
  kind: string;
  title: string;
  subtitle: string;
}

interface CommandSearchProps {
  open: boolean;
  onClose: () => void;
  chapters: ChapterData[];
  onNavigate: (chapterId: number, tab: 'lessons' | 'lab' | 'reallife' | 'exercises' | 'formulas') => void;
}

export const CommandSearch: React.FC<CommandSearchProps> = ({ open, onClose, chapters, onNavigate }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const index = useMemo<SearchResult[]>(() => {
    const items: SearchResult[] = [];
    for (const c of chapters) {
      items.push({
        id: `c-${c.id}`,
        chapterId: c.id,
        tab: 'lessons',
        kind: 'অধ্যায়',
        title: `${c.chapterLabelBn}: ${c.titleBn}`,
        subtitle: c.titleEn,
      });
      items.push({
        id: `lab-${c.id}`,
        chapterId: c.id,
        tab: 'lab',
        kind: 'ল্যাব',
        title: c.labTitleBn,
        subtitle: `${c.chapterLabelBn} • ${c.labTitleEn}`,
      });
      for (const l of c.lessons) {
        items.push({
          id: l.id,
          chapterId: c.id,
          tab: 'lessons',
          kind: 'পাঠ',
          title: `${l.numberBn} ${l.titleBn}`,
          subtitle: c.titleBn,
        });
      }
      for (const f of c.formulas) {
        items.push({
          id: f.id,
          chapterId: c.id,
          tab: 'formulas',
          kind: 'সূত্র',
          title: f.titleBn,
          subtitle: f.titleEn,
        });
      }
      for (const rl of c.realLifeApplications) {
        items.push({
          id: rl.id,
          chapterId: c.id,
          tab: 'reallife',
          kind: 'বাস্তব প্রয়োগ',
          title: rl.titleBn,
          subtitle: `${rl.categoryBn} • ${c.titleBn}`,
        });
      }
    }
    return items;
  }, [chapters]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 14);
    return index
      .filter((item) => item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q) || item.kind.includes(q))
      .slice(0, 20);
  }, [query, index]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-4 pt-20 backdrop-blur-sm" onClick={onClose}>
      <div
        className="w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <Search className="h-5 w-5 text-slate-600 dark:text-slate-300" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="অধ্যায়, সূত্র, পাঠ, ল্যাব বা বাস্তব প্রয়োগ খুঁজো..."
            className="flex-1 bg-transparent text-base outline-none text-slate-900 dark:text-white"
          />
          <button onClick={onClose} className="rounded-lg p-1 text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[400px] overflow-y-auto p-3 space-y-1">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">কোনো ফলাফল পাওয়া যায়নি।</div>
          ) : (
            results.map((r) => (
              <button
                key={r.id}
                onClick={() => {
                  onNavigate(r.chapterId, r.tab);
                  onClose();
                }}
                className="flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {r.tab === 'lab' ? (
                    <FlaskConical className="h-4 w-4 shrink-0 text-indigo-500" />
                  ) : r.tab === 'reallife' ? (
                    <Globe2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  ) : r.tab === 'formulas' ? (
                    <Sigma className="h-4 w-4 shrink-0 text-violet-500" />
                  ) : (
                    <BookOpen className="h-4 w-4 shrink-0 text-teal-500" />
                  )}
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-slate-900 dark:text-white">
                      <MathText text={r.title} />
                    </div>
                    <div className="truncate text-xs text-slate-500">{r.subtitle}</div>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                  {r.kind}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
