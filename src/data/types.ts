export interface FormulaItem {
  id: string;
  titleBn: string;
  titleEn: string;
  latex: string;
  noteBn?: string;
  noteEn?: string;
}

export interface PrimeLadderStep {
  divisor: string;
  value: string;
}

export interface SqrtDivRow {
  divisor?: string;
  value: string;
  underline?: boolean;
  indent?: number;
}

export type MathVisualSpec =
  | {
      type: 'prime-ladder';
      titleBn?: string;
      steps: PrimeLadderStep[];
      finalValue: string;
    }
  | {
      type: 'sqrt-division';
      titleBn?: string;
      dividendGroups: string;
      quotient: string;
      rows: SqrtDivRow[];
      noteBn?: string;
    };

export type LessonFlowItem =
  | { kind: 'page'; pageBn: string }
  | { kind: 'block'; index: number }
  | { kind: 'example'; id: string }
  | { kind: 'kaj'; id: string }
  | { kind: 'exercises'; exerciseSet: string };

export interface ContentBlock {
  type: 'paragraph' | 'definition' | 'theorem' | 'rule' | 'callout' | 'list' | 'table' | 'formula';
  titleBn?: string;
  bodyBn: string;
  items?: string[];
  headers?: string[];
  rows?: string[][];
  latex?: string;
  visual?: MathVisualSpec;
  visuals?: MathVisualSpec[];
}

export interface WorkedExample {
  id: string;
  labelBn: string;
  problemBn: string;
  steps: string[];
  answerBn: string;
  visual?: MathVisualSpec;
  visuals?: MathVisualSpec[];
}

export interface KajActivity {
  id: string;
  titleBn: string;
  promptBn: string;
  hintBn?: string;
  solutionBn: string;
}

export interface LessonSection {
  id: string;
  numberBn: string;
  titleBn: string;
  titleEn: string;
  summaryBn: string;
  summaryEn?: string;
  contentBlocks: ContentBlock[];
  examples: WorkedExample[];
  kajActivities?: KajActivity[];
  /** Optional exact PDF element order interleaving pages, blocks, examples, and কাজ boxes. */
  flow?: LessonFlowItem[];
}

export interface RealLifeApp {
  id: string;
  titleBn: string;
  titleEn: string;
  categoryBn: string;
  scenarioBn: string;
  howMathHelpsBn: string;
  miniExampleBn: string;
  icon: string;
}

export interface ExerciseProblem {
  id: string;
  exerciseSet: string;
  numberBn: string;
  type: 'mcq' | 'numeric' | 'short' | 'descriptive' | 'construction' | 'proof';
  difficulty: 'easy' | 'medium' | 'hard';
  questionBn: string;
  options?: string[];
  correctOptionIndex?: number;
  correctAnswer?: string;
  acceptedAnswers?: string[];
  hintBn?: string;
  steps?: string[];
  answerDisplayBn: string;
}

export interface ChapterData {
  id: number;
  slug: string;
  chapterLabelBn: string;
  titleBn: string;
  titleEn: string;
  pageRangeBn: string;
  color: string;
  icon: string;
  labId: string;
  labTitleBn: string;
  labTitleEn: string;
  overviewBn: string;
  overviewEn: string;
  learningOutcomesBn: string[];
  formulas: FormulaItem[];
  lessons: LessonSection[];
  realLifeApplications: RealLifeApp[];
  exercises: ExerciseProblem[];
  exerciseSets: string[];
}

export interface AnswerKeySection {
  chapterId: number;
  exerciseSet: string;
  items: Array<{
    q: string;
    a: string;
  }>;
}
