import {
  AssessmentFormat,
  AssessmentQuestion,
  AssessmentSessionConfig,
  AssessmentTopic,
  EvaluatedQuestionResult,
  PreparedAssessmentQuestion,
  StudentQuestionResponse,
  TopicStrengthItem,
} from '../types/assessment';

export const FORMAT_LABELS: Record<AssessmentFormat, string> = {
  mcq: 'Multiple Choice',
  'fill-blank': 'Fill in the Blanks',
  'true-false': 'True or False',
  matching: 'Matching Pairs',
  'correct-sentence': 'Correct the Sentence',
  'short-answer': 'Short Answer',
  preposition: 'Prepositions',
  narration: 'Narration (Assertive)',
  translation: 'Translation Writing',
  essay: 'Essay Writing',
};

export const TOPIC_LABELS: Record<AssessmentTopic, string> = {
  'unit-1': 'Textbook Unit 1',
  'unit-2': 'Textbook Unit 2',
  summary: 'Summary (My Beloved Pakistan)',
  essays: 'Essays (5 Prescribed)',
  translation: 'Translation (P1–10)',
  'pair-of-words': 'Pair of Words (1–20)',
  prepositions: 'Prepositions (1–30)',
  narration: 'Narration (Assertive)',
};

export const SUBJECTIVE_FORMATS = new Set<AssessmentFormat>([
  'short-answer',
  'translation',
  'essay',
]);

export function isSubjectiveFormat(format: AssessmentFormat): boolean {
  return SUBJECTIVE_FORMATS.has(format);
}

/**
 * Pure Fisher-Yates shuffle returning a new array without mutating input.
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

/**
 * Shuffles MCQ options while accurately preserving the correct answer key.
 */
export function prepareQuestion(source: AssessmentQuestion): PreparedAssessmentQuestion {
  if (source.format === 'mcq') {
    const tagged = source.options.map((text, idx) => ({
      text,
      isCorrect: idx === source.correctIndex,
    }));
    const shuffled = shuffleArray(tagged);
    return {
      source,
      shuffledOptions: shuffled.map((item) => item.text),
      shuffledCorrectIndex: shuffled.findIndex((item) => item.isCorrect),
    };
  }

  if (source.format === 'matching') {
    const rightItems = source.pairs.map((p) => ({ id: p.id, text: p.right }));
    return {
      source,
      shuffledMatchingRight: shuffleArray(rightItems),
    };
  }

  if (source.format === 'preposition') {
    return {
      source,
      shuffledOptions: shuffleArray(source.choices),
    };
  }

  return { source };
}

/**
 * Normalizes student text answers deterministically for objective key checking:
 * - normalizes curly quotes/apostrophes to straight ASCII
 * - lowercases & collapses repeated whitespace
 * - trims trailing period/exclamation/whitespace
 */
export function normalizeTextKey(raw: string): string {
  return raw
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[.]+$/g, '')
    .toLowerCase();
}

export function isResponseProvided(
  q: AssessmentQuestion,
  response?: StudentQuestionResponse
): boolean {
  if (!response) return false;
  switch (q.format) {
    case 'mcq':
      return typeof response.selectedOptionIndex === 'number';
    case 'true-false':
      return typeof response.booleanAnswer === 'boolean';
    case 'matching':
      return (
        !!response.matchingMap &&
        Object.keys(response.matchingMap).length === q.pairs.length
      );
    case 'fill-blank':
    case 'correct-sentence':
    case 'preposition':
    case 'narration':
    case 'short-answer':
    case 'translation':
    case 'essay':
      return (response.textAnswer ?? '').trim().length > 0;
  }
}

export function evaluateQuestion(
  prepared: PreparedAssessmentQuestion,
  response: StudentQuestionResponse = {}
): EvaluatedQuestionResult {
  const q = prepared.source;
  const answered = isResponseProvided(q, response);

  if (q.format === 'mcq') {
    const options = prepared.shuffledOptions ?? q.options;
    const correctIdx = prepared.shuffledCorrectIndex ?? q.correctIndex;
    const chosenIdx = response.selectedOptionIndex;
    const isCorrect = typeof chosenIdx === 'number' ? chosenIdx === correctIdx : false;
    return {
      prepared,
      response,
      isSubjective: false,
      isAnswered: answered,
      isCorrect: answered ? isCorrect : false,
      earnedMarks: answered && isCorrect ? 1 : 0,
      maxMarks: 1,
      studentAnswerDisplay:
        typeof chosenIdx === 'number' ? options[chosenIdx] ?? '—' : 'Not answered',
      correctAnswerDisplay: options[correctIdx] ?? q.options[q.correctIndex],
    };
  }

  if (q.format === 'true-false') {
    const chosen = response.booleanAnswer;
    const isCorrect = typeof chosen === 'boolean' ? chosen === q.isTrue : false;
    return {
      prepared,
      response,
      isSubjective: false,
      isAnswered: answered,
      isCorrect: answered ? isCorrect : false,
      earnedMarks: answered && isCorrect ? 1 : 0,
      maxMarks: 1,
      studentAnswerDisplay:
        typeof chosen === 'boolean' ? (chosen ? 'True' : 'False') : 'Not answered',
      correctAnswerDisplay: q.isTrue ? 'True' : 'False',
    };
  }

  if (q.format === 'fill-blank' || q.format === 'preposition') {
    const raw = (response.textAnswer ?? '').trim();
    const norm = normalizeTextKey(raw);
    const isCorrect =
      raw.length > 0 &&
      q.acceptedAnswers.some((ans) => normalizeTextKey(ans) === norm);
    return {
      prepared,
      response,
      isSubjective: false,
      isAnswered: answered,
      isCorrect: answered ? isCorrect : false,
      earnedMarks: answered && isCorrect ? 1 : 0,
      maxMarks: 1,
      studentAnswerDisplay: raw || 'Not answered',
      correctAnswerDisplay: q.acceptedAnswers[0],
    };
  }

  if (q.format === 'correct-sentence' || q.format === 'narration') {
    const raw = (response.textAnswer ?? '').trim();
    const norm = normalizeTextKey(raw);
    const isCorrect =
      raw.length > 0 &&
      q.acceptedAnswers.some((ans) => normalizeTextKey(ans) === norm);
    return {
      prepared,
      response,
      isSubjective: false,
      isAnswered: answered,
      isCorrect: answered ? isCorrect : false,
      earnedMarks: answered && isCorrect ? 1 : 0,
      maxMarks: 1,
      studentAnswerDisplay: raw || 'Not answered',
      correctAnswerDisplay: q.acceptedAnswers[0],
    };
  }

  if (q.format === 'matching') {
    const map = response.matchingMap ?? {};
    const allMatched = q.pairs.every((p) => map[p.id] === p.right);
    const matchedSummary = q.pairs
      .map((p) => `${p.left} → ${map[p.id] ?? '—'}`)
      .join(' | ');
    const correctSummary = q.pairs.map((p) => `${p.left} → ${p.right}`).join(' | ');
    return {
      prepared,
      response,
      isSubjective: false,
      isAnswered: answered,
      isCorrect: answered && allMatched,
      earnedMarks: answered && allMatched ? 1 : 0,
      maxMarks: 1,
      studentAnswerDisplay: answered ? matchedSummary : 'Incomplete / Not answered',
      correctAnswerDisplay: correctSummary,
    };
  }

  // Subjective formats: short-answer, translation, essay
  // NEVER award automatic AI marks; only count explicit manual teacher-rubric self-check marks.
  const checkedIds = new Set(response.checkedRubricIds ?? []);
  const selfCheckedMarks = q.rubric.reduce(
    (sum, item) => (checkedIds.has(item.id) ? sum + item.marks : sum),
    0
  );

  return {
    prepared,
    response,
    isSubjective: true,
    isAnswered: answered,
    isCorrect: null,
    earnedMarks: selfCheckedMarks,
    maxMarks: q.maxMarks,
    studentAnswerDisplay: (response.textAnswer ?? '').trim() || 'Not written',
    correctAnswerDisplay: q.modelAnswer,
  };
}

export function selectSessionQuestions(
  bank: AssessmentQuestion[],
  config: AssessmentSessionConfig
): PreparedAssessmentQuestion[] {
  const filtered = bank.filter((q) => {
    if (config.topicFilter !== 'all' && q.topic !== config.topicFilter) return false;
    if (config.difficultyFilter !== 'all' && q.difficulty !== config.difficultyFilter) {
      return false;
    }
    if (config.formatFilter === 'objective-only' && isSubjectiveFormat(q.format)) {
      return false;
    }
    if (config.formatFilter === 'subjective-only' && !isSubjectiveFormat(q.format)) {
      return false;
    }
    if (
      config.formatFilter !== 'all' &&
      config.formatFilter !== 'objective-only' &&
      config.formatFilter !== 'subjective-only' &&
      q.format !== config.formatFilter
    ) {
      return false;
    }
    return true;
  });

  const ordered = config.randomizeOrder ? shuffleArray(filtered) : [...filtered];
  const sliced =
    config.questionCount > 0 ? ordered.slice(0, config.questionCount) : ordered;

  return sliced.map(prepareQuestion);
}

export function computeTopicStrengths(
  results: EvaluatedQuestionResult[]
): TopicStrengthItem[] {
  const map = new Map<
    AssessmentTopic,
    {
      topicLabel: string;
      objectiveTotal: number;
      objectiveCorrect: number;
      subjectiveCount: number;
    }
  >();

  for (const r of results) {
    const { topic, topicLabel } = r.prepared.source;
    const entry = map.get(topic) ?? {
      topicLabel,
      objectiveTotal: 0,
      objectiveCorrect: 0,
      subjectiveCount: 0,
    };

    if (r.isSubjective) {
      entry.subjectiveCount += 1;
    } else {
      entry.objectiveTotal += 1;
      if (r.isCorrect) entry.objectiveCorrect += 1;
    }
    map.set(topic, entry);
  }

  const list: TopicStrengthItem[] = [];
  for (const [topic, entry] of map.entries()) {
    const accuracyPercent =
      entry.objectiveTotal > 0
        ? Math.round((entry.objectiveCorrect / entry.objectiveTotal) * 100)
        : null;

    let status: TopicStrengthItem['status'] = 'self-check';
    if (accuracyPercent !== null) {
      if (accuracyPercent >= 75) status = 'strong';
      else if (accuracyPercent >= 50) status = 'developing';
      else status = 'weak';
    }

    list.push({
      topic,
      topicLabel: entry.topicLabel,
      objectiveTotal: entry.objectiveTotal,
      objectiveCorrect: entry.objectiveCorrect,
      subjectiveCount: entry.subjectiveCount,
      accuracyPercent,
      status,
    });
  }

  // Sort weaknesses first so students immediately see where to focus
  const priority: Record<TopicStrengthItem['status'], number> = {
    weak: 0,
    developing: 1,
    'self-check': 2,
    strong: 3,
  };
  return list.sort((a, b) => priority[a.status] - priority[b.status]);
}

export function countWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

export function formatTimerSeconds(sec: number): string {
  const safe = Math.max(0, sec);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
