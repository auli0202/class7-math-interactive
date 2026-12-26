import type { ChapterData } from './types';
import ch1 from './chapters/ch1.json';
import ch2 from './chapters/ch2.json';
import ch3 from './chapters/ch3.json';
import ch4 from './chapters/ch4.json';
import ch5 from './chapters/ch5.json';
import ch6 from './chapters/ch6.json';
import ch7 from './chapters/ch7.json';
import ch8 from './chapters/ch8.json';
import ch9 from './chapters/ch9.json';
import ch10 from './chapters/ch10.json';
import ch11 from './chapters/ch11.json';

export const CHAPTERS: ChapterData[] = [
  ch1 as ChapterData,
  ch2 as ChapterData,
  ch3 as ChapterData,
  ch4 as ChapterData,
  ch5 as ChapterData,
  ch6 as ChapterData,
  ch7 as ChapterData,
  ch8 as ChapterData,
  ch9 as ChapterData,
  ch10 as ChapterData,
  ch11 as ChapterData,
];

export const TOTAL_EXERCISES = CHAPTERS.reduce((sum, c) => sum + c.exercises.length, 0);
export const TOTAL_LESSONS = CHAPTERS.reduce((sum, c) => sum + c.lessons.length, 0);
export const TOTAL_FORMULAS = CHAPTERS.reduce((sum, c) => sum + c.formulas.length, 0);
export const TOTAL_REAL_LIFE = CHAPTERS.reduce((sum, c) => sum + c.realLifeApplications.length, 0);
export const TOTAL_MCQ = CHAPTERS.reduce(
  (sum, c) => sum + c.exercises.filter((e) => e.type === 'mcq').length,
  0
);
