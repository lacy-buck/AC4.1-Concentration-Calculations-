export type TopicId = 'molarity' | 'titration' | 'ppm-ppb' | 'all';
export type CoreTopicId = 'molarity' | 'titration' | 'ppm-ppb';
export type DifficultyFilter = 'level1' | 'level2' | 'all';
export type ProblemLevel = 'level1' | 'level2';

export interface ReagentInfo {
  formula: string;
  name: string;
  molarMass: number; // g/mol
  category: 'salt' | 'acid' | 'base' | 'molecular';
}

export interface GivenValue {
  label: string;
  value: string;
}

export interface SolutionStep {
  title: string;
  expression: string;
  note?: string;
}

export interface ChemProblem {
  id: string;
  topic: CoreTopicId;
  topicLabel: string;
  level: ProblemLevel;
  levelDetail: string;
  prompt: string;
  equation?: string;
  givens: GivenValue[];
  targetLabel: string;
  targetUnit: string;
  exactAnswer: number;
  hints: string[];
  solutionSteps: SolutionStep[];
  finalFormatted: string;
  reagentsUsed: ReagentInfo[];
}

export interface TopicStat {
  attempted: number;
  correct: number;
}

export interface PracticeStats {
  totalAttempted: number;
  totalCorrect: number;
  currentStreak: number;
  bestStreak: number;
  byTopic: Record<CoreTopicId, TopicStat>;
}

export interface QuizConfig {
  questionCount: 5 | 10 | 15;
  topic: TopicId;
  difficulty: DifficultyFilter;
  timed: boolean;
  minutes: number;
}

export interface QuizQuestionRecord {
  problem: ChemProblem;
  userInput: string;
  parsedValue: number | null;
  isCorrect: boolean;
}

export interface PracticeAttemptRecord extends QuizQuestionRecord {
  answeredAt: string;
}

export interface QuizAttemptSummary {
  id: string;
  completedAt: string;
  elapsedSeconds: number;
  records: QuizQuestionRecord[];
}
