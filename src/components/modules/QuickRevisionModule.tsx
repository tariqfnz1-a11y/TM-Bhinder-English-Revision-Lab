import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  Timer,
  Zap,
} from 'lucide-react';
import { MODULE_G_QUICK_REVISION_SHEETS } from '../../data/englishT1Content';
import { QuizQuestion, SectionId } from '../../types/revision';
import { TopicNavigatorFooter } from '../ClassroomShell';
import { QuizCard } from '../QuizCard';

interface QuickRevisionModuleProps {
  isCompleted: boolean;
  completedItems: number;
  totalItems: number;
  onRecordAnswer: (itemId: string, isCorrect: boolean) => void;
  onToggleComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

const FIVE_MINUTES = 5 * 60;

function formatTimer(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function QuickRevisionModule({
  isCompleted,
  completedItems,
  totalItems,
  onRecordAnswer,
  onToggleComplete,
  onNavigate,
}: QuickRevisionModuleProps) {
  const [selectedSheetId, setSelectedSheetId] = useState(MODULE_G_QUICK_REVISION_SHEETS[0].id);
  const [secondsLeft, setSecondsLeft] = useState(FIVE_MINUTES);
  const [running, setRunning] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const sheet =
    MODULE_G_QUICK_REVISION_SHEETS.find((s) => s.id === selectedSheetId) ??
    MODULE_G_QUICK_REVISION_SHEETS[0];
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

  const handleSwitchSheet = (id: string) => {
    setSelectedSheetId(id);
    setRunning(false);
    setSecondsLeft(FIVE_MINUTES);
    setResetKey((k) => k + 1);
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="rounded-2xl border border-amber-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-slate-950">
              <Zap className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                MODULE G · QUICK REVISION · One-Page Sheets &amp; 5-Minute Challenges
              </p>
              <h2 className="text-xl font-extrabold text-[#0f294a] sm:text-2xl dark:text-white">
                {sheet.title} — One-Page Revision Sheet
              </h2>
              <p
                dir="rtl"
                className="font-urdu mt-0.5 text-right text-sm font-semibold text-teal-700 dark:text-teal-300"
              >
                {sheet.urduTitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleComplete}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${
              isCompleted
                ? 'bg-teal-600 text-white hover:bg-teal-700'
                : 'border border-teal-600 bg-white text-teal-700 hover:bg-teal-50 dark:bg-slate-800 dark:text-teal-300'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {isCompleted ? 'Completed' : 'Mark Topic Complete'}
          </button>
        </div>

        {/* Sheet Selector + Progress */}
        <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {MODULE_G_QUICK_REVISION_SHEETS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSwitchSheet(item.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                  item.id === sheet.id
                    ? 'bg-[#0f294a] text-white dark:bg-sky-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-amber-50 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-amber-500 transition-all duration-300 dark:bg-amber-400"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="font-mono-num text-xs font-bold text-slate-600 dark:text-slate-300">
              {completedItems}/{totalItems} ({progressPct}%)
            </span>
          </div>
        </div>
      </div>

      {/* One-Page Revision Sheet Grid */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0f294a] dark:text-white">
            <BookMarked className="h-4 w-4 text-sky-600" />
            One-Page Summary Sheet · {sheet.boardWeight}
          </span>
          <button
            type="button"
            onClick={() => onNavigate(sheet.sectionId as SectionId)}
            className="text-xs font-extrabold text-sky-700 hover:underline dark:text-sky-400"
          >
            Open Full {sheet.title} Module →
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* 1. Key Definitions */}
          <div className="rounded-xl bg-sky-50/75 p-4 dark:bg-slate-800/70">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-sky-800 dark:text-sky-300">
              Key Definitions
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              {sheet.keyDefinitions.map((d) => (
                <li key={d}>• {d}</li>
              ))}
            </ul>
          </div>

          {/* 2. Important Rules */}
          <div className="rounded-xl bg-teal-50/75 p-4 dark:bg-teal-950/30">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-teal-800 dark:text-teal-300">
              Important Rules
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
              {sheet.importantRules.map((r) => (
                <li key={r}>• {r}</li>
              ))}
            </ul>
          </div>

          {/* 3. Frequently Confused Words */}
          <div className="rounded-xl bg-amber-50/85 p-4 dark:bg-amber-950/30">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-900 dark:text-amber-300">
              Frequently Confused Words
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
              {sheet.frequentlyConfused.map((fc) => (
                <li key={fc}>• {fc}</li>
              ))}
            </ul>
          </div>

          {/* 4. Important Examples */}
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0f294a] dark:text-sky-300">
              Important Examples
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs italic leading-relaxed text-slate-700 dark:text-slate-200">
              {sheet.importantExamples.map((ex) => (
                <li key={ex}>• "{ex}"</li>
              ))}
            </ul>
          </div>
        </div>

        {/* 5. Common Mistakes */}
        <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-4 dark:border-orange-900/50 dark:bg-orange-950/25">
          <h3 className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-orange-800 dark:text-orange-300">
            <AlertTriangle className="h-3.5 w-3.5" />
            Common Exam Mistakes to Avoid
          </h3>
          <ul className="mt-2 space-y-1 text-xs text-orange-950 dark:text-orange-200">
            {sheet.commonMistakes.map((m) => (
              <li key={m}>• {m}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Five-Minute Revision Challenge */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-orange-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <Timer className="h-5 w-5 text-orange-600" />
            <div>
              <h3 className="text-base font-extrabold text-[#0f294a] dark:text-white">
                5-Minute Revision Challenge: {sheet.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Complete these 5 rapid-fire checks in under 5 minutes.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className={`font-mono-num rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-base font-extrabold dark:border-slate-700 dark:bg-slate-800 ${
                secondsLeft < 60
                  ? 'text-orange-600 dark:text-orange-400'
                  : 'text-[#0f294a] dark:text-white'
              }`}
            >
              {formatTimer(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-1 rounded-xl bg-orange-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-orange-700"
            >
              {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {running ? 'Pause' : 'Start 5m'}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(FIVE_MINUTES);
                setResetKey((k) => k + 1);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>

        <div key={`${sheet.id}-${resetKey}`} className="space-y-4">
          {sheet.fiveMinuteChallenge.map((q, idx) => (
            <QuizCard
              key={q.id}
              indexNumber={idx + 1}
              question={
                {
                  ...q,
                  category: `5-Minute Sprint · ${sheet.title}`,
                } as QuizQuestion
              }
              onAnswered={(_, ok) => onRecordAnswer(`qr-item:${sheet.id}`, ok)}
            />
          ))}
        </div>
      </div>

      <TopicNavigatorFooter currentSection="quick-revision" onNavigate={onNavigate} />
    </div>
  );
}
