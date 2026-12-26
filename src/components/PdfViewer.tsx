import React, { useState } from 'react';
import { FileText, ExternalLink, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import { toBnDigits } from '../utils/bn';

const CHAPTER_PDF_PAGES: Array<{ id: number; label: string; startPage: number; endPage: number }> = [
  { id: 0, label: 'কভার ও সূচিপত্র', startPage: 1, endPage: 5 },
  { id: 1, label: 'অধ্যায় ১: মূলদ ও অমূলদ সংখ্যা', startPage: 6, endPage: 22 },
  { id: 2, label: 'অধ্যায় ২: সমানুপাত ও লাভ-ক্ষতি', startPage: 23, endPage: 42 },
  { id: 3, label: 'অধ্যায় ৩: পরিমাপ', startPage: 43, endPage: 54 },
  { id: 4, label: 'অধ্যায় ৪: গুণ ও ভাগ', startPage: 55, endPage: 73 },
  { id: 5, label: 'অধ্যায় ৫: সূত্রাবলি ও প্রয়োগ', startPage: 74, endPage: 93 },
  { id: 6, label: 'অধ্যায় ৬: বীজগণিতীয় ভগ্নাংশ', startPage: 94, endPage: 106 },
  { id: 7, label: 'অধ্যায় ৭: সরল সমীকরণ', startPage: 107, endPage: 123 },
  { id: 8, label: 'অধ্যায় ৮: সমান্তরাল সরলরেখা', startPage: 124, endPage: 131 },
  { id: 9, label: 'অধ্যায় ৯: ত্রিভুজ', startPage: 132, endPage: 149 },
  { id: 10, label: 'অধ্যায় ১০: সর্বসমতা ও সদৃশতা', startPage: 150, endPage: 166 },
  { id: 11, label: 'অধ্যায় ১১: তথ্য ও উপাত্ত', startPage: 167, endPage: 174 },
  { id: 12, label: 'উত্তরমালা (শেষ অংশ)', startPage: 175, endPage: 181 },
];

export function getChapterStartPdfPage(chapterId: number): number {
  return CHAPTER_PDF_PAGES.find((c) => c.id === chapterId)?.startPage ?? 1;
}

interface PdfViewerProps {
  initialPage?: number;
  title?: string;
  compact?: boolean;
}

export const PdfViewer: React.FC<PdfViewerProps> = ({
  initialPage = 1,
  title = 'মূল NCTB সপ্তম শ্রেণির গণিত বই (সম্পূর্ণ ১৮১ পৃষ্ঠা)',
  compact = false,
}) => {
  const [page, setPage] = useState(initialPage);
  const srcUrl = `/textbook.pdf#page=${page}&view=FitH`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[var(--paper-border)] bg-[var(--paper-subtle)] p-3.5">
        <div className="flex items-center gap-2 min-w-0">
          <FileText className="h-5 w-5 shrink-0 text-[#b83a14] dark:text-amber-300" />
          <div className="min-w-0">
            <div className="truncate text-sm font-extrabold text-ink">{title}</div>
            <div className="text-[11px] font-bold text-ink-2">
              পিডিএফ পৃষ্ঠা {toBnDigits(page)} / ১৮১ (মূল বইয়ের প্রতিটি চিত্র ও ছবিসহ)
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-surface)] p-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg p-1 text-ink hover:bg-[var(--paper-subtle)] cursor-pointer"
              title="আগের পৃষ্ঠা"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <input
              type="number"
              min={1}
              max={181}
              value={page}
              onChange={(e) => setPage(Math.max(1, Math.min(181, Number(e.target.value) || 1)))}
              className="w-12 bg-transparent text-center text-xs font-extrabold text-ink outline-none"
            />
            <button
              onClick={() => setPage((p) => Math.min(181, p + 1))}
              className="rounded-lg p-1 text-ink hover:bg-[var(--paper-subtle)] cursor-pointer"
              title="পরের পৃষ্ঠা"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <a
            href={`/textbook.pdf#page=${page}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-surface)] px-3 py-1.5 text-xs font-bold text-ink hover:border-ink"
          >
            <ExternalLink className="h-3.5 w-3.5" /> নতুন ট্যাবে
          </a>
          <a
            href="/textbook.pdf"
            download="Class7-Math-NCTB-2026.pdf"
            className="inline-flex items-center gap-1 rounded-xl bg-[#0a685e] px-3 py-1.5 text-xs font-bold text-white hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" /> ডাউনলোড
          </a>
        </div>
      </div>

      {!compact && (
        <div className="flex flex-wrap gap-1.5">
          {CHAPTER_PDF_PAGES.map((c) => (
            <button
              key={c.id}
              onClick={() => setPage(c.startPage)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                page >= c.startPage && page <= c.endPage
                  ? 'bg-[#141e30] text-white dark:bg-teal-400 dark:text-slate-950'
                  : 'border border-[var(--paper-border)] bg-[var(--paper-surface)] text-ink-2 hover:text-ink'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border-2 border-[var(--paper-border)] bg-white shadow-sm">
        <iframe
          key={page}
          src={srcUrl}
          title={title}
          className="h-[78vh] min-h-[540px] w-full"
        />
      </div>
    </div>
  );
};
