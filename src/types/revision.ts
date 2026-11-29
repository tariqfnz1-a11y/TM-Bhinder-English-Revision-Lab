export type SectionId =
  | 'dashboard'
  | 'units'
  | 'summary'
  | 'essays'
  | 'translation'
  | 'pair-of-words'
  | 'prepositions'
  | 'narration'
  | 'quick-revision'
  | 'practice-tests'
  | 'exam-simulator'
  | 'progress';

export type LearningMode = 'learn' | 'remember' | 'practise';

export type SectionCategory =
  | 'all'
  | 'textbook'
  | 'writing'
  | 'grammar'
  | 'assessment';

export type CardTone = 'navy' | 'sky' | 'teal' | 'orange' | 'amber';

export interface DashboardSectionCard {
  id: Exclude<SectionId, 'dashboard'>;
  title: string;
  shortTitle: string;
  urduTitle?: string;
  subtitle: string;
  category: Exclude<SectionCategory, 'all'>;
  tone: CardTone;
  iconName:
    | 'BookOpen'
    | 'FileText'
    | 'PenTool'
    | 'Languages'
    | 'ArrowLeftRight'
    | 'Compass'
    | 'MessageSquareQuote'
    | 'Zap'
    | 'ClipboardCheck'
    | 'Timer'
    | 'Award';
  targetItems: number;
  memoryTip: string;
  boardWeight: string;
}

export interface QuizQuestion {
  id: string;
  category?: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface FlashcardItem {
  id: string;
  frontTitle: string;
  frontSubtitle?: string;
  frontUrdu?: string;
  backMeaning: string;
  backTrick: string;
  backExample?: string;
}

export interface ExamPaperSection {
  questionNo: string;
  title: string;
  marks: number;
  timeHint: string;
  choiceRule: string;
}

export interface SectionProgressRecord {
  completedItems: number;
  totalItems: number;
  bestScore: number;
  attempts: number;
  completed: boolean;
  starsEarned: number;
  modesVisited?: LearningMode[];
  lastVisitedAt?: string;
}

export interface RecentTestRecord {
  id: string;
  title: string;
  mode: 'practice' | 'test' | 'teacher-custom';
  dateIso: string;
  objectiveCorrect: number;
  objectiveTotal: number;
  scorePercent: number | null;
  subjectiveCount: number;
  weakTopics: string[];
}

export interface RevisionProgressState {
  theme: 'light' | 'dark';
  sections: Record<Exclude<SectionId, 'dashboard' | 'progress'>, SectionProgressRecord>;
  answeredIds: Record<string, boolean>;
  essayNotes: Record<string, string>;
  totalStars: number;
  recentTestScores: RecentTestRecord[];
  lastActiveSection?: Exclude<SectionId, 'dashboard' | 'progress'>;
  lastActiveAt?: string;
}
