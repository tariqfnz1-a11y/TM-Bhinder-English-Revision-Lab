import { useMemo, useState } from 'react';
import {
  BookOpenCheck,
  ClipboardList,
  FileCheck2,
  KeyRound,
  Play,
  Printer,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
} from 'lucide-react';
import { T1_ASSESSMENT_BANK } from '../../data/assessmentBank';
import { DASHBOARD_SECTIONS } from '../../data/dashboardSections';
import {
  AssessmentQuestion,
  AssessmentTopic,
  DifficultyLevel,
} from '../../types/assessment';
import { RecentTestRecord, RevisionProgressState } from '../../types/revision';
import {
  FORMAT_LABELS,
  isSubjectiveFormat,
  shuffleArray,
  TOPIC_LABELS,
} from '../../utils/assessmentUtils';
import { StudentProgressSummaryMetrics } from '../../utils/progressMetrics';
import { AssessmentEngine, CompletedSessionSummary } from '../assessment/AssessmentEngine';

export type StudioViewMode =
  | 'test-paper'
  | 'answer-key'
  | 'interactive-test'
  | 'performance-summary';

interface TeacherStudioProps {
  progress: RevisionProgressState;
  metrics: StudentProgressSummaryMetrics;
  overallPercent: number;
  completedSectionsCount: number;
  totalSectionsCount: number;
  maxStars: number;
  initialViewMode?: StudioViewMode;
  onRecordPracticeAnswer: (questionId: string, isCorrect: boolean, scorePercent?: number) => void;
  onRecordTestSession: (summary: CompletedSessionSummary) => void;
  onRequestReset: () => void;
}

const ALL_TOPICS: AssessmentTopic[] = [
  'unit-1',
  'unit-2',
  'summary',
  'essays',
  'translation',
  'pair-of-words',
  'prepositions',
  'narration',
];

function isSubjectiveQuestion(
  q: AssessmentQuestion
): q is Extract<AssessmentQuestion, { format: 'short-answer' | 'translation' | 'essay' }> {
  return q.format === 'short-answer' || q.format === 'translation' || q.format === 'essay';
}

function getPrintableMarks(q: AssessmentQuestion): number {
  if (isSubjectiveQuestion(q)) return q.maxMarks;
  return 1;
}

function getPrintableAnswer(q: AssessmentQuestion): string {
  switch (q.format) {
    case 'mcq':
      return `${String.fromCharCode(65 + q.correctIndex)}. ${q.options[q.correctIndex]}`;
    case 'true-false':
      return q.isTrue ? 'True' : 'False';
    case 'fill-blank':
    case 'preposition':
    case 'correct-sentence':
    case 'narration':
      return q.acceptedAnswers.join(' / ');
    case 'matching':
      return q.pairs.map((p) => `${p.left} → ${p.right}`).join(' | ');
    case 'short-answer':
    case 'translation':
    case 'essay':
      return q.modelAnswer;
  }
}

export function TeacherStudio({
  progress,
  metrics,
  overallPercent,
  completedSectionsCount,
  totalSectionsCount,
  maxStars,
  initialViewMode = 'test-paper',
  onRecordPracticeAnswer,
  onRecordTestSession,
  onRequestReset,
}: TeacherStudioProps) {
  const bank = T1_ASSESSMENT_BANK as AssessmentQuestion[];

  const [selectedTopics, setSelectedTopics] = useState<AssessmentTopic[]>(ALL_TOPICS);
  const [difficulty, setDifficulty] = useState<DifficultyLevel | 'all'>('all');
  const [formatScope, setFormatScope] = useState<'all' | 'objective-only' | 'subjective-only'>(
    'all'
  );
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [paperTitle, setPaperTitle] = useState<string>(
    'Class 10 · Term 1 English Practice Paper (BISE Lahore)'
  );
  const [shuffleOrder, setShuffleOrder] = useState(true);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [viewMode, setViewMode] = useState<StudioViewMode>(initialViewMode);

  const matchingPool = useMemo(() => {
    const topicSet = new Set(selectedTopics);
    return bank.filter((q) => {
      if (!topicSet.has(q.topic)) return false;
      if (difficulty !== 'all' && q.difficulty !== difficulty) return false;
      if (formatScope === 'objective-only' && isSubjectiveFormat(q.format)) return false;
      if (formatScope === 'subjective-only' && !isSubjectiveFormat(q.format)) return false;
      return true;
    });
  }, [bank, selectedTopics, difficulty, formatScope]);

  const generatedQuestions = useMemo(() => {
    // Recompute deterministically whenever filters or shuffleSeed change
    void shuffleSeed;
    const ordered = shuffleOrder ? shuffleArray(matchingPool) : [...matchingPool];
    return questionCount > 0 ? ordered.slice(0, questionCount) : ordered;
  }, [matchingPool, shuffleOrder, questionCount, shuffleSeed]);

  const totalPaperMarks = useMemo(
    () => generatedQuestions.reduce((sum, q) => sum + getPrintableMarks(q), 0),
    [generatedQuestions]
  );

  const toggleTopic = (topic: AssessmentTopic) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handlePrint = () => {
    window.print();
  };

  const formatRecentDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return iso;
    }
  };

  const renderModeBadge = (mode: RecentTestRecord['mode']) => {
    if (mode === 'teacher-custom') return 'Teacher Custom';
    if (mode === 'test') return 'Test Mode';
    return 'Practice';
  };

  return (
    <div className="space-y-6">
      {/* Studio Controls Panel (hidden when printing) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 print:hidden dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              TEACHER REVIEW &amp; PRINT STUDIO · NO LOGIN REQUIRED
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[#0f294a] dark:text-white">
              Custom Test Paper Builder, Answer Keys &amp; Printable Reports
            </h3>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              Select Term 1 topics, difficulty, and question count to launch an interactive test or
              print a clean worksheet, answer key, or student progress summary.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              disabled={viewMode === 'interactive-test' || (viewMode !== 'performance-summary' && generatedQuestions.length === 0)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0f294a] px-4 py-2 text-xs font-bold text-white transition hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-sky-600 dark:hover:bg-sky-500"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print / Save as PDF
            </button>

            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-orange-300 bg-orange-50 px-3.5 py-2 text-xs font-bold text-orange-800 hover:bg-orange-100 dark:border-orange-800/60 dark:bg-orange-950/40 dark:text-orange-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Progress
            </button>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
          {(
            [
              { id: 'test-paper', label: 'Printable Test Paper', icon: ClipboardList },
              { id: 'answer-key', label: 'Printable Answer Key', icon: KeyRound },
              { id: 'performance-summary', label: 'Printable Progress Summary', icon: FileCheck2 },
              { id: 'interactive-test', label: 'Run Created Test Interactively', icon: Play },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = viewMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setViewMode(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-teal-600 text-white shadow-2xs'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Builder Filter Controls (shown for test-paper / answer-key / interactive-test) */}
        {viewMode !== 'performance-summary' && (
          <div className="mt-5 space-y-4 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                <SlidersHorizontal className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                Topic-wise Question Selection ({selectedTopics.length}/{ALL_TOPICS.length} Topics)
              </span>
              <div className="flex items-center gap-2 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setSelectedTopics(ALL_TOPICS)}
                  className="text-sky-700 hover:underline dark:text-sky-400"
                >
                  Select All
                </button>
                <span className="text-slate-300 dark:text-slate-700">·</span>
                <button
                  type="button"
                  onClick={() => setSelectedTopics([])}
                  className="text-slate-500 hover:underline dark:text-slate-400"
                >
                  Clear
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {ALL_TOPICS.map((topic) => {
                const checked = selectedTopics.includes(topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => toggleTopic(topic)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                      checked
                        ? 'border-sky-600 bg-sky-50 text-[#0f294a] dark:border-sky-500 dark:bg-sky-950/50 dark:text-sky-200'
                        : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {checked ? '✓ ' : ''}
                    {TOPIC_LABELS[topic]}
                  </button>
                );
              })}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {/* Paper Title */}
              <div>
                <label
                  htmlFor="ts-paper-title"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Test Paper Heading
                </label>
                <input
                  id="ts-paper-title"
                  type="text"
                  value={paperTitle}
                  onChange={(e) => setPaperTitle(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              {/* Difficulty */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Difficulty Level
                </label>
                <div className="mt-1.5 grid grid-cols-4 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                  {(['all', 'easy', 'standard', 'challenge'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setDifficulty(lvl)}
                      className={`rounded-lg py-1.5 text-xs font-bold capitalize transition ${
                        difficulty === lvl
                          ? 'bg-white text-[#0f294a] shadow-2xs dark:bg-slate-900 dark:text-white'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {lvl === 'all' ? 'All' : lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Format Scope */}
              <div>
                <label
                  htmlFor="ts-format-scope"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Question Scope
                </label>
                <select
                  id="ts-format-scope"
                  value={formatScope}
                  onChange={(e) =>
                    setFormatScope(
                      e.target.value as 'all' | 'objective-only' | 'subjective-only'
                    )
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="all">Objective + Writing (All Formats)</option>
                  <option value="objective-only">Auto-Scored Objective Only</option>
                  <option value="subjective-only">Short Answer, Translation &amp; Essays</option>
                </select>
              </div>

              {/* Count & Reshuffle */}
              <div>
                <label
                  htmlFor="ts-question-count"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Number of Questions
                </label>
                <div className="mt-1.5 flex items-center gap-2">
                  <select
                    id="ts-question-count"
                    value={questionCount}
                    onChange={(e) => setQuestionCount(Number(e.target.value))}
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value={5}>5 Questions</option>
                    <option value={10}>10 Questions</option>
                    <option value={15}>15 Questions</option>
                    <option value={20}>20 Questions</option>
                    <option value={0}>All Matching ({matchingPool.length})</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => {
                      setShuffleOrder(true);
                      setShuffleSeed((s) => s + 1);
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#0f294a] hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300"
                    title="Pick a fresh random selection"
                  >
                    <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                    Shuffle
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
              <span>
                Showing <strong className="font-mono-num">{generatedQuestions.length}</strong> of{' '}
                <strong className="font-mono-num">{matchingPool.length}</strong> matching Term 1
                items · Total Paper Marks:{' '}
                <strong className="font-mono-num text-teal-700 dark:text-teal-400">
                  {totalPaperMarks}
                </strong>
              </span>
              {viewMode === 'interactive-test' && (
                <span className="font-semibold text-teal-700 dark:text-teal-400">
                  Interactive mode uses the exact {generatedQuestions.length} questions generated above.
                </span>
              )}
            </div>
          </div>
        )}
      </section>

      {/* ================================================================= */}
      {/* VIEW 1: PRINTABLE TEST PAPER                                      */}
      {/* ================================================================= */}
      {viewMode === 'test-paper' && (
        <section className="print-paper rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 print:border-0 print:p-0 dark:border-slate-800 dark:bg-slate-900">
          {generatedQuestions.length === 0 ? (
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
              Select at least one Term 1 topic above to generate a printable test paper.
            </p>
          ) : (
            <div className="space-y-6">
              {/* Formal Printable Paper Header */}
              <header className="border-b-2 border-[#0f294a] pb-4 dark:border-slate-600 print:border-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-widest text-sky-700 dark:text-sky-400 print:text-slate-700">
                      TM Bhinder – English Revision Lab · Term 1 Assessment
                    </p>
                    <h2 className="mt-1 text-xl font-extrabold text-[#0f294a] dark:text-white print:text-slate-950">
                      {paperTitle || 'Class 10 · Term 1 English Practice Paper'}
                    </h2>
                  </div>
                  <div className="font-mono-num text-right text-xs font-bold text-slate-700 dark:text-slate-300 print:text-slate-900">
                    <div>Questions: {generatedQuestions.length}</div>
                    <div>Total Marks: {totalPaperMarks}</div>
                  </div>
                </div>

                {/* Blank lines for physical paper only (never stored in app) */}
                <div className="mt-4 grid gap-3 border-t border-slate-200 pt-3 text-xs font-bold text-slate-700 sm:grid-cols-3 dark:border-slate-700 dark:text-slate-300 print:border-slate-300 print:text-slate-900">
                  <div>Name: __________________________</div>
                  <div>Roll No: _______________</div>
                  <div>Date: _______________</div>
                </div>
              </header>

              {/* Questions List */}
              <ol className="space-y-5">
                {generatedQuestions.map((q, idx) => (
                  <li
                    key={q.id}
                    className="print-avoid-break rounded-xl border border-slate-200 p-4 dark:border-slate-800 print:border-slate-300"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 print:text-slate-600">
                      <span>
                        Q{idx + 1} · {q.topicLabel} · {FORMAT_LABELS[q.format]} ({q.difficulty})
                      </span>
                      <span className="font-mono-num">
                        [{getPrintableMarks(q)} {getPrintableMarks(q) === 1 ? 'Mark' : 'Marks'}]
                      </span>
                    </div>

                    <p className="mt-1.5 text-sm font-bold text-[#0f294a] dark:text-white print:text-slate-950">
                      {q.prompt}
                    </p>

                    {q.format === 'mcq' && (
                      <div className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                        {q.options.map((opt, oIdx) => (
                          <p
                            key={`${q.id}-opt-${oIdx}`}
                            className="text-xs font-medium text-slate-700 dark:text-slate-300 print:text-slate-900"
                          >
                            ({String.fromCharCode(65 + oIdx)}) {opt}
                          </p>
                        ))}
                      </div>
                    )}

                    {(q.format === 'fill-blank' || q.format === 'preposition') && (
                      <div className="mt-2 space-y-1.5">
                        <p className="text-sm text-slate-800 dark:text-slate-200 print:text-slate-950">
                          {q.sentenceBefore} _______________ {q.sentenceAfter}
                        </p>
                        {q.format === 'preposition' && (
                          <p className="text-xs text-slate-500 dark:text-slate-400 print:text-slate-700">
                            Options: {q.choices.join(' · ')}
                          </p>
                        )}
                      </div>
                    )}

                    {q.format === 'true-false' && (
                      <div className="mt-2 flex items-center justify-between gap-4 text-sm text-slate-800 dark:text-slate-200 print:text-slate-950">
                        <span>{q.statement}</span>
                        <span className="font-mono-num shrink-0 text-xs font-bold">
                          [ True / False ]
                        </span>
                      </div>
                    )}

                    {q.format === 'correct-sentence' && (
                      <div className="mt-2 space-y-2 text-xs">
                        <p className="font-semibold text-orange-800 dark:text-orange-300 print:text-slate-800">
                          Incorrect: {q.incorrectSentence}
                        </p>
                        <div className="border-b border-dashed border-slate-300 pt-4 print:border-slate-400" />
                      </div>
                    )}

                    {q.format === 'narration' && (
                      <div className="mt-2 space-y-2 text-xs">
                        <p className="font-semibold text-slate-800 dark:text-slate-200 print:text-slate-950">
                          Direct: &ldquo;{q.directSpeech}&rdquo;
                        </p>
                        <div className="border-b border-dashed border-slate-300 pt-4 print:border-slate-400" />
                      </div>
                    )}

                    {q.format === 'matching' && (
                      <div className="mt-2 grid gap-2 sm:grid-cols-2 text-xs text-slate-800 dark:text-slate-200 print:text-slate-950">
                        <div>
                          <p className="font-bold">Column A</p>
                          <ul className="mt-1 space-y-1">
                            {q.pairs.map((p, pIdx) => (
                              <li key={p.id}>
                                {pIdx + 1}. {p.left}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-bold">Column B</p>
                          <ul className="mt-1 space-y-1">
                            {[...q.pairs]
                              .sort((a, b) => a.right.localeCompare(b.right))
                              .map((p, pIdx) => (
                                <li key={`${p.id}-r`}>
                                  ({String.fromCharCode(97 + pIdx)}) {p.right}
                                </li>
                              ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {q.format === 'translation' && (
                      <div className="mt-2 space-y-2">
                        <p
                          dir="rtl"
                          className="font-urdu rounded-lg bg-slate-50 p-3 text-right text-base text-[#0f294a] dark:bg-slate-800 dark:text-slate-100 print:bg-slate-50 print:text-slate-950"
                        >
                          {q.teacherUrduPassage}
                        </p>
                        <div className="space-y-4 pt-2">
                          <div className="border-b border-dashed border-slate-300" />
                          <div className="border-b border-dashed border-slate-300" />
                          <div className="border-b border-dashed border-slate-300" />
                        </div>
                      </div>
                    )}

                    {(q.format === 'short-answer' || q.format === 'essay') && (
                      <div className="mt-2 space-y-4 pt-2">
                        {q.format === 'essay' && (
                          <p className="text-xs text-slate-600 dark:text-slate-300 print:text-slate-700">
                            Outline Hints: {q.outlinePoints.join(' · ')} ({q.targetWords})
                          </p>
                        )}
                        <div className="border-b border-dashed border-slate-300" />
                        <div className="border-b border-dashed border-slate-300" />
                        {q.format === 'essay' && (
                          <>
                            <div className="border-b border-dashed border-slate-300" />
                            <div className="border-b border-dashed border-slate-300" />
                          </>
                        )}
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>
      )}

      {/* ================================================================= */}
      {/* VIEW 2: PRINTABLE ANSWER KEY & MARKING RUBRICS                    */}
      {/* ================================================================= */}
      {viewMode === 'answer-key' && (
        <section className="print-paper rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 print:border-0 print:p-0 dark:border-slate-800 dark:bg-slate-900">
          {generatedQuestions.length === 0 ? (
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
              Select at least one Term 1 topic above to generate a printable answer key.
            </p>
          ) : (
            <div className="space-y-5">
              <header className="border-b-2 border-teal-700 pb-4 dark:border-teal-600 print:border-slate-900">
                <p className="text-xs font-extrabold uppercase tracking-widest text-teal-700 dark:text-teal-400 print:text-slate-700">
                  TEACHER ANSWER KEY &amp; MARKING RUBRICS · TM Bhinder – English Revision Lab
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-[#0f294a] dark:text-white print:text-slate-950">
                  Answer Key: {paperTitle || 'Class 10 Term 1 Practice Paper'}
                </h2>
              </header>

              <ol className="space-y-4">
                {generatedQuestions.map((q, idx) => (
                  <li
                    key={q.id}
                    className="print-avoid-break rounded-xl border border-slate-200 p-4 dark:border-slate-800 print:border-slate-300"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 print:text-slate-700">
                      <span>
                        Q{idx + 1} · {q.topicLabel} · {FORMAT_LABELS[q.format]}
                      </span>
                      <span className="font-mono-num">
                        {getPrintableMarks(q)} {getPrintableMarks(q) === 1 ? 'Mark' : 'Marks'}
                      </span>
                    </div>

                    <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300 print:text-slate-700">
                      {q.prompt}
                    </p>

                    <p className="mt-2 text-sm font-extrabold text-teal-800 dark:text-teal-300 print:text-slate-950">
                      Answer: {getPrintableAnswer(q)}
                    </p>

                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 print:text-slate-800">
                      <strong>Teacher Note:</strong> {q.explanation}
                    </p>

                    {isSubjectiveQuestion(q) && (
                      <div className="mt-2 rounded-lg bg-slate-50 p-2.5 text-xs dark:bg-slate-800/70 print:bg-slate-50">
                        <p className="font-bold text-[#0f294a] dark:text-sky-300 print:text-slate-900">
                          Marking Rubric ({q.maxMarks} Marks):
                        </p>
                        <ul className="mt-1 space-y-0.5 text-slate-700 dark:text-slate-300 print:text-slate-800">
                          {q.rubric.map((r) => (
                            <li key={r.id}>
                              • {r.label} ({r.marks}m): {r.guide}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>
      )}

      {/* ================================================================= */}
      {/* VIEW 3: INTERACTIVE TEACHER-CREATED TEST                          */}
      {/* ================================================================= */}
      {viewMode === 'interactive-test' && (
        <div className="print:hidden">
          {generatedQuestions.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              Select at least one topic above before starting the interactive test.
            </div>
          ) : (
            <AssessmentEngine
              key={`teacher-custom-${shuffleSeed}-${generatedQuestions.map((q) => q.id).join(',')}`}
              headingTitle={paperTitle}
              customQuestions={generatedQuestions}
              customMode="test"
              customTitle={paperTitle || 'Teacher Custom Test'}
              onRecordProgress={(qId, isCorrect, pct) =>
                onRecordPracticeAnswer(`pt-item:${qId}`, isCorrect, pct)
              }
              onSessionCompleted={onRecordTestSession}
              onExitCustomSession={() => setViewMode('test-paper')}
            />
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* VIEW 4: PRINTABLE PERFORMANCE SUMMARY                             */}
      {/* ================================================================= */}
      {viewMode === 'performance-summary' && (
        <section className="print-paper rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 print:border-0 print:p-0 dark:border-slate-800 dark:bg-slate-900">
          <div className="space-y-6">
            <header className="border-b-2 border-[#0f294a] pb-4 dark:border-slate-600 print:border-slate-900">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0f294a] text-white print:bg-slate-900">
                    <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-widest text-sky-700 dark:text-sky-400 print:text-slate-700">
                      TM Bhinder – English Revision Lab · Class 10 Term 1
                    </p>
                    <h2 className="text-xl font-extrabold text-[#0f294a] dark:text-white print:text-slate-950">
                      Student Term 1 Performance Summary Report
                    </h2>
                  </div>
                </div>
                <div className="font-mono-num text-right text-xs font-bold text-slate-600 dark:text-slate-300 print:text-slate-800">
                  <div>Printed: {new Date().toLocaleDateString()}</div>
                  <div>Local Browser Record Only</div>
                </div>
              </div>

              <div className="mt-4 grid gap-3 border-t border-slate-200 pt-3 text-xs font-bold text-slate-700 sm:grid-cols-3 dark:border-slate-700 dark:text-slate-300 print:border-slate-300 print:text-slate-900">
                <div>Student Name: ______________________</div>
                <div>Class / Section: __________________</div>
                <div>Teacher Remarks: _________________</div>
              </div>
            </header>

            {/* Key Summary Grid */}
            <div className="grid gap-3 sm:grid-cols-4">
              <div className="print-avoid-break rounded-xl border border-slate-200 p-3.5 print:border-slate-300 dark:border-slate-800">
                <p className="text-[11px] font-bold uppercase text-slate-500">Topics Completed</p>
                <p className="font-mono-num mt-1 text-xl font-extrabold text-[#0f294a] dark:text-white print:text-slate-950">
                  {completedSectionsCount} / {totalSectionsCount}
                </p>
                <p className="font-mono-num text-xs text-slate-600 dark:text-slate-400">
                  {overallPercent}% Overall · {progress.totalStars}/{maxStars} Stars
                </p>
              </div>

              <div className="print-avoid-break rounded-xl border border-slate-200 p-3.5 print:border-slate-300 dark:border-slate-800">
                <p className="text-[11px] font-bold uppercase text-slate-500">MCQ Accuracy</p>
                <p className="font-mono-num mt-1 text-xl font-extrabold text-teal-700 dark:text-teal-400 print:text-slate-950">
                  {metrics.mcqAccuracy.percent !== null ? `${metrics.mcqAccuracy.percent}%` : '—'}
                </p>
                <p className="font-mono-num text-xs text-slate-600 dark:text-slate-400">
                  {metrics.mcqAccuracy.total > 0
                    ? `${metrics.mcqAccuracy.correct}/${metrics.mcqAccuracy.total} objective items`
                    : 'No objective quizzes yet'}
                </p>
              </div>

              <div className="print-avoid-break rounded-xl border border-slate-200 p-3.5 print:border-slate-300 dark:border-slate-800">
                <p className="text-[11px] font-bold uppercase text-slate-500">Pairs &amp; Prepositions</p>
                <p className="font-mono-num mt-1 text-sm font-extrabold text-[#0f294a] dark:text-white print:text-slate-950">
                  Pairs: {metrics.pairMastery.completedItems}/20 · Prep:{' '}
                  {metrics.prepositionMastery.completedItems}/30
                </p>
                <p className="font-mono-num mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Narration: {metrics.narrationPerformance.completionPercent}% practiced
                </p>
              </div>

              <div className="print-avoid-break rounded-xl border border-slate-200 p-3.5 print:border-slate-300 dark:border-slate-800">
                <p className="text-[11px] font-bold uppercase text-slate-500">Writing Practice</p>
                <p className="font-mono-num mt-1 text-sm font-extrabold text-[#0f294a] dark:text-white print:text-slate-950">
                  Translation: {metrics.translationCompleted.practicedCount}/10
                </p>
                <p className="font-mono-num mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Essays: {metrics.essayCompleted.practicedCount}/5 practiced
                </p>
              </div>
            </div>

            {/* Section Breakdown Table */}
            <div className="print-avoid-break overflow-x-auto">
              <h3 className="mb-2 text-sm font-extrabold text-[#0f294a] dark:text-white print:text-slate-950">
                Syllabus Section Mastery
              </h3>
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-300 uppercase text-slate-600 dark:border-slate-700 dark:text-slate-400">
                    <th className="py-2 pr-3">Term 1 Section</th>
                    <th className="py-2 pr-3">Items Done</th>
                    <th className="py-2 pr-3">Best Score</th>
                    <th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {DASHBOARD_SECTIONS.filter((c) => c.id !== 'progress').map((card) => {
                    if (card.id === 'progress') return null;
                    const rec = progress.sections[card.id];
                    const pct = Math.round(
                      (rec.completedItems / Math.max(1, rec.totalItems)) * 100
                    );
                    return (
                      <tr key={card.id}>
                        <td className="py-2 pr-3 font-bold text-[#0f294a] dark:text-slate-200 print:text-slate-950">
                          {card.title}
                        </td>
                        <td className="font-mono-num py-2 pr-3">
                          {rec.completedItems}/{rec.totalItems} ({pct}%)
                        </td>
                        <td className="font-mono-num py-2 pr-3">{rec.bestScore}%</td>
                        <td className="py-2 font-semibold">
                          {rec.completed ? 'Completed' : pct > 0 ? 'In Progress' : 'Not Started'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Recent Test Scores & Weak Areas */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="print-avoid-break rounded-xl border border-slate-200 p-4 print:border-slate-300 dark:border-slate-800">
                <h4 className="text-sm font-extrabold text-[#0f294a] dark:text-white print:text-slate-950">
                  Recent Test Scores
                </h4>
                {metrics.recentTests.length === 0 ? (
                  <p className="mt-2 text-xs text-slate-500">
                    No timed or practice assessment sessions recorded yet.
                  </p>
                ) : (
                  <ul className="mt-2 space-y-1.5 text-xs">
                    {metrics.recentTests.slice(0, 6).map((t) => (
                      <li
                        key={t.id}
                        className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1 last:border-b-0 dark:border-slate-800"
                      >
                        <span className="truncate font-semibold">
                          {t.title} ({renderModeBadge(t.mode)}) · {formatRecentDate(t.dateIso)}
                        </span>
                        <span className="font-mono-num shrink-0 font-bold text-teal-700 dark:text-teal-400 print:text-slate-950">
                          {t.scorePercent !== null
                            ? `${t.scorePercent}% (${t.objectiveCorrect}/${t.objectiveTotal})`
                            : `${t.subjectiveCount} Writing`}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="print-avoid-break rounded-xl border border-slate-200 p-4 print:border-slate-300 dark:border-slate-800">
                <h4 className="text-sm font-extrabold text-[#0f294a] dark:text-white print:text-slate-950">
                  Weak Areas Requiring Revision
                </h4>
                {metrics.weakAreas.length === 0 ? (
                  <p className="mt-2 text-xs text-teal-700 dark:text-teal-400">
                    Great work — no urgent weak areas flagged right now.
                  </p>
                ) : (
                  <ul className="mt-2 space-y-1.5 text-xs">
                    {metrics.weakAreas.map((w) => (
                      <li key={w.sectionId}>
                        <strong className="text-[#0f294a] dark:text-sky-300 print:text-slate-950">
                          {w.title}:
                        </strong>{' '}
                        {w.reason}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <p className="border-t border-slate-200 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400 print:text-slate-700">
              Privacy Note: Student progress is stored strictly inside this browser&apos;s
              localStorage. Results are never sent automatically to a server or teacher; print or
              save as PDF when sharing progress with a teacher.
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
