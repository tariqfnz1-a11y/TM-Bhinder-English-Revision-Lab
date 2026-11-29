export type AssessmentFormat =
  | 'mcq'
  | 'fill-blank'
  | 'true-false'
  | 'matching'
  | 'correct-sentence'
  | 'short-answer'
  | 'preposition'
  | 'narration'
  | 'translation'
  | 'essay';

export type DifficultyLevel = 'easy' | 'standard' | 'challenge';

export type AssessmentMode = 'practice' | 'test';

export type AssessmentTopic =
  | 'unit-1'
  | 'unit-2'
  | 'summary'
  | 'essays'
  | 'translation'
  | 'pair-of-words'
  | 'prepositions'
  | 'narration';

export interface RubricCriterion {
  id: string;
  label: string;
  marks: number;
  guide: string;
}

interface BaseQuestion {
  id: string;
  format: AssessmentFormat;
  topic: AssessmentTopic;
  topicLabel: string;
  difficulty: DifficultyLevel;
  prompt: string;
  hint?: string;
  explanation: string;
  sourceRef?: string;
}

export interface McqAssessmentQuestion extends BaseQuestion {
  format: 'mcq';
  options: [string, string, string, string];
  correctIndex: number;
}

export interface FillBlankAssessmentQuestion extends BaseQuestion {
  format: 'fill-blank';
  sentenceBefore: string;
  sentenceAfter: string;
  acceptedAnswers: string[];
  wordBank?: string[];
}

export interface TrueFalseAssessmentQuestion extends BaseQuestion {
  format: 'true-false';
  statement: string;
  isTrue: boolean;
}

export interface MatchingPairItem {
  id: string;
  left: string;
  right: string;
}

export interface MatchingAssessmentQuestion extends BaseQuestion {
  format: 'matching';
  instruction: string;
  pairs: MatchingPairItem[];
}

export interface CorrectSentenceAssessmentQuestion extends BaseQuestion {
  format: 'correct-sentence';
  incorrectSentence: string;
  acceptedAnswers: string[];
}

export interface PrepositionAssessmentQuestion extends BaseQuestion {
  format: 'preposition';
  itemNumber: number;
  headword: string;
  sentenceBefore: string;
  sentenceAfter: string;
  acceptedAnswers: string[];
  choices: [string, string, string, string];
}

export interface NarrationAssessmentQuestion extends BaseQuestion {
  format: 'narration';
  sentenceType: string;
  directSpeech: string;
  acceptedAnswers: string[];
  wordHint?: string;
}

export interface ShortAnswerAssessmentQuestion extends BaseQuestion {
  format: 'short-answer';
  maxMarks: number;
  modelAnswer: string;
  rubric: RubricCriterion[];
}

export interface TranslationAssessmentQuestion extends BaseQuestion {
  format: 'translation';
  paragraphNumber: number;
  boardReference: string;
  tenseFocus: string;
  urduContextNote: string;
  teacherUrduPassage: string;
  vocabularyClues: string[];
  verificationStatus: string;
  modelAnswer: string;
  maxMarks: number;
  rubric: RubricCriterion[];
}

export interface EssayAssessmentQuestion extends BaseQuestion {
  format: 'essay';
  essayTitle: string;
  urduTitle: string;
  targetWords: string;
  outlinePoints: string[];
  keyQuotations: string[];
  modelAnswer: string;
  maxMarks: number;
  rubric: RubricCriterion[];
}

export type AssessmentQuestion =
  | McqAssessmentQuestion
  | FillBlankAssessmentQuestion
  | TrueFalseAssessmentQuestion
  | MatchingAssessmentQuestion
  | CorrectSentenceAssessmentQuestion
  | PrepositionAssessmentQuestion
  | NarrationAssessmentQuestion
  | ShortAnswerAssessmentQuestion
  | TranslationAssessmentQuestion
  | EssayAssessmentQuestion;

/**
 * Runtime prepared question (e.g., shuffled MCQ options or shuffled matching right column)
 * without mutating the source question bank.
 */
export interface PreparedAssessmentQuestion {
  source: AssessmentQuestion;
  shuffledOptions?: string[];
  shuffledCorrectIndex?: number;
  shuffledMatchingRight?: { id: string; text: string }[];
}

export interface StudentQuestionResponse {
  selectedOptionIndex?: number;
  textAnswer?: string;
  booleanAnswer?: boolean;
  /** Maps leftPairId -> selectedRightText */
  matchingMap?: Record<string, string>;
  /** Tracks whether student checked immediate feedback in Practice Mode */
  checkedInPractice?: boolean;
  /** Flagged by student for review in Test Mode */
  flagged?: boolean;
  /** Manual self-check rubric criterion IDs selected by the student for subjective items */
  checkedRubricIds?: string[];
  /** Whether student revealed the model answer / rubric for self-checking */
  revealedModel?: boolean;
}

export interface EvaluatedQuestionResult {
  prepared: PreparedAssessmentQuestion;
  response: StudentQuestionResponse;
  isSubjective: boolean;
  isAnswered: boolean;
  /** null for subjective items (never pretend AI auto-marked them) */
  isCorrect: boolean | null;
  earnedMarks: number;
  maxMarks: number;
  studentAnswerDisplay: string;
  correctAnswerDisplay: string;
}

export interface TopicStrengthItem {
  topic: AssessmentTopic;
  topicLabel: string;
  objectiveTotal: number;
  objectiveCorrect: number;
  subjectiveCount: number;
  accuracyPercent: number | null;
  status: 'strong' | 'developing' | 'weak' | 'self-check';
}

export interface AssessmentSessionConfig {
  mode: AssessmentMode;
  topicFilter: AssessmentTopic | 'all';
  formatFilter: AssessmentFormat | 'all' | 'objective-only' | 'subjective-only';
  difficultyFilter: DifficultyLevel | 'all';
  questionCount: number; // 0 means all matching
  randomizeOrder: boolean;
  timerMinutes: number; // 0 means untimed
}
