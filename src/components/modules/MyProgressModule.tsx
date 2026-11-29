import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileText,
  GraduationCap,
  Info,
  Languages,
  Layers,
  MessageSquareQuote,
  PenTool,
  Play,
  Printer,
  RotateCcw,
  Star,
  Trash2,
} from 'lucide-react';
import { DASHBOARD_SECTIONS } from '../../data/dashboardSections';
import { LearningMode, RevisionProgressState, SectionId } from '../../types/revision';
import { computeStudentProgressMetrics } from '../../utils/progressMetrics';
import { CompletedSessionSummary } from '../assessment/AssessmentEngine';
import { TopicNavigatorFooter } from '../ClassroomShell';
import { StudioViewMode, TeacherStudio } from '../teacher/TeacherStudio';

interface MyProgressModuleProps {
  progress: RevisionProgressState;
  overallPercent: number;
  completedSectionsCount: number;
  totalSectionsCount: number;
  maxStars: number;
  onNavigate: (section: SectionId) => void;
  onRecordPracticeAnswer: (questionId: string, isCorrect: boolean, scorePercent?: number) => void;
  onRecordTestSession: (summary: CompletedSessionSummary) => void;
  onResetAll: () => void;
}

const MODE_LABELS: { id: LearningMode; label: string }[] = [
  { id: 'learn', label: 'LEARN' },
  { id: 'remember', label: 'REMEMBER' },
  { id: 'practise', label: 'PRACTISE' },
];

export function MyProgressModule({
  progress,
  overallPercent,
  completedSectionsCount,
  totalSectionsCount,
  maxStars,
  onNavigate,
  onRecordPracticeAnswer,
  onRecordTestSession,
  onResetAll,
}: MyProgressModuleProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'student' | 'teacher'>('student');
  const [teacherInitialView, setTeacherInitialView] = useState<StudioViewMode>('test-paper');
  const [studioKey, setStudioKey] = useState(0);

  const metrics = useMemo(() => computeStudentProgressMetrics(progress), [progress]);
  const trackableCards = DASHBOARD_SECTIONS.filter((c) => c.id !== 'progress');

  const lastVisitedMeta = progress.lastActiveSection
    ? DASHBOARD_SECTIONS.find((c) => c.id === progress.lastActiveSection)
    : undefined;

  const openTeacherSummaryForPrint = () => {
    setTeacherInitialView('performance-summary');
    setStudioKey((k) => k + 1);
    setActiveTab('teacher');
  };

  const formatDateShort = (iso?: string) => {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Summary Card */}
      <div className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between print:hidden dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0f294a] text-white dark:bg-sky-600">
            <Award className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              MY PROGRESS &amp; TEACHER STUDIO · Saved Offline in Browser LocalStorage
            </p>
            <h2 className="text-2xl font-extrabold text-[#0f294a] dark:text-white">
              Student Progress &amp; Teacher Review Tools
            </h2>
            <p
              dir="rtl"
              className="font-urdu mt-0.5 text-right text-sm font-semibold text-teal-700 dark:text-teal-300"
            >
              میری تعلیمی کارکردگی، کمزور حصوں کی نشاندہی اور پرنٹ ایبل ٹیسٹ پیپرز
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={openTeacherSummaryForPrint}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0f294a] hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Printable Progress Summary
          </button>

          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-orange-300 bg-orange-50 px-3.5 py-2 text-xs font-bold text-orange-800 hover:bg-orange-100 dark:border-orange-800/60 dark:bg-orange-950/40 dark:text-orange-300"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset Local Progress
          </button>
        </div>
      </div>

      {/* Explicit Local-Only Privacy Disclosure (Prompt 7 requirement) */}
      <div className="flex items-start gap-3 rounded-2xl border border-sky-200 bg-sky-50/75 p-4 text-xs text-[#0f294a] print:hidden dark:border-sky-900/50 dark:bg-sky-950/30 dark:text-sky-100">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-700 dark:text-sky-400" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong>No Login or Personal Info Required:</strong> This app does not ask for your
          name, email, or account. All completed topics, drafts, and test scores stay strictly in{' '}
          <strong>this browser&apos;s localStorage</strong> so you can continue where you stopped,
          and are <strong>not automatically sent to the teacher</strong>. To share results or test
          papers with a teacher, use the <strong>Print / Save as PDF</strong> tools.
        </p>
      </div>

      {/* Primary View Tabs: Student Progress Dashboard | Teacher Review & Print Studio */}
      <div
        role="tablist"
        aria-label="Progress and Teacher Studio views"
        className="grid grid-cols-1 gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 sm:grid-cols-2 print:hidden dark:border-slate-800 dark:bg-slate-900"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'student'}
          onClick={() => setActiveTab('student')}
          className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold transition ${
            activeTab === 'student'
              ? 'bg-[#0f294a] text-white shadow-2xs dark:bg-sky-600'
              : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <Award className="h-4 w-4" aria-hidden="true" />
          Student Progress Dashboard
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'teacher'}
          onClick={() => {
            setTeacherInitialView('test-paper');
            setStudioKey((k) => k + 1);
            setActiveTab('teacher');
          }}
          className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold transition ${
            activeTab === 'teacher'
              ? 'bg-teal-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <GraduationCap className="h-4 w-4" aria-hidden="true" />
          Teacher Review &amp; Print Studio
        </button>
      </div>

      {/* ================================================================= */}
      {/* TAB 1: STUDENT PROGRESS DASHBOARD                                 */}
      {/* ================================================================= */}
      {activeTab === 'student' && (
        <div className="space-y-6">
          {/* Continue Where You Stopped */}
          {lastVisitedMeta && (
            <div className="flex flex-col gap-3 rounded-2xl border border-teal-200 bg-teal-50/75 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-teal-900/50 dark:bg-teal-950/25">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                  CONTINUE WHERE YOU STOPPED
                </p>
                <p className="mt-1 text-base font-extrabold text-[#0f294a] dark:text-white">
                  {lastVisitedMeta.title}
                </p>
                {progress.lastActiveAt && (
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                    Last studied on {formatDateShort(progress.lastActiveAt)} ·{' '}
                    {lastVisitedMeta.boardWeight}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => onNavigate(lastVisitedMeta.id)}
                className="inline-flex items-center gap-2 self-start rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-teal-700 sm:self-auto"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                Resume Topic
              </button>
            </div>
          )}

          {/* Top 4 Headline Metric Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Total Topics Completed
              </p>
              <p className="font-mono-num mt-2 text-3xl font-extrabold text-[#0f294a] dark:text-white">
                {completedSectionsCount} / {totalSectionsCount}
              </p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                <span className="font-mono-num font-bold text-teal-700 dark:text-teal-400">
                  {overallPercent}%
                </span>{' '}
                overall syllabus items completed.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                MCQ &amp; Objective Accuracy
              </p>
              <p className="font-mono-num mt-2 text-3xl font-extrabold text-teal-700 dark:text-teal-400">
                {metrics.mcqAccuracy.percent !== null ? `${metrics.mcqAccuracy.percent}%` : '—'}
              </p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                {metrics.mcqAccuracy.total > 0
                  ? `${metrics.mcqAccuracy.correct} of ${metrics.mcqAccuracy.total} objective answers correct.`
                  : 'Complete any MCQ or objective drill to track accuracy.'}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Achievement Stars
              </p>
              <p className="font-mono-num mt-2 flex items-center gap-2 text-3xl font-extrabold text-amber-600 dark:text-amber-400">
                <Star className="h-7 w-7 fill-amber-400 text-amber-500" aria-hidden="true" />
                {progress.totalStars} / {maxStars}
              </p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                Earn 3 stars per topic by completing drills with 80%+ score.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Tests Completed
              </p>
              <p className="font-mono-num mt-2 text-3xl font-extrabold text-sky-700 dark:text-sky-400">
                {metrics.recentTests.length}
              </p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                Practice &amp; timed sessions saved locally in this browser.
              </p>
            </div>
          </div>

          {/* Dedicated Skill Mastery Breakdown (Pairs, Prepositions, Narration, Translation, Essays) */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* Pair of Words Mastery */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0f294a] dark:text-white">
                  <Layers className="h-4 w-4 text-orange-600 dark:text-orange-400" aria-hidden="true" />
                  Pair of Words Mastery
                </span>
                <span className="font-mono-num text-xs font-bold text-orange-700 dark:text-orange-400">
                  {metrics.pairMastery.completedItems}/20 Pairs
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-orange-500 transition-all duration-500"
                  style={{ width: `${metrics.pairMastery.completionPercent}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <span>
                  Quiz Accuracy:{' '}
                  <strong className="font-mono-num">
                    {metrics.pairMastery.accuracy.percent !== null
                      ? `${metrics.pairMastery.accuracy.percent}%`
                      : 'Not quizzed yet'}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('pair-of-words')}
                  className="font-bold text-sky-700 hover:underline dark:text-sky-400"
                >
                  Open →
                </button>
              </div>
            </div>

            {/* Preposition Mastery */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0f294a] dark:text-white">
                  <Compass className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                  Preposition Mastery
                </span>
                <span className="font-mono-num text-xs font-bold text-sky-700 dark:text-sky-400">
                  {metrics.prepositionMastery.completedItems}/30 Items
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-sky-600 transition-all duration-500"
                  style={{ width: `${metrics.prepositionMastery.completionPercent}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <span>
                  Drill Accuracy:{' '}
                  <strong className="font-mono-num">
                    {metrics.prepositionMastery.accuracy.percent !== null
                      ? `${metrics.prepositionMastery.accuracy.percent}%`
                      : 'Not quizzed yet'}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('prepositions')}
                  className="font-bold text-sky-700 hover:underline dark:text-sky-400"
                >
                  Open →
                </button>
              </div>
            </div>

            {/* Narration Performance */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0f294a] dark:text-white">
                  <MessageSquareQuote
                    className="h-4 w-4 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  Narration Performance
                </span>
                <span className="font-mono-num text-xs font-bold text-amber-700 dark:text-amber-400">
                  {metrics.narrationPerformance.completedItems}/
                  {metrics.narrationPerformance.totalItems} Drills
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-amber-500 transition-all duration-500"
                  style={{ width: `${metrics.narrationPerformance.completionPercent}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <span>
                  Assertive Accuracy:{' '}
                  <strong className="font-mono-num">
                    {metrics.narrationPerformance.accuracy.percent !== null
                      ? `${metrics.narrationPerformance.accuracy.percent}%`
                      : 'Not quizzed yet'}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('narration')}
                  className="font-bold text-sky-700 hover:underline dark:text-sky-400"
                >
                  Open →
                </button>
              </div>
            </div>

            {/* Translation Practice Completed */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0f294a] dark:text-white">
                  <Languages className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                  Translation Practised
                </span>
                <span className="font-mono-num text-xs font-bold text-teal-700 dark:text-teal-400">
                  {metrics.translationCompleted.practicedCount}/10 Paragraphs
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-teal-600 transition-all duration-500"
                  style={{
                    width: `${Math.round((metrics.translationCompleted.practicedCount / 10) * 100)}%`,
                  }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <span>
                  Saved Drafts:{' '}
                  <strong className="font-mono-num">
                    {metrics.translationCompleted.draftsCount}/10
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('translation')}
                  className="font-bold text-sky-700 hover:underline dark:text-sky-400"
                >
                  Practise →
                </button>
              </div>
            </div>

            {/* Essay Practice Completed */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0f294a] dark:text-white">
                  <PenTool className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                  Essays Practised
                </span>
                <span className="font-mono-num text-xs font-bold text-sky-700 dark:text-sky-400">
                  {metrics.essayCompleted.practicedCount}/5 Essays
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-[#0f294a] transition-all duration-500 dark:bg-sky-400"
                  style={{
                    width: `${Math.round((metrics.essayCompleted.practicedCount / 5) * 100)}%`,
                  }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <span>
                  Saved Essay Drafts:{' '}
                  <strong className="font-mono-num">{metrics.essayCompleted.draftsCount}/5</strong>
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('essays')}
                  className="font-bold text-sky-700 hover:underline dark:text-sky-400"
                >
                  Practise →
                </button>
              </div>
            </div>

            {/* Textbook Summary & Units Quick Snapshot */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0f294a] dark:text-white">
                  <FileText className="h-4 w-4 text-[#0f294a] dark:text-sky-300" aria-hidden="true" />
                  Units 1–2 &amp; Summary
                </span>
                <span className="font-mono-num text-xs font-bold text-[#0f294a] dark:text-sky-300">
                  {progress.sections.units.completedItems + progress.sections.summary.completedItems}/
                  {progress.sections.units.totalItems + progress.sections.summary.totalItems} Items
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-teal-600 transition-all duration-500"
                  style={{
                    width: `${Math.round(
                      ((progress.sections.units.completedItems +
                        progress.sections.summary.completedItems) /
                        Math.max(
                          1,
                          progress.sections.units.totalItems + progress.sections.summary.totalItems
                        )) *
                        100
                    )}%`,
                  }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <span>My Beloved Pakistan &amp; Unit Exercises</span>
                <button
                  type="button"
                  onClick={() => onNavigate('summary')}
                  className="font-bold text-sky-700 hover:underline dark:text-sky-400"
                >
                  Summary →
                </button>
              </div>
            </div>
          </div>

          {/* Weak Areas Requiring Revision + Recent Test Scores */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Weak Areas Requiring Revision */}
            <section className="rounded-2xl border border-orange-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <h3 className="inline-flex items-center gap-2 text-base font-extrabold text-[#0f294a] dark:text-white">
                  <AlertTriangle className="h-4 w-4 text-orange-600 dark:text-orange-400" aria-hidden="true" />
                  Weak Areas Requiring Revision
                </h3>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Auto-Detected
                </span>
              </div>

              {metrics.weakAreas.length === 0 ? (
                <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-xs font-semibold text-teal-900 dark:border-teal-900/50 dark:bg-teal-950/25 dark:text-teal-200">
                  Excellent progress! All attempted Term 1 topics currently meet target accuracy
                  and completion benchmarks.
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {metrics.weakAreas.map((weak) => (
                    <div
                      key={weak.sectionId}
                      className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-800/50"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-[#0f294a] dark:text-white">
                          {weak.title}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                          {weak.reason}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate(weak.sectionId)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-orange-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-orange-700"
                      >
                        Revise Now
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Recent Test Scores */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <h3 className="inline-flex items-center gap-2 text-base font-extrabold text-[#0f294a] dark:text-white">
                  <ClipboardCheck className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                  Recent Test Scores
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigate('practice-tests')}
                  className="text-xs font-bold text-sky-700 hover:underline dark:text-sky-400"
                >
                  Take New Test →
                </button>
              </div>

              {metrics.recentTests.length === 0 ? (
                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300">
                  No completed assessment sessions yet. Finish a session in{' '}
                  <strong>Practice Tests</strong>, <strong>T1 Syllabus Test</strong>, or{' '}
                  <strong>Teacher Studio</strong> to log your scores here.
                </div>
              ) : (
                <div className="mt-4 space-y-2.5">
                  {metrics.recentTests.slice(0, 6).map((test) => (
                    <div
                      key={test.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/50"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#0f294a] dark:text-white">
                          {test.title}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {test.mode === 'teacher-custom'
                            ? 'Teacher Custom Test'
                            : test.mode === 'test'
                              ? 'Test Mode'
                              : 'Practice Mode'}{' '}
                          · {formatDateShort(test.dateIso)}
                          {test.subjectiveCount > 0
                            ? ` · ${test.subjectiveCount} Writing Rubric Item(s)`
                            : ''}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <span
                          className={`font-mono-num text-sm font-extrabold ${
                            test.scorePercent === null
                              ? 'text-sky-700 dark:text-sky-400'
                              : test.scorePercent >= 75
                                ? 'text-teal-700 dark:text-teal-400'
                                : test.scorePercent >= 50
                                  ? 'text-amber-700 dark:text-amber-400'
                                  : 'text-orange-700 dark:text-orange-400'
                          }`}
                        >
                          {test.scorePercent !== null ? `${test.scorePercent}%` : 'Self-Check'}
                        </span>
                        {test.objectiveTotal > 0 && (
                          <p className="font-mono-num text-[11px] text-slate-500 dark:text-slate-400">
                            {test.objectiveCorrect}/{test.objectiveTotal}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Section-by-Section Classroom Progress */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-extrabold text-[#0f294a] dark:text-white">
              Section-by-Section Classroom Progress
            </h3>

            <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
              {trackableCards.map((card) => {
                if (card.id === 'progress') return null;
                const rec = progress.sections[card.id];
                const pct = Math.round((rec.completedItems / Math.max(1, rec.totalItems)) * 100);
                const modesVisited = rec.modesVisited ?? [];

                return (
                  <div
                    key={card.id}
                    className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[#0f294a] dark:text-white">
                          {card.title}
                        </span>
                        {card.urduTitle && (
                          <span
                            dir="rtl"
                            className="font-urdu text-xs font-semibold text-sky-700 dark:text-sky-300"
                          >
                            {card.urduTitle}
                          </span>
                        )}
                        {rec.completed && (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400"
                            aria-label="Completed"
                          />
                        )}
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-3">
                        <div className="h-2 w-44 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                          <div
                            className="h-full rounded-full bg-sky-600 transition-all duration-500 dark:bg-sky-400"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="font-mono-num text-xs font-bold text-slate-600 dark:text-slate-400">
                          {rec.completedItems}/{rec.totalItems} ({pct}%)
                        </span>

                        <div className="flex items-center gap-1.5">
                          {MODE_LABELS.map((m) => {
                            const visited = modesVisited.includes(m.id);
                            return (
                              <span
                                key={m.id}
                                className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold tracking-wider ${
                                  visited
                                    ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-300'
                                    : 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
                                }`}
                              >
                                {m.label}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3].map((idx) => (
                          <Star
                            key={idx}
                            className={`h-4 w-4 ${
                              idx <= rec.starsEarned
                                ? 'fill-amber-400 text-amber-500'
                                : 'text-slate-300 dark:text-slate-700'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate(card.id)}
                        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0f294a] hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300"
                      >
                        Revise
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: TEACHER REVIEW & PRINT STUDIO                              */}
      {/* ================================================================= */}
      {activeTab === 'teacher' && (
        <TeacherStudio
          key={studioKey}
          progress={progress}
          metrics={metrics}
          overallPercent={overallPercent}
          completedSectionsCount={completedSectionsCount}
          totalSectionsCount={totalSectionsCount}
          maxStars={maxStars}
          initialViewMode={teacherInitialView}
          onRecordPracticeAnswer={onRecordPracticeAnswer}
          onRecordTestSession={onRecordTestSession}
          onRequestReset={() => setConfirmOpen(true)}
        />
      )}

      <div className="print:hidden">
        <TopicNavigatorFooter currentSection="progress" onNavigate={onNavigate} />
      </div>

      {/* Safe In-App Confirmation Modal (never window.confirm) */}
      {confirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs print:hidden"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center gap-3 text-orange-600 dark:text-orange-400">
              <Trash2 className="h-5 w-5" aria-hidden="true" />
              <h3 id="reset-dialog-title" className="text-lg font-extrabold text-[#0f294a] dark:text-white">
                Reset All Local Progress?
              </h3>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              This will clear your completed topics, earned stars, test scores, last visited
              checkpoint, and essay/translation drafts stored in this browser. Your Dark/Light
              appearance setting will stay.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmOpen(false);
                }}
                className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-bold text-white hover:bg-orange-700"
              >
                Yes, Reset Progress
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
