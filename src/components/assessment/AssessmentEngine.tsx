import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flag,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
} from 'lucide-react';
import { T1_ASSESSMENT_BANK } from '../../data/assessmentBank';
import {
  AssessmentFormat,
  AssessmentMode,
  AssessmentQuestion,
  AssessmentSessionConfig,
  AssessmentTopic,
  DifficultyLevel,
  PreparedAssessmentQuestion,
  StudentQuestionResponse,
} from '../../types/assessment';
import {
  computeTopicStrengths,
  evaluateQuestion,
  FORMAT_LABELS,
  formatTimerSeconds,
  isResponseProvided,
  isSubjectiveFormat,
  prepareQuestion,
  selectSessionQuestions,
  TOPIC_LABELS,
} from '../../utils/assessmentUtils';
import { AssessmentResults } from './AssessmentResults';
import { QuestionRenderer } from './QuestionRenderer';

type EnginePhase = 'setup' | 'active' | 'review-before-submit' | 'results';

export interface CompletedSessionSummary {
  title: string;
  mode: 'practice' | 'test' | 'teacher-custom';
  objectiveCorrect: number;
  objectiveTotal: number;
  scorePercent: number | null;
  subjectiveCount: number;
  weakTopics: string[];
}

interface AssessmentEngineProps {
  /** Optional initial overrides so ExamSimulator or topic modules can embed the engine directly */
  initialConfig?: Partial<AssessmentSessionConfig>;
  /** Optional callback to record item & score progress in localStorage */
  onRecordProgress?: (questionId: string, isCorrect: boolean, scorePercent?: number) => void;
  /** Optional callback fired once when an assessment session finishes */
  onSessionCompleted?: (summary: CompletedSessionSummary) => void;
  /** Compact heading title when embedded */
  headingTitle?: string;
  /** Optional pre-selected custom question set (e.g. from Teacher Review & Print Studio) */
  customQuestions?: AssessmentQuestion[];
  customMode?: AssessmentMode;
  customTitle?: string;
  onExitCustomSession?: () => void;
}

const DEFAULT_CONFIG: AssessmentSessionConfig = {
  mode: 'practice',
  topicFilter: 'all',
  formatFilter: 'all',
  difficultyFilter: 'all',
  questionCount: 10,
  randomizeOrder: true,
  timerMinutes: 0,
};

const ALL_FORMATS: AssessmentFormat[] = [
  'mcq',
  'fill-blank',
  'true-false',
  'matching',
  'correct-sentence',
  'preposition',
  'narration',
  'short-answer',
  'translation',
  'essay',
];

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

export function AssessmentEngine({
  initialConfig,
  onRecordProgress,
  onSessionCompleted,
  headingTitle = 'Interactive Practice & Assessment Engine',
  customQuestions,
  customMode,
  customTitle,
  onExitCustomSession,
}: AssessmentEngineProps) {
  const bank = T1_ASSESSMENT_BANK as AssessmentQuestion[];
  const hasCustomQuestions = Boolean(customQuestions && customQuestions.length > 0);

  const [config, setConfig] = useState<AssessmentSessionConfig>(() => ({
    ...DEFAULT_CONFIG,
    ...initialConfig,
    ...(customMode ? { mode: customMode } : {}),
  }));

  const [phase, setPhase] = useState<EnginePhase>(() =>
    hasCustomQuestions ? 'active' : 'setup'
  );
  const [sessionQuestions, setSessionQuestions] = useState<PreparedAssessmentQuestion[]>(() =>
    hasCustomQuestions && customQuestions ? customQuestions.map(prepareQuestion) : []
  );
  const [responses, setResponses] = useState<Record<string, StudentQuestionResponse>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const sessionRecordedRef = useRef(false);

  // Timer state
  const [timerActive, setTimerActive] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState<number | null>(null);

  const matchingPoolCount = useMemo(() => {
    return bank.filter((q) => {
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
    }).length;
  }, [bank, config]);

  // Countdown timer effect during active or pre-submit review phases
  useEffect(() => {
    if (!timerActive || (phase !== 'active' && phase !== 'review-before-submit')) {
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerActive, phase]);

  // Auto-submit cleanly when countdown reaches 00:00
  useEffect(() => {
    if (timerActive && secondsLeft <= 0 && (phase === 'active' || phase === 'review-before-submit')) {
      finalizeAssessment(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerActive, secondsLeft, phase]);

  const startSessionWithConfig = (nextConfig: AssessmentSessionConfig) => {
    const selected = selectSessionQuestions(bank, nextConfig);
    if (selected.length === 0) return;

    sessionRecordedRef.current = false;
    setConfig(nextConfig);
    setSessionQuestions(selected);
    setResponses({});
    setCurrentIndex(0);
    setElapsedSeconds(null);

    if (nextConfig.timerMinutes > 0) {
      setSecondsLeft(nextConfig.timerMinutes * 60);
      setTimerActive(true);
    } else {
      setSecondsLeft(0);
      setTimerActive(false);
    }

    setPhase('active');
  };

  const launchPreset = (partial: Partial<AssessmentSessionConfig>) => {
    const merged: AssessmentSessionConfig = {
      ...DEFAULT_CONFIG,
      ...partial,
    };
    startSessionWithConfig(merged);
  };

  const finalizeAssessment = (timedOut = false) => {
    setTimerActive(false);
    if (config.timerMinutes > 0) {
      const totalSec = config.timerMinutes * 60;
      const used = timedOut ? totalSec : Math.max(0, totalSec - secondsLeft);
      setElapsedSeconds(used);
    } else {
      setElapsedSeconds(null);
    }

    const evaluated = sessionQuestions.map((p) =>
      evaluateQuestion(p, responses[p.source.id])
    );

    const objItems = evaluated.filter((r) => !r.isSubjective);
    const subjItems = evaluated.filter((r) => r.isSubjective);
    const objCorrect = objItems.filter((r) => r.isCorrect).length;
    const pct =
      objItems.length > 0 ? Math.round((objCorrect / objItems.length) * 100) : undefined;

    if (onRecordProgress) {
      evaluated.forEach((r) => {
        if (!r.isSubjective && r.isAnswered) {
          onRecordProgress(r.prepared.source.id, !!r.isCorrect, pct);
        } else if (r.isSubjective && r.isAnswered) {
          onRecordProgress(r.prepared.source.id, true, pct);
        }
      });
    }

    if (onSessionCompleted && !sessionRecordedRef.current) {
      sessionRecordedRef.current = true;
      const strengths = computeTopicStrengths(evaluated);
      const weakTopics = strengths
        .filter((s) => s.status === 'weak' || s.status === 'developing')
        .map((s) => s.topicLabel);

      const topicTitle =
        customTitle ||
        (config.topicFilter === 'all'
          ? `${config.mode === 'test' ? 'Test' : 'Practice'} (${evaluated.length} Qs)`
          : `${TOPIC_LABELS[config.topicFilter]} (${evaluated.length} Qs)`);

      onSessionCompleted({
        title: topicTitle,
        mode: hasCustomQuestions ? 'teacher-custom' : config.mode,
        objectiveCorrect: objCorrect,
        objectiveTotal: objItems.length,
        scorePercent: typeof pct === 'number' ? pct : null,
        subjectiveCount: subjItems.length,
        weakTopics,
      });
    }

    setPhase('results');
  };

  const handleRetryIncorrect = () => {
    const evaluated = sessionQuestions.map((p) =>
      evaluateQuestion(p, responses[p.source.id])
    );
    const missedSources = evaluated
      .filter((r) => !r.isSubjective && !r.isCorrect)
      .map((r) => r.prepared.source);

    if (missedSources.length === 0) return;

    sessionRecordedRef.current = false;
    const freshPrepared = missedSources.map(prepareQuestion);
    setSessionQuestions(freshPrepared);
    setResponses({});
    setCurrentIndex(0);
    setElapsedSeconds(null);
    if (config.timerMinutes > 0) {
      setSecondsLeft(config.timerMinutes * 60);
      setTimerActive(true);
    }
    setPhase('active');
  };

  const handlePracticeWeakTopic = (topic: AssessmentTopic) => {
    startSessionWithConfig({
      ...config,
      mode: 'practice',
      topicFilter: topic,
      formatFilter: 'objective-only',
      difficultyFilter: 'all',
      questionCount: 10,
      randomizeOrder: true,
    });
  };

  const updateCurrentResponse = (questionId: string, next: StudentQuestionResponse) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: next,
    }));
  };

  const evaluatedResults = useMemo(() => {
    if (phase !== 'results') return [];
    return sessionQuestions.map((p) => evaluateQuestion(p, responses[p.source.id]));
  }, [phase, sessionQuestions, responses]);

  const currentPrepared = sessionQuestions[currentIndex];
  const answeredCount = sessionQuestions.filter((p) =>
    isResponseProvided(p.source, responses[p.source.id])
  ).length;
  const flaggedCount = sessionQuestions.filter((p) => responses[p.source.id]?.flagged).length;

  return (
    <div className="space-y-6">
      {/* ================================================================ */}
      {/* PHASE 1: SETUP & CONFIGURATION                                   */}
      {/* ================================================================ */}
      {phase === 'setup' && (
        <div className="space-y-6">
          {/* Quick Presets */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-extrabold text-[#0f294a] dark:text-white">
                  {headingTitle}
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  Choose a quick-start session or customize topics, formats, difficulty, timer, and mode below.
                </p>
              </div>
              <span className="font-mono-num text-xs font-bold text-teal-700 dark:text-teal-400">
                {bank.length} Term 1 Bank Items · 10 Formats
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <button
                type="button"
                onClick={() =>
                  launchPreset({
                    mode: 'practice',
                    formatFilter: 'objective-only',
                    difficultyFilter: 'all',
                    questionCount: 10,
                    randomizeOrder: true,
                    timerMinutes: 0,
                  })
                }
                className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-left transition hover:border-sky-400 hover:bg-sky-100/70 dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-sky-500"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                  Practice Mode · Immediate
                </p>
                <p className="mt-1 text-sm font-extrabold text-[#0f294a] dark:text-white">
                  Quick 10 Mixed Check
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  Random MCQs, blanks, prepositions, pairs &amp; narration.
                </p>
              </button>

              <button
                type="button"
                onClick={() =>
                  launchPreset({
                    mode: 'test',
                    formatFilter: 'objective-only',
                    difficultyFilter: 'standard',
                    questionCount: 15,
                    randomizeOrder: true,
                    timerMinutes: 15,
                  })
                }
                className="rounded-xl border border-orange-200 bg-orange-50/70 p-4 text-left transition hover:border-orange-400 hover:bg-orange-100/70 dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-orange-500"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-orange-700 dark:text-orange-400">
                  Test Mode · 15 Min Timer
                </p>
                <p className="mt-1 text-sm font-extrabold text-[#0f294a] dark:text-white">
                  Timed 15-Q Assessment
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  One question at a time, flag items &amp; review before submit.
                </p>
              </button>

              <button
                type="button"
                onClick={() =>
                  launchPreset({
                    mode: 'practice',
                    formatFilter: 'all',
                    difficultyFilter: 'challenge',
                    questionCount: 10,
                    randomizeOrder: true,
                    timerMinutes: 0,
                  })
                }
                className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-left transition hover:border-amber-400 hover:bg-amber-100/70 dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-amber-500"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  Challenge Level
                </p>
                <p className="mt-1 text-sm font-extrabold text-[#0f294a] dark:text-white">
                  Board Trap &amp; Error Drill
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  Harder corrections, Rule 7 narration &amp; split prepositions.
                </p>
              </button>

              <button
                type="button"
                onClick={() =>
                  launchPreset({
                    mode: 'practice',
                    formatFilter: 'subjective-only',
                    difficultyFilter: 'all',
                    questionCount: 5,
                    randomizeOrder: true,
                    timerMinutes: 0,
                  })
                }
                className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-left transition hover:border-teal-400 hover:bg-teal-100/70 dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-teal-500"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                  Teacher Rubric Self-Check
                </p>
                <p className="mt-1 text-sm font-extrabold text-[#0f294a] dark:text-white">
                  Subjective Writing Lab
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  Short answers, Urdu translation &amp; 5 prescribed essays.
                </p>
              </button>
            </div>
          </section>

          {/* Custom Builder */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <h4 className="inline-flex items-center gap-2 text-base font-extrabold text-[#0f294a] dark:text-white">
              <SlidersHorizontal className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              Custom Session Builder
            </h4>

            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {/* Mode */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Assessment Mode
                </label>
                <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                  {(['practice', 'test'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setConfig((c) => ({ ...c, mode: m }))}
                      className={`rounded-lg py-2 text-xs font-bold transition ${
                        config.mode === m
                          ? 'bg-white text-[#0f294a] shadow-2xs dark:bg-slate-900 dark:text-white'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {m === 'practice' ? 'Practice (Instant)' : 'Test (Review & Submit)'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Topic Filter */}
              <div>
                <label
                  htmlFor="ae-topic"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Term 1 Topic
                </label>
                <select
                  id="ae-topic"
                  value={config.topicFilter}
                  onChange={(e) =>
                    setConfig((c) => ({
                      ...c,
                      topicFilter: e.target.value as AssessmentSessionConfig['topicFilter'],
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="all">All Term 1 Topics</option>
                  {ALL_TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {TOPIC_LABELS[t]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Question Format */}
              <div>
                <label
                  htmlFor="ae-format"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Question Format (10 Types)
                </label>
                <select
                  id="ae-format"
                  value={config.formatFilter}
                  onChange={(e) =>
                    setConfig((c) => ({
                      ...c,
                      formatFilter: e.target.value as AssessmentSessionConfig['formatFilter'],
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="all">All 10 Formats (Mixed)</option>
                  <option value="objective-only">Auto-Scored Objective Only</option>
                  <option value="subjective-only">Self-Check Writing Only</option>
                  {ALL_FORMATS.map((f) => (
                    <option key={f} value={f}>
                      {FORMAT_LABELS[f]}
                    </option>
                  ))}
                </select>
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
                      onClick={() =>
                        setConfig((c) => ({
                          ...c,
                          difficultyFilter: lvl as DifficultyLevel | 'all',
                        }))
                      }
                      className={`rounded-lg py-2 text-xs font-bold capitalize transition ${
                        config.difficultyFilter === lvl
                          ? 'bg-white text-[#0f294a] shadow-2xs dark:bg-slate-900 dark:text-white'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {lvl === 'all' ? 'All' : lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question Count & Randomize */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Number of Questions
                </label>
                <div className="mt-1.5 flex items-center gap-2">
                  <select
                    aria-label="Number of questions"
                    value={config.questionCount}
                    onChange={(e) =>
                      setConfig((c) => ({ ...c, questionCount: Number(e.target.value) }))
                    }
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value={5}>5 Questions</option>
                    <option value={10}>10 Questions</option>
                    <option value={15}>15 Questions</option>
                    <option value={0}>All Matching ({matchingPoolCount})</option>
                  </select>

                  <button
                    type="button"
                    onClick={() =>
                      setConfig((c) => ({ ...c, randomizeOrder: !c.randomizeOrder }))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold whitespace-nowrap transition ${
                      config.randomizeOrder
                        ? 'border-teal-500 bg-teal-50 text-teal-800 dark:border-teal-600 dark:bg-teal-950/40 dark:text-teal-200'
                        : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                    {config.randomizeOrder ? 'Random' : 'Ordered'}
                  </button>
                </div>
              </div>

              {/* Optional Timer */}
              <div>
                <label
                  htmlFor="ae-timer"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Optional Timer
                </label>
                <select
                  id="ae-timer"
                  value={config.timerMinutes}
                  onChange={(e) =>
                    setConfig((c) => ({ ...c, timerMinutes: Number(e.target.value) }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value={0}>Off (Untimed Practice)</option>
                  <option value={5}>5 Minutes</option>
                  <option value={10}>10 Minutes</option>
                  <option value={15}>15 Minutes</option>
                  <option value={20}>20 Minutes (BISE Objective Pace)</option>
                </select>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                <Layers className="mr-1.5 inline h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <span className="font-mono-num font-bold text-[#0f294a] dark:text-white">
                  {matchingPoolCount}
                </span>{' '}
                question(s) match your filters · MCQ options shuffle automatically on start.
              </p>

              <button
                type="button"
                disabled={matchingPoolCount === 0}
                onClick={() => startSessionWithConfig(config)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0f294a] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-sky-600 dark:hover:bg-sky-500"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                Start {config.mode === 'test' ? 'Test Mode' : 'Practice Mode'}
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ================================================================ */}
      {/* PHASE 2: ACTIVE QUESTION VIEW (ONE AT A TIME)                    */}
      {/* ================================================================ */}
      {phase === 'active' && currentPrepared && (
        <div className="space-y-4">
          {/* Top Session Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
              <span className="text-[#0f294a] dark:text-sky-300">
                {config.mode === 'test' ? 'Test Mode (One-at-a-Time)' : 'Practice Mode (Instant Feedback)'}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <span className="font-mono-num text-slate-600 dark:text-slate-300">
                Answered {answeredCount}/{sessionQuestions.length}
              </span>
              {config.mode === 'test' && flaggedCount > 0 && (
                <>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                    ·
                  </span>
                  <span className="font-mono-num text-orange-700 dark:text-orange-400">
                    {flaggedCount} Flagged
                  </span>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {config.timerMinutes > 0 && (
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-800">
                  <Clock className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" aria-hidden="true" />
                  <span
                    className={`font-mono-num text-sm font-extrabold ${
                      secondsLeft < 60
                        ? 'text-orange-600 dark:text-orange-400'
                        : 'text-[#0f294a] dark:text-white'
                    }`}
                  >
                    {formatTimerSeconds(secondsLeft)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTimerActive((t) => !t)}
                    aria-label={timerActive ? 'Pause timer' : 'Resume timer'}
                    className="text-slate-600 hover:text-[#0f294a] dark:text-slate-300"
                  >
                    {timerActive ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setTimerActive(false);
                  if (hasCustomQuestions && onExitCustomSession) {
                    onExitCustomSession();
                  } else {
                    setPhase('setup');
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {hasCustomQuestions ? 'Back to Teacher Studio' : 'Exit Session'}
              </button>
            </div>
          </div>

          {/* Question Palette */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
            <span className="mr-1 text-xs font-bold text-slate-500 dark:text-slate-400">
              Jump:
            </span>
            {sessionQuestions.map((p, idx) => {
              const resp = responses[p.source.id];
              const isCurrent = idx === currentIndex;
              const isDone = isResponseProvided(p.source, resp);
              const isFlagged = !!resp?.flagged;

              let btnClass =
                'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300';
              if (isCurrent) {
                btnClass = 'border-[#0f294a] bg-[#0f294a] text-white dark:border-sky-500 dark:bg-sky-600';
              } else if (isFlagged) {
                btnClass =
                  'border-orange-400 bg-orange-50 text-orange-800 dark:border-orange-600 dark:bg-orange-950/40 dark:text-orange-200';
              } else if (isDone) {
                btnClass =
                  'border-teal-400 bg-teal-50 text-teal-800 dark:border-teal-700 dark:bg-teal-950/40 dark:text-teal-200';
              }

              return (
                <button
                  key={p.source.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`font-mono-num h-8 min-w-[2rem] rounded-lg border px-2 text-xs font-bold transition ${btnClass}`}
                  aria-label={`Question ${idx + 1}${isFlagged ? ', flagged' : ''}${isDone ? ', answered' : ''}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Current Question Card */}
          <QuestionRenderer
            key={currentPrepared.source.id}
            prepared={currentPrepared}
            questionNumber={currentIndex + 1}
            totalQuestions={sessionQuestions.length}
            mode={config.mode}
            response={responses[currentPrepared.source.id] ?? {}}
            onChangeResponse={(next) =>
              updateCurrentResponse(currentPrepared.source.id, next)
            }
            onCheckedInPractice={(isCorrect) => {
              if (onRecordProgress && isCorrect !== null) {
                onRecordProgress(currentPrepared.source.id, isCorrect);
              }
            }}
          />

          {/* Bottom Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Previous
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              {currentIndex < sessionQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(sessionQuestions.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-sm font-bold text-white hover:bg-sky-700"
                >
                  Next Question
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}

              {config.mode === 'test' ? (
                <button
                  type="button"
                  onClick={() => setPhase('review-before-submit')}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-sm font-bold text-white hover:bg-teal-700"
                >
                  <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                  Review &amp; Submit
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => finalizeAssessment(false)}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-sm font-bold text-white hover:bg-teal-700"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Finish &amp; View Summary
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* PHASE 3: PRE-SUBMISSION REVIEW (TEST MODE)                       */}
      {/* ================================================================ */}
      {phase === 'review-before-submit' && (
        <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                Pre-Submission Check · Test Mode
              </p>
              <h3 className="mt-1 text-xl font-extrabold text-[#0f294a] dark:text-white">
                Review Your Answers Before Final Submission
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Answered {answeredCount} of {sessionQuestions.length} · Unanswered{' '}
                {sessionQuestions.length - answeredCount} · Flagged {flaggedCount}
              </p>
            </div>

            {config.timerMinutes > 0 && (
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 dark:border-slate-700 dark:bg-slate-800">
                <Clock className="h-4 w-4 text-orange-600 dark:text-orange-400" aria-hidden="true" />
                <span className="font-mono-num text-sm font-extrabold text-[#0f294a] dark:text-white">
                  {formatTimerSeconds(secondsLeft)}
                </span>
              </div>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {sessionQuestions.map((p, idx) => {
              const resp = responses[p.source.id];
              const answered = isResponseProvided(p.source, resp);
              const flagged = !!resp?.flagged;

              return (
                <div
                  key={p.source.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <span className="font-mono-num text-[#0f294a] dark:text-sky-300">
                        Q{idx + 1}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">
                        · {FORMAT_LABELS[p.source.format]}
                      </span>
                      {flagged && (
                        <span className="inline-flex items-center gap-1 text-orange-700 dark:text-orange-400">
                          <Flag className="h-3 w-3" aria-hidden="true" />
                          Flagged
                        </span>
                      )}
                    </div>
                    <p className="mt-1 truncate text-xs text-slate-700 dark:text-slate-300">
                      {p.source.prompt}
                    </p>
                    <p
                      className={`mt-1 text-xs font-semibold ${
                        answered
                          ? 'text-teal-700 dark:text-teal-400'
                          : 'text-orange-700 dark:text-orange-400'
                      }`}
                    >
                      {answered ? 'Answered' : 'Unanswered'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setPhase('active');
                    }}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#0f294a] hover:bg-sky-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-sky-300"
                  >
                    Edit
                  </button>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setPhase('active')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Questions
            </button>

            <button
              type="button"
              onClick={() => finalizeAssessment(false)}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-700"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Submit Final Test
            </button>
          </div>
        </section>
      )}

      {/* ================================================================ */}
      {/* PHASE 4: RESULTS, TOPIC ANALYTICS & RETRY                        */}
      {/* ================================================================ */}
      {phase === 'results' && (
        <AssessmentResults
          results={evaluatedResults}
          elapsedSeconds={elapsedSeconds}
          onRetryIncorrect={handleRetryIncorrect}
          onNewRandomSet={() => {
            if (hasCustomQuestions && customQuestions) {
              sessionRecordedRef.current = false;
              setSessionQuestions(customQuestions.map(prepareQuestion));
              setResponses({});
              setCurrentIndex(0);
              setPhase('active');
            } else {
              startSessionWithConfig(config);
            }
          }}
          onBackToSetup={() => {
            if (hasCustomQuestions && onExitCustomSession) {
              onExitCustomSession();
            } else {
              setPhase('setup');
            }
          }}
          onPracticeWeakTopic={handlePracticeWeakTopic}
          onUpdateResponse={(qId, next) => updateCurrentResponse(qId, next)}
        />
      )}
    </div>
  );
}
