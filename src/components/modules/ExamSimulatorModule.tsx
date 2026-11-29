import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  FileText,
  Layers,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Timer,
} from 'lucide-react';
import {
  BISE_2027_META,
  BISE_2027_OBJECTIVE_PAPER,
  BISE_2027_SUBJECTIVE_PAPER,
  BOARD_EXTENSION_DEMOS,
  T1_SEVEN_AREAS,
  UNDERSTANDING_BISE_PAPER,
} from '../../data/bise2027Pattern';
import { BISE_EXAM_BLUEPRINT } from '../../data/englishT1Content';
import { FlashcardItem, LearningMode, QuizQuestion, SectionId } from '../../types/revision';
import { AssessmentEngine, CompletedSessionSummary } from '../assessment/AssessmentEngine';
import {
  FlashcardDeck,
  LearningModeTabs,
  TopicNavigatorFooter,
} from '../ClassroomShell';
import { QuizCard } from '../QuizCard';

interface ExamSimulatorModuleProps {
  isCompleted: boolean;
  visitedModes: LearningMode[];
  completedItems: number;
  totalItems: number;
  onModeVisit: (mode: LearningMode) => void;
  onRecordAnswer: (itemId: string, isCorrect: boolean, scorePercent?: number) => void;
  onSessionCompleted?: (summary: CompletedSessionSummary) => void;
  onToggleComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

type BoardOption = 'option-1-t1' | 'option-2-bise2027';
type T1PresetKey = 'objective-grammar' | 'all-seven-areas' | 'writing-check';

const OBJECTIVE_DURATION_SECONDS = 20 * 60;

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ExamSimulatorModule({
  isCompleted,
  visitedModes,
  completedItems,
  totalItems,
  onModeVisit,
  onRecordAnswer,
  onSessionCompleted,
  onToggleComplete,
  onNavigate,
}: ExamSimulatorModuleProps) {
  const [mode, setMode] = useState<LearningMode>('learn');
  const [selectedOption, setSelectedOption] = useState<BoardOption>('option-2-bise2027');
  const [t1Preset, setT1Preset] = useState<T1PresetKey>('objective-grammar');
  const [t1EngineKey, setT1EngineKey] = useState(0);

  const [secondsLeft, setSecondsLeft] = useState(OBJECTIVE_DURATION_SECONDS);
  const [running, setRunning] = useState(false);

  const progressPct = Math.round((completedItems / Math.max(1, totalItems)) * 100);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const handleModeChange = (nextMode: LearningMode) => {
    setMode(nextMode);
    onModeVisit(nextMode);
  };

  const selectOptionAndOpenPractice = (opt: BoardOption) => {
    setSelectedOption(opt);
    if (opt === 'option-1-t1') {
      setMode('practise');
      onModeVisit('practise');
    } else {
      setMode('learn');
      onModeVisit('learn');
    }
  };

  const resetTimer = () => {
    setRunning(false);
    setSecondsLeft(OBJECTIVE_DURATION_SECONDS);
  };

  const blueprintFlashcards: FlashcardItem[] = BISE_EXAM_BLUEPRINT.map((row) => ({
    id: `sim-fc-${row.questionNo}`,
    frontTitle: `${row.questionNo}: ${row.title}`,
    frontSubtitle: 'Tap to reveal 2027 marks, choice rule & time budget',
    backMeaning: `${row.marks} Marks · ${row.choiceRule}`,
    backTrick: `Recommended Time Target: ${row.timeHint}`,
  }));

  const t1PresetConfig =
    t1Preset === 'objective-grammar'
      ? {
          mode: 'test' as const,
          formatFilter: 'objective-only' as const,
          difficultyFilter: 'all' as const,
          questionCount: 15,
          randomizeOrder: true,
          timerMinutes: 20,
        }
      : t1Preset === 'all-seven-areas'
      ? {
          mode: 'practice' as const,
          formatFilter: 'all' as const,
          difficultyFilter: 'all' as const,
          questionCount: 15,
          randomizeOrder: true,
          timerMinutes: 0,
        }
      : {
          mode: 'practice' as const,
          formatFilter: 'subjective-only' as const,
          difficultyFilter: 'all' as const,
          questionCount: 5,
          randomizeOrder: false,
          timerMinutes: 0,
        };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="rounded-2xl border border-orange-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-600 text-white">
              <Timer className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-orange-700 dark:text-orange-400">
                {BISE_2027_META.referenceTitle} · {BISE_2027_META.totalMarks} Marks ·{' '}
                {BISE_2027_META.totalTimeLabel}
              </p>
              <h2 className="text-xl font-extrabold text-[#0f294a] sm:text-2xl dark:text-white">
                BISE Lahore Board Pattern &amp; T1 Assessment
              </h2>
              <p
                dir="rtl"
                className="font-urdu mt-0.5 text-right text-sm font-semibold text-teal-700 dark:text-teal-300"
              >
                لاہور بورڈ پیپر پیٹرن 2027 (75 نمبر) · ٹرم 1 نصاب ٹیسٹ اور بورڈ پیپر کی مکمل سمجھ بوجھ
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                This is an independent learning and practice resource. It is not an official website of BISE Lahore or PECTAA.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 dark:border-slate-700 dark:bg-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Obj. Timer
              </span>
              <span
                className={`font-mono-num text-base font-extrabold ${
                  secondsLeft < 180
                    ? 'text-orange-600 dark:text-orange-400'
                    : 'text-[#0f294a] dark:text-white'
                }`}
              >
                {formatSeconds(secondsLeft)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-orange-700 whitespace-nowrap"
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {running ? 'Pause' : 'Start 20m'}
            </button>

            <button
              type="button"
              onClick={resetTimer}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>

            <button
              type="button"
              onClick={onToggleComplete}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition whitespace-nowrap ${
                isCompleted
                  ? 'bg-teal-600 text-white'
                  : 'border border-teal-600 text-teal-700 hover:bg-teal-50 dark:text-teal-300'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {isCompleted ? 'Completed' : 'Mark Topic Complete'}
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <span className="font-mono-num text-xs font-bold text-sky-700 dark:text-sky-400">
            Objective: 19 MCQs (20 mins) · Subjective: 56 Marks (2h 10m) · Total: 75 Marks (2h 30m)
          </span>
          <div className="flex items-center gap-3">
            <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-orange-500 transition-all duration-300 dark:bg-orange-400"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="font-mono-num text-xs font-bold text-slate-600 dark:text-slate-300">
              {completedItems}/{totalItems} ({progressPct}%)
            </span>
          </div>
        </div>
      </div>

      {/* TWO CLEARLY SEPARATED OPTIONS BANNER */}
      <div className="grid gap-4 md:grid-cols-2">
        <button
          type="button"
          onClick={() => selectOptionAndOpenPractice('option-1-t1')}
          className={`rounded-2xl border p-5 text-left transition ${
            selectedOption === 'option-1-t1'
              ? 'border-teal-500 bg-teal-50/70 ring-1 ring-teal-500 dark:border-teal-500 dark:bg-teal-950/30'
              : 'border-slate-200 bg-white hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900'
          }`}
        >
          <p className="text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400">
            OPTION 1 · STRICT TERM 1 SCOPE
          </p>
          <h3 className="mt-1 text-lg font-extrabold text-[#0f294a] dark:text-white">
            T1 Syllabus Test
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Tests you strictly on the 7 prescribed Term 1 areas (Units 1–2, Summary, 5 Essays, Translation P1–10, First 20 Pairs, First 30 Prepositions, Assertive Narration ONLY).
          </p>
        </button>

        <button
          type="button"
          onClick={() => selectOptionAndOpenPractice('option-2-bise2027')}
          className={`rounded-2xl border p-5 text-left transition ${
            selectedOption === 'option-2-bise2027'
              ? 'border-orange-500 bg-orange-50/70 ring-1 ring-orange-500 dark:border-orange-500 dark:bg-orange-950/30'
              : 'border-slate-200 bg-white hover:border-orange-400 dark:border-slate-800 dark:bg-slate-900'
          }`}
        >
          <p className="text-xs font-extrabold uppercase tracking-wider text-orange-700 dark:text-orange-400">
            OPTION 2 · 2027 ANNUAL REFERENCE
          </p>
          <h3 className="mt-1 text-lg font-extrabold text-[#0f294a] dark:text-white">
            BISE 2027 Board Pattern Familiarization
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Official 75-mark PECTAA Model Paper structure (19 Objective + 56 Subjective), T1-covered vs Board Preparation Extension mapping, and exam strategy guide.
          </p>
        </button>
      </div>

      {/* 3 Classroom Learning Modes */}
      <LearningModeTabs
        activeMode={mode}
        onChangeMode={handleModeChange}
        visitedModes={visitedModes}
      />

      {/* ================================================================= */}
      {/* MODE 1: LEARN — OPTION 2 (BISE 2027 PATTERN) + UNDERSTANDING PAPER */}
      {/* ================================================================= */}
      {mode === 'learn' && (
        <div className="space-y-6">
          {/* Honest Scope Notice */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/25 dark:text-amber-100">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <p className="text-xs font-semibold leading-relaxed">
                <strong>Important Syllabus Transparency:</strong> {BISE_2027_META.t1HonestNotice}
              </p>
            </div>
          </div>

          {/* OPTION 2: OFFICIAL 2027 STRUCTURE */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-orange-700 dark:text-orange-400">
                  OPTION 2: BISE 2027 BOARD PATTERN FAMILIARIZATION
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-[#0f294a] dark:text-white">
                  Official PECTAA Grade 10 English Model Paper &amp; Pairing Scheme (2027)
                </h3>
              </div>
              <div className="font-mono-num text-right text-xs font-bold text-[#0f294a] dark:text-sky-300">
                <div>Total Marks: 75</div>
                <div>Total Time: 2 hours 30 minutes</div>
              </div>
            </div>

            {/* Part 1: OBJECTIVE PAPER (19 Marks · 20 Minutes) */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-base font-extrabold text-[#0f294a] dark:text-white">
                  OBJECTIVE PAPER · 19 MCQs · 20 Minutes
                </h4>
                <span className="font-mono-num text-xs font-bold text-sky-700 dark:text-sky-400">
                  5 + 4 + 5 + 5 = 19 Marks
                </span>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {BISE_2027_OBJECTIVE_PAPER.map((item) => (
                  <div
                    key={item.part}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-num text-sm font-extrabold text-[#0f294a] dark:text-sky-300">
                        {item.part} · {item.title}
                      </span>
                      <span className="font-mono-num text-xs font-extrabold text-teal-700 dark:text-teal-400">
                        {item.marks} Marks
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {item.t1Status}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {item.t1Detail}
                    </p>
                    <p className="mt-2 rounded-lg bg-amber-50 p-2 text-xs font-medium text-amber-950 dark:bg-amber-950/30 dark:text-amber-200">
                      {item.extensionDetail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50/60 p-3.5 text-xs dark:border-slate-700 dark:bg-slate-800/70">
                <span className="font-semibold text-[#0f294a] dark:text-slate-200">
                  Prepositions (#1–30) are tested inside Q-1(d) Grammar AND have their own full revision module.
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('prepositions')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f294a] px-3 py-1.5 font-bold text-white hover:bg-sky-800 dark:bg-sky-600"
                >
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  Open Prepositions Module
                </button>
              </div>
            </div>

            {/* Part 2: SUBJECTIVE PAPER (56 Marks · 2 Hours 10 Minutes) */}
            <div className="space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-base font-extrabold text-[#0f294a] dark:text-white">
                  SUBJECTIVE PAPER · 56 Marks · 2 Hours 10 Minutes
                </h4>
                <span className="font-mono-num text-xs font-bold text-teal-700 dark:text-teal-400">
                  Q2–Q8 Total: 56 Marks
                </span>
              </div>

              <div className="space-y-3">
                {BISE_2027_SUBJECTIVE_PAPER.map((row) => (
                  <article
                    key={row.qNo}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-extrabold text-[#0f294a] dark:text-white">
                          <span className="font-mono-num text-orange-700 dark:text-orange-400">
                            {row.qNo}:
                          </span>{' '}
                          {row.title}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                          {row.choiceRule} · Time Target: {row.timeTarget} · Word Limit: {row.wordLimit}
                        </p>
                      </div>
                      <span className="font-mono-num text-sm font-extrabold text-teal-700 dark:text-teal-400">
                        {row.marks} Marks
                      </span>
                    </div>

                    <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      <div className="rounded-lg border border-teal-200 bg-teal-50/60 p-2.5 text-xs text-teal-950 dark:border-teal-900/50 dark:bg-teal-950/20 dark:text-teal-100">
                        {row.t1Coverage}
                      </div>
                      <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-2.5 text-xs text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-amber-100">
                        {row.extensionNote}
                      </div>
                    </div>

                    <div className="mt-3 flex justify-end">
                      <button
                        type="button"
                        onClick={() => onNavigate(row.practiceSection as SectionId)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:underline dark:text-sky-400"
                      >
                        <span>{row.practiceLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* UNDERSTANDING THE BISE LAHORE ENGLISH PAPER */}
          <section className="rounded-2xl border border-sky-200 bg-white p-6 space-y-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-100 pb-4 dark:border-slate-800">
              <p className="text-xs font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                EXAMINATION STRATEGY GUIDE
              </p>
              <h3 className="mt-1 text-xl font-extrabold text-[#0f294a] dark:text-white">
                {UNDERSTANDING_BISE_PAPER.title}
              </h3>
              <p
                dir="rtl"
                className="font-urdu mt-0.5 text-right text-sm font-semibold text-teal-700 dark:text-teal-300"
              >
                {UNDERSTANDING_BISE_PAPER.urduTitle}
              </p>
            </div>

            {/* 1. Formats & Marks Logic */}
            <div className="grid gap-3 md:grid-cols-3">
              {UNDERSTANDING_BISE_PAPER.overviewPoints.map((pt) => (
                <div
                  key={pt.label}
                  className="rounded-xl border border-slate-200 bg-sky-50/50 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <h4 className="text-sm font-extrabold text-[#0f294a] dark:text-sky-300">
                    {pt.label}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {pt.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* 2. Word Limits Guide */}
            <div>
              <h4 className="inline-flex items-center gap-2 text-base font-extrabold text-[#0f294a] dark:text-white">
                <FileText className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                Question Formats &amp; Official Word Limits
              </h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {UNDERSTANDING_BISE_PAPER.wordLimitsGuide.map((item) => (
                  <div
                    key={item.question}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <p className="text-xs font-extrabold text-[#0f294a] dark:text-white">
                      {item.question}
                    </p>
                    <p className="font-mono-num mt-1 text-xs font-bold text-teal-700 dark:text-teal-400">
                      {item.limit}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">{item.tip}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Minute-by-Minute 150-Min Time Allocation Table */}
            <div>
              <h4 className="inline-flex items-center gap-2 text-base font-extrabold text-[#0f294a] dark:text-white">
                <Clock className="h-4 w-4 text-orange-600 dark:text-orange-400" aria-hidden="true" />
                Complete 150-Minute (2h 30m) Time Allocation Plan
              </h4>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      <th className="py-2.5 pr-4">Paper Section</th>
                      <th className="py-2.5 pr-4">Marks</th>
                      <th className="py-2.5 pr-4">Time Budget</th>
                      <th className="py-2.5">Examiner Focus</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {UNDERSTANDING_BISE_PAPER.timeAllocationPlan.map((row) => (
                      <tr key={row.step}>
                        <td className="py-2.5 pr-4 font-bold text-[#0f294a] dark:text-slate-200">
                          {row.step}
                        </td>
                        <td className="font-mono-num py-2.5 pr-4 font-bold text-teal-700 dark:text-teal-400">
                          {row.marks}
                        </td>
                        <td className="font-mono-num py-2.5 pr-4 font-bold text-orange-700 dark:text-orange-400">
                          {row.minutes}
                        </td>
                        <td className="py-2.5 text-slate-600 dark:text-slate-300">{row.focus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 4. Practical Examination Techniques */}
            <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-4 dark:border-teal-900/50 dark:bg-teal-950/20">
              <h4 className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0f294a] dark:text-teal-200">
                <ShieldCheck className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                High-Scoring BISE Examination Techniques
              </h4>
              <ul className="mt-2.5 list-inside list-disc space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                {UNDERSTANDING_BISE_PAPER.examTechniques.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* MODE 2: REMEMBER — HALL TIME PLAN & PAPER PATTERN FLASHCARDS       */}
      {/* ================================================================= */}
      {mode === 'remember' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-5 dark:border-amber-900/60 dark:bg-amber-950/30">
            <h3 className="inline-flex items-center gap-2 text-base font-extrabold text-amber-900 dark:text-amber-300">
              <Lightbulb className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              Golden 75-Mark Memory Rule
            </h3>
            <p className="mt-2 text-sm text-amber-950 dark:text-amber-100">
              <strong>Q-1 Objective (19 marks = 5+4+5+5)</strong> +{' '}
              <strong>Q-5 Essay/Paragraph (15 marks)</strong> make up <strong>45%</strong> of the
              entire paper! Protect 20 minutes for Objective, 30 minutes for Q-5, and 5 minutes at
              the end for proofreading spellings and punctuation.
            </p>
            <p
              dir="rtl"
              className="font-urdu mt-2.5 text-right text-base font-semibold text-[#0f294a] dark:text-amber-200"
            >
              معروضی پرچہ (5+4+5+5 = 19 نمبر) 20 منٹ میں حل کریں، مضمون (15 نمبر) کے لیے پورے 30 منٹ رکھیں اور آخر میں 5 منٹ نظرِ ثانی کے لیے بچائیں۔
            </p>
          </div>

          <FlashcardDeck
            title="BISE 2027 Paper Pattern Flashcards"
            cards={blueprintFlashcards}
            onCardReviewed={(cardId) => onRecordAnswer(`sim-item:${cardId}`, true)}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* MODE 3: PRACTISE — OPTION 1 (T1 TEST) OR OPTION 2 (EXTENSIONS)     */}
      {/* ================================================================= */}
      {mode === 'practise' && (
        <div className="space-y-6">
          {/* Option Tabs inside Practise */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Active Assessment Track
            </span>
            <div className="flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setSelectedOption('option-1-t1')}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                  selectedOption === 'option-1-t1'
                    ? 'bg-teal-600 text-white shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                OPTION 1: T1 Syllabus Test (7 Prescribed Areas Only)
              </button>
              <button
                type="button"
                onClick={() => setSelectedOption('option-2-bise2027')}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                  selectedOption === 'option-2-bise2027'
                    ? 'bg-orange-600 text-white shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                OPTION 2: Board Preparation Extensions (2027 Formats)
              </button>
            </div>
          </div>

          {/* OPTION 1: T1 SYLLABUS TEST */}
          {selectedOption === 'option-1-t1' && (
            <div className="space-y-5">
              <section className="rounded-2xl border border-teal-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                      OPTION 1 · COMPULSORY TERM 1 SYLLABUS TEST
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-[#0f294a] dark:text-white">
                      Seven Prescribed Term 1 Areas Only (No Off-Syllabus Topics)
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-amber-700 dark:text-amber-300">
                    T1 Assessment · Not an Annual 75-Mark Paper
                  </span>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {T1_SEVEN_AREAS.map((area) => (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => onNavigate(area.targetSection as SectionId)}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-left transition hover:border-teal-400 hover:bg-teal-50/50 dark:border-slate-800 dark:bg-slate-800/50"
                    >
                      <p className="font-mono-num text-xs font-bold text-teal-700 dark:text-teal-400">
                        {area.number}. {area.boardMapping}
                      </p>
                      <p className="mt-0.5 text-xs font-extrabold text-[#0f294a] dark:text-white">
                        {area.title}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                        {area.t1Scope}
                      </p>
                    </button>
                  ))}
                </div>

                {/* Preset Track Buttons for Option 1 */}
                <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <span className="mr-1 text-xs font-bold text-slate-500 dark:text-slate-400">
                    Choose T1 Test Mode:
                  </span>
                  {(
                    [
                      { id: 'objective-grammar', label: 'T1 Objective & Grammar (20m Timed)' },
                      { id: 'all-seven-areas', label: 'T1 Mixed All 7 Areas (10 Formats)' },
                      { id: 'writing-check', label: 'T1 Summary, Translation & 5 Essays (Rubric)' },
                    ] as const
                  ).map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setT1Preset(preset.id);
                        setT1EngineKey((k) => k + 1);
                      }}
                      className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                        t1Preset === preset.id
                          ? 'bg-[#0f294a] text-white dark:bg-sky-600'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </section>

              <AssessmentEngine
                key={`${t1Preset}-${t1EngineKey}`}
                headingTitle="Option 1: Term 1 Syllabus Assessment (7 Prescribed Areas Only)"
                initialConfig={t1PresetConfig}
                onRecordProgress={(qId, isCorrect, scorePercent) =>
                  onRecordAnswer(`sim-item:${qId}`, isCorrect, scorePercent)
                }
                onSessionCompleted={onSessionCompleted}
              />
            </div>
          )}

          {/* OPTION 2: BOARD PREPARATION EXTENSIONS (2027 FORMAT FAMILIARIZATION) */}
          {selectedOption === 'option-2-bise2027' && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-4 text-xs font-semibold text-orange-950 dark:border-orange-900/50 dark:bg-orange-950/25 dark:text-orange-100">
                <Layers className="mr-1.5 inline h-4 w-4 text-orange-600 dark:text-orange-400" aria-hidden="true" />
                These exercises are labeled <strong>BOARD PREPARATION EXTENSION</strong> to familiarize you with the 2027 PECTAA Model Paper question styles using Term 1-safe content (no invented off-syllabus textbook units).
              </div>

              {BOARD_EXTENSION_DEMOS.map((demo) => (
                <section
                  key={demo.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-orange-700 dark:text-orange-400">
                      {demo.badge}
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-[#0f294a] dark:text-white">
                      {demo.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {demo.description}
                    </p>
                  </div>

                  {demo.quizItems && (
                    <div className="space-y-4">
                      {demo.quizItems.map((q, idx) => (
                        <QuizCard
                          key={q.id}
                          question={q as QuizQuestion}
                          indexNumber={idx + 1}
                          onAnswered={(qId, isCorrect) =>
                            onRecordAnswer(`sim-item:${qId}`, isCorrect)
                          }
                        />
                      ))}
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-200 bg-sky-50/60 p-3 text-xs dark:border-slate-700 dark:bg-slate-800/60">
                        <span className="font-semibold text-[#0f294a] dark:text-slate-200">
                          Want all 30 prescribed Term 1 prepositions with 5 drill modes?
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigate('prepositions')}
                          className="inline-flex items-center gap-1.5 font-bold text-sky-700 hover:underline dark:text-sky-400"
                        >
                          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                          Go to Prepositions Revision Module
                        </button>
                      </div>
                    </div>
                  )}

                  {demo.steps && (
                    <div className="space-y-3">
                      {demo.steps.map((step) => (
                        <div
                          key={step.heading}
                          className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                        >
                          <p className="text-xs font-extrabold text-[#0f294a] dark:text-sky-300">
                            {step.heading}
                          </p>
                          <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                            {step.sample}
                          </p>
                        </div>
                      ))}
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => onNavigate('summary')}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700"
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          Practise T1 Prescribed Summary: My Beloved Pakistan
                        </button>
                      </div>
                    </div>
                  )}

                  {demo.comparison && (
                    <div className="space-y-3">
                      <div className="grid gap-3 md:grid-cols-2">
                        {demo.comparison.map((col) => (
                          <div
                            key={col.label}
                            className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                          >
                            <p className="text-xs font-extrabold text-[#0f294a] dark:text-sky-300">
                              {col.label}
                            </p>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                              {col.rule}
                            </p>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => onNavigate('essays')}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f294a] px-4 py-2 text-xs font-bold text-white hover:bg-sky-800 dark:bg-sky-600"
                        >
                          <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          Practise the 5 Prescribed Term 1 Essays
                        </button>
                      </div>
                    </div>
                  )}
                </section>
              ))}
            </div>
          )}
        </div>
      )}

      <TopicNavigatorFooter currentSection="exam-simulator" onNavigate={onNavigate} />
    </div>
  );
}
