export type Module = 'func' | 'trig' | 'calc' | 'num' | 'par' | 'mod';

export type Priority = 'high' | 'medium' | 'low';

export type ItemType = 'knowledge' | 'learn' | 'practice' | 'exam';

export type ItemStatus = 'pending' | 'in_progress' | 'completed' | 'skipped';

export type DayStatus = 'locked' | 'available' | 'in_progress' | 'completed';

export interface OnboardingData {
  targetScore: number;
  daysAvailable: number;
}

export interface DiagnosticAnswer {
  questionId: string;
  selectedOption: string;
  isCorrect: boolean;
  timeSpent: number;
}

export interface DiagnosticResult {
  completed: boolean;
  answers: DiagnosticAnswer[];
  moduleScores: Record<string, number>;
  totalScore: number;
  moduleMasteryBands?: Record<string, 'none' | 'basic' | 'intermediate' | 'strong'>;
  knowledgeMasteryMap?: Record<string, number>;
}

export interface KnowledgePoint {
  id: string;
  module: Module;
  l1Module: string;
  l2Topic: string;
  l3MethodFamily: string;
  title: string;
  description: string;
  content: string;
  difficulty: number;
  studyTime: number;
  connectivity: number;
  avgMarks: number;
  frequency: number;
  priorityScore: number;
  efficiencyScore: number;
  prerequisites: string[];
  notes: string;
  scoreWeight: number;
  learnability: number;
  examFrequency: number;
  estimatedMinutes: number;
  tips: string[];
  plannable?: boolean;
  parentId?: string;
  tier?: number;
  lane?: number;
}

export interface Question {
  id: string;
  knowledgeId: string;
  module: Module;
  type: 'single';
  question: string;
  options: { id: string; text: string }[];
  correctAnswers: string[];
  explanation: string;
  isExamQuestion: boolean;
  sourceYear?: string;
  sourcePaper?: string;
  sourceQuestionNumber?: number;
  sourceSnippet?: string;
  diagram?: QuestionDiagram;
}

export type QuestionDiagram =
  | {
      kind: 'modulus';
      expression: string;
      a: number;
      h: number;
      k: number;
      xDomain: [number, number];
      yDomain: [number, number];
      highlightPoint?: { x: number; y: number; label?: string };
    }
  | {
      kind: 'line';
      expression: string;
      xDomain: [number, number];
      yDomain: [number, number];
      points?: { x: number; y: number; label?: string }[];
      xLabel?: string;
      yLabel?: string;
    }
  | {
      kind: 'cubic';
      expression: string;
      a: number;
      b: number;
      c: number;
      d: number;
      xDomain: [number, number];
      yDomain: [number, number];
      highlightPoints?: { x: number; y: number; label?: string }[];
    };

export interface LearningItem {
  id: string;
  knowledgeId: string;
  type: ItemType;
  title: string;
  description: string;
  estimatedMinutes: number;
  priority: Priority;
  status: ItemStatus;
  content?: string;
  questions?: Question[];
  practiceQuestions?: Question[];
  examQuestions?: Question[];
  roiScore?: number;
  skipReason?: string;
}

export interface DayPlan {
  day: number;
  title: string;
  subtitle: string;
  items: LearningItem[];
  estimatedHours: number;
  status: DayStatus;
  completedItems: number;
  modules: string[];
}

export interface KnowledgeState {
  mastery: number;
  practiced: boolean;
  skipped: boolean;
  skipReason?: string;
  lastReviewed?: string;
  practiceCorrect?: number;
  practiceTotal?: number;
  examCorrect?: number;
  examTotal?: number;
}

export interface DailyReport {
  day: number;
  date: string;
  completedCount: number;
  skippedCount: number;
  totalItems: number;
  totalTimeMinutes: number;
  weakPoints: { knowledgeId: string; title: string; correct: number; total: number; mastery: number }[];
  strongPoints: { knowledgeId: string; title: string; correct: number; total: number; mastery: number }[];
  allPoints: { knowledgeId: string; title: string; correct: number; total: number; mastery: number }[];
  overallAccuracy: number;
}

export interface PracticeRecord {
  knowledgeId: string;
  correct: number;
  total: number;
  timestamp: string;
}

export interface PlanResetSnapshot {
  onboarding: OnboardingData | null;
  diagnostic: DiagnosticResult | null;
  learningPlan: DayPlan[];
  currentDayIndex: number;
  currentItemIndex: number;
  knowledgeState: Record<string, KnowledgeState>;
  userAnswers: Record<string, string[]>;
  practiceRecords: PracticeRecord[];
  currentReport: DailyReport | null;
  postponedItems: string[];
}

export interface AppState {
  currentView: 'welcome' | 'auth' | 'onboarding' | 'diagnostic' | 'plan' | 'learning' | 'report';
  currentUser: string | null;
  onboarding: OnboardingData | null;
  diagnostic: DiagnosticResult | null;
  learningPlan: DayPlan[];
  currentDayIndex: number;
  currentItemIndex: number;
  knowledgeState: Record<string, KnowledgeState>;
  userAnswers: Record<string, string[]>;
  practiceRecords: PracticeRecord[];
  currentReport: DailyReport | null;
  postponedItems: string[];
  baselineSnapshot: PlanResetSnapshot | null;
}
