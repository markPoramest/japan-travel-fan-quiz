export type KnowledgeCategory =
  | 'trains'
  | 'geography'
  | 'food'
  | 'culture'
  | 'seasons';

export type QuestionCategory = KnowledgeCategory | 'experience';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface ExperienceOption {
  id: string;
  text: string;
  weight: 1 | 2 | 3 | 4;
  reaction: string;
}

export interface ExperienceQuestion {
  id: number;
  type: 'experience';
  category: 'experience';
  question: string;
  subtitle?: string;
  options: [ExperienceOption, ExperienceOption, ExperienceOption, ExperienceOption];
}

export interface KnowledgeOption {
  id: string;
  text: string;
}

export interface KnowledgeQuestion {
  id: number;
  type: 'knowledge';
  category: KnowledgeCategory;
  difficulty: Difficulty;
  question: string;
  options: [KnowledgeOption, KnowledgeOption, KnowledgeOption, KnowledgeOption];
  correctOptionId: string;
  triviaTip: string;
}

export type QuizQuestion = ExperienceQuestion | KnowledgeQuestion;

export interface UserAnswer {
  questionId: number;
  type: 'experience' | 'knowledge';
  category: QuestionCategory;
  selectedOptionId: string;
  isCorrect?: boolean;
  experienceWeight?: number;
}

export interface CategoryScore {
  category: KnowledgeCategory;
  label: string;
  shortLabel: string;
  correct: number;
  total: number;
  percentage: number;
}

export interface TravelerTier {
  id: string;
  level: 1 | 2 | 3 | 4 | 5;
  title: string;
  japaneseStamp: string;
  subtitle: string;
  minScore: number;
  maxScore: number;
  description: string;
  travelStyle: string;
  recommendedNext: string;
}

export interface QuizResultSummary {
  totalScore: number; // 0 - 100
  knowledgeCorrect: number;
  knowledgeTotal: number;
  knowledgePercent: number;
  experienceScore: number;
  experienceMax: number;
  experiencePercent: number;
  categoryScores: CategoryScore[];
  tier: TravelerTier;
}
