import { DASHBOARD_SECTIONS } from '../data/dashboardSections';
import { RecentTestRecord, RevisionProgressState, SectionId } from '../types/revision';

export interface AccuracyBreakdown {
  correct: number;
  total: number;
  percent: number | null;
}

export interface WeakAreaRecommendation {
  sectionId: Exclude<SectionId, 'dashboard' | 'progress'>;
  title: string;
  reason: string;
  accuracyPercent: number | null;
  completionPercent: number;
}

export interface StudentProgressSummaryMetrics {
  mcqAccuracy: AccuracyBreakdown;
  pairMastery: {
    completedItems: number;
    totalItems: number;
    completionPercent: number;
    accuracy: AccuracyBreakdown;
  };
  prepositionMastery: {
    completedItems: number;
    totalItems: number;
    completionPercent: number;
    accuracy: AccuracyBreakdown;
  };
  narrationPerformance: {
    completedItems: number;
    totalItems: number;
    completionPercent: number;
    accuracy: AccuracyBreakdown;
  };
  translationCompleted: {
    practicedCount: number;
    totalCount: number;
    draftsCount: number;
  };
  essayCompleted: {
    practicedCount: number;
    totalCount: number;
    draftsCount: number;
  };
  recentTests: RecentTestRecord[];
  weakAreas: WeakAreaRecommendation[];
}

const ESSAY_IDS = [
  'essay-last-day',
  'essay-sports-games',
  'essay-my-house',
  'essay-courtesy',
  'essay-libraries',
];

const TRANSLATION_IDS = Array.from({ length: 10 }, (_, idx) => `trans-${idx + 1}`);

function isFlashcardOrDraftKey(key: string): boolean {
  return (
    key.includes('-fc-') ||
    key.includes('fc-') ||
    key.includes('-vc-') ||
    key.includes('writing-draft') ||
    key.startsWith('essay-item:') ||
    key.startsWith('trans-item:')
  );
}

function computePrefixAccuracy(
  answeredIds: Record<string, boolean>,
  prefixes: string[]
): AccuracyBreakdown {
  let correct = 0;
  let total = 0;

  for (const [key, val] of Object.entries(answeredIds)) {
    if (!prefixes.some((p) => key.startsWith(p))) continue;
    if (isFlashcardOrDraftKey(key)) continue;
    total += 1;
    if (val) correct += 1;
  }

  return {
    correct,
    total,
    percent: total > 0 ? Math.round((correct / total) * 100) : null,
  };
}

export function computeStudentProgressMetrics(
  progress: RevisionProgressState
): StudentProgressSummaryMetrics {
  const { answeredIds, essayNotes, sections } = progress;

  // 1. Overall MCQ / Objective accuracy across objective items
  const mcqAccuracy = computePrefixAccuracy(answeredIds, [
    'unit-item:',
    'summary-item:',
    'pow-item:',
    'prep-item:',
    'nar-item:',
    'qr-item:',
    'pt-item:',
    'sim-item:',
  ]);

  // 2. Pair of words mastery (out of 20)
  const pairRec = sections['pair-of-words'];
  const pairAccuracy = computePrefixAccuracy(answeredIds, ['pow-item:']);

  // 3. Preposition mastery (out of 30)
  const prepRec = sections.prepositions;
  const prepAccuracy = computePrefixAccuracy(answeredIds, ['prep-item:']);

  // 4. Narration performance (assertive)
  const narRec = sections.narration;
  const narAccuracy = computePrefixAccuracy(answeredIds, ['nar-item:']);

  // 5. Translation practice completed (Paragraphs 1-10)
  let transDrafts = 0;
  let transPracticed = 0;
  for (const id of TRANSLATION_IDS) {
    const hasDraft = (essayNotes[`trans-draft-${id}`] ?? '').trim().length > 0;
    if (hasDraft) transDrafts += 1;
    const hasPractice = Boolean(answeredIds[`trans-item:${id}`]);
    if (hasDraft || hasPractice) transPracticed += 1;
  }

  // 6. Essay practice completed (5 prescribed essays)
  let essayDrafts = 0;
  let essayPracticed = 0;
  for (const id of ESSAY_IDS) {
    const hasDraft = (essayNotes[id] ?? '').trim().length > 0;
    if (hasDraft) essayDrafts += 1;
    const hasPractice = Object.keys(answeredIds).some(
      (k) => k.startsWith('essay-item:') && k.includes(id)
    );
    if (hasDraft || hasPractice) essayPracticed += 1;
  }

  // 7. Recent test scores
  const recentTests = progress.recentTestScores ?? [];

  // 8. Weak areas requiring revision
  const candidates: {
    sectionId: Exclude<SectionId, 'dashboard' | 'progress'>;
    title: string;
    accuracyPercent: number | null;
    completionPercent: number;
    priorityScore: number;
    reason: string;
  }[] = [];

  const sectionPrefixLookup: Record<Exclude<SectionId, 'dashboard' | 'progress'>, string> = {
    units: 'unit-item:',
    summary: 'summary-item:',
    essays: 'essay-item:',
    translation: 'trans-item:',
    'pair-of-words': 'pow-item:',
    prepositions: 'prep-item:',
    narration: 'nar-item:',
    'quick-revision': 'qr-item:',
    'practice-tests': 'pt-item:',
    'exam-simulator': 'sim-item:',
  };

  const recentWeakTopicSet = new Set<string>();
  for (const t of recentTests.slice(0, 5)) {
    for (const wt of t.weakTopics ?? []) {
      recentWeakTopicSet.add(wt.toLowerCase());
    }
  }

  for (const card of DASHBOARD_SECTIONS) {
    if (card.id === 'progress') continue;
    const rec = sections[card.id];
    const completionPct = Math.round((rec.completedItems / Math.max(1, rec.totalItems)) * 100);
    const acc = computePrefixAccuracy(answeredIds, [sectionPrefixLookup[card.id]]);

    let reason = '';
    let priorityScore = 100;

    const flaggedInRecentTest = recentWeakTopicSet.has(card.title.toLowerCase()) ||
      Array.from(recentWeakTopicSet).some((wt) =>
        card.shortTitle.toLowerCase().includes(wt) || wt.includes(card.shortTitle.toLowerCase())
      );

    if (acc.percent !== null && acc.percent < 65) {
      priorityScore = acc.percent;
      reason = `Objective accuracy is ${acc.percent}% (${acc.correct}/${acc.total}) — practise targeted drills.`;
    } else if (flaggedInRecentTest) {
      priorityScore = 55;
      reason = 'Flagged as a weak area in a recent Practice Test session.';
    } else if (!rec.completed && completionPct < 50) {
      priorityScore = 70 + completionPct * 0.2;
      reason =
        completionPct === 0
          ? 'Not started yet — review LEARN notes and try a starter check.'
          : `Only ${completionPct}% completed (${rec.completedItems}/${rec.totalItems} items).`;
    } else if (acc.percent !== null && acc.percent < 80) {
      priorityScore = 82;
      reason = `Accuracy at ${acc.percent}% — aim for 80%+ for 3 mastery stars.`;
    }

    if (reason) {
      candidates.push({
        sectionId: card.id,
        title: card.title,
        accuracyPercent: acc.percent,
        completionPercent: completionPct,
        priorityScore,
        reason,
      });
    }
  }

  candidates.sort((a, b) => a.priorityScore - b.priorityScore);

  return {
    mcqAccuracy,
    pairMastery: {
      completedItems: pairRec.completedItems,
      totalItems: pairRec.totalItems,
      completionPercent: Math.round((pairRec.completedItems / Math.max(1, pairRec.totalItems)) * 100),
      accuracy: pairAccuracy,
    },
    prepositionMastery: {
      completedItems: prepRec.completedItems,
      totalItems: prepRec.totalItems,
      completionPercent: Math.round((prepRec.completedItems / Math.max(1, prepRec.totalItems)) * 100),
      accuracy: prepAccuracy,
    },
    narrationPerformance: {
      completedItems: narRec.completedItems,
      totalItems: narRec.totalItems,
      completionPercent: Math.round((narRec.completedItems / Math.max(1, narRec.totalItems)) * 100),
      accuracy: narAccuracy,
    },
    translationCompleted: {
      practicedCount: Math.max(
        transPracticed,
        Math.min(10, sections.translation.completed ? 10 : transPracticed)
      ),
      totalCount: 10,
      draftsCount: transDrafts,
    },
    essayCompleted: {
      practicedCount: Math.max(
        essayPracticed,
        Math.min(5, sections.essays.completed ? 5 : essayPracticed)
      ),
      totalCount: 5,
      draftsCount: essayDrafts,
    },
    recentTests,
    weakAreas: candidates.slice(0, 4).map(({ priorityScore: _p, ...rest }) => rest),
  };
}
