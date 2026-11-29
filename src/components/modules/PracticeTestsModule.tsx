import { useState } from 'react';
import { CheckCircle2, ClipboardCheck, Lightbulb, RotateCcw } from 'lucide-react';
import { FlashcardItem, LearningMode, SectionId } from '../../types/revision';
import { AssessmentEngine, CompletedSessionSummary } from '../assessment/AssessmentEngine';
import {
  FlashcardDeck,
  HighlightText,
  LearningModeTabs,
  TopicNavigatorFooter,
} from '../ClassroomShell';

interface PracticeTestsModuleProps {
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

const OBJECTIVE_STRATEGIES = [
  {
    code: 'Q-1(a) · Verb Forms',
    summary:
      'Scan for time signals like "since/for", "yesterday", "by the time", or "daily" before choosing the verb tense.',
    example: 'By the time the bell rang, the students had finished (earlier past action) their work.',
    keywords: ['had finished', 'since', 'by the time'],
  },
  {
    code: 'Q-1(b) · Spellings',
    summary:
      'Revise high-value glossary words from Unit 1 and Unit 2 focusing on double letters and "-able / -tion" endings.',
    example: 'Check Unit 1 words: accountable, emancipation, patriarchal, inseparable.',
    keywords: ['accountable', 'emancipation', 'patriarchal'],
  },
  {
    code: 'Q-1(c) · Synonyms & Meanings',
    summary:
      'Match each glossary word to its part of speech and context clue inside Unit 1 or Unit 2.',
    example: '"Strive" (verb) means to make sincere, determined efforts toward a goal.',
    keywords: ['strive', 'part of speech', 'context'],
  },
  {
    code: 'Q-1(d) · Grammar, Prepositions & -ough',
    summary:
      'Recall fixed prepositions (#1–30), hyphenated compound adjectives, and "-ough" sound groups from Unit 1.',
    example: 'Abide by · Confident of · Well-structured paragraph · Though rhymes with "oh".',
    keywords: ['abide by', 'confident of', 'well-structured'],
  },
];

const TEST_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'pt-fc-1',
    frontTitle: '"By the time..." + Past Simple',
    frontSubtitle: 'Q-1(a) Verb Form Trap',
    backMeaning: 'Use Past Perfect ("had + 3rd form") for the action completed earlier.',
    backTrick: 'Two past events = earlier event gets "had + V3", later event stays Past Simple.',
    backExample: 'By the time we reached the hall, the assembly had begun.',
  },
  {
    id: 'pt-fc-2',
    frontTitle: '"since" / "for" + Present Reference',
    frontSubtitle: 'Q-1(a) Continuous Duration Rule',
    backMeaning: 'Use Present Perfect Continuous ("has/have been + V-ing").',
    backTrick: '"Since" marks a starting point (morning, 2020); "for" marks total length (two hours).',
    backExample: 'It has been raining steadily since early morning.',
  },
  {
    id: 'pt-fc-3',
    frontTitle: 'Compound Adjective Before a Noun',
    frontSubtitle: 'Unit 1 Grammar Rule (p. 13)',
    backMeaning: 'Join two modifier words before a noun with a hyphen (-).',
    backTrick: 'Well-structured paragraph, fair-minded guardian, long-term reform.',
    backExample: 'She wrote a well-structured essay for class.',
  },
];

export function PracticeTestsModule({
  isCompleted,
  visitedModes,
  completedItems,
  totalItems,
  onModeVisit,
  onRecordAnswer,
  onSessionCompleted,
  onToggleComplete,
  onNavigate,
}: PracticeTestsModuleProps) {
  const [mode, setMode] = useState<LearningMode>('practise');
  const [engineResetKey, setEngineResetKey] = useState(0);

  const progressPct = Math.round((completedItems / Math.max(1, totalItems)) * 100);

  const handleModeChange = (nextMode: LearningMode) => {
    setMode(nextMode);
    onModeVisit(nextMode);
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="rounded-2xl border border-teal-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white">
              <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                PRACTICE &amp; ASSESSMENT ENGINE · 10 Formats · Easy / Standard / Challenge
              </p>
              <h2 className="text-xl font-extrabold text-[#0f294a] sm:text-2xl dark:text-white">
                Term 1 Interactive Practice &amp; Assessment Engine
              </h2>
              <p
                dir="rtl"
                className="font-urdu mt-0.5 text-right text-sm font-semibold text-sky-700 dark:text-sky-300"
              >
                مشقی ٹیسٹ اور تشخیصی انجن · مکمل ٹرم 1 نصاب کی موضوع وار جانچ
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setEngineResetKey((k) => k + 1)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              New Engine Session
            </button>

            <button
              type="button"
              onClick={onToggleComplete}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${
                isCompleted
                  ? 'bg-teal-600 text-white hover:bg-teal-700'
                  : 'border border-teal-600 bg-white text-teal-700 hover:bg-teal-50 dark:bg-slate-800 dark:text-teal-300'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {isCompleted ? 'Completed' : 'Mark Topic Complete'}
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Supports Practice Mode (immediate feedback) &amp; Test Mode (one-at-a-time, timer, review &amp; retry).
          </span>
          <div className="flex items-center gap-3">
            <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-teal-600 transition-all duration-300 dark:bg-teal-400"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="font-mono-num text-xs font-bold text-slate-600 dark:text-slate-300">
              {completedItems}/{totalItems} ({progressPct}%)
            </span>
          </div>
        </div>
      </div>

      {/* 3 Learning Options */}
      <LearningModeTabs
        activeMode={mode}
        onChangeMode={handleModeChange}
        visitedModes={visitedModes}
      />

      {/* MODE 1: LEARN */}
      {mode === 'learn' && (
        <div className="grid gap-4 md:grid-cols-2">
          {OBJECTIVE_STRATEGIES.map((item) => (
            <div
              key={item.code}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="text-base font-extrabold text-[#0f294a] dark:text-white">
                {item.code}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <HighlightText text={item.summary} keywords={item.keywords} />
              </p>
              <p className="mt-3 rounded-xl bg-sky-50/75 p-3 text-xs font-medium text-[#0f294a] dark:bg-slate-800 dark:text-sky-200">
                <strong>Example: </strong>
                <HighlightText text={item.example} keywords={item.keywords} />
              </p>
            </div>
          ))}
        </div>
      )}

      {/* MODE 2: REMEMBER */}
      {mode === 'remember' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-5 dark:border-amber-900/60 dark:bg-amber-950/30">
            <h3 className="inline-flex items-center gap-2 text-base font-extrabold text-amber-900 dark:text-amber-300">
              <Lightbulb className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              Avoid Common BISE Objective Mistakes
            </h3>
            <p className="mt-2 text-sm text-amber-950 dark:text-amber-100">
              Never rush Q-1! Read all four choices carefully—especially look-alike spellings (
              <em>Accountable</em> vs <em>Accountible</em>) and assertive reporting verbs (
              <em>said that</em> vs <em>asked if</em>).
            </p>
            <p
              dir="rtl"
              className="font-urdu mt-2.5 text-right text-base font-semibold text-[#0f294a] dark:text-amber-200"
            >
              معروضی سوالات حل کرتے وقت چاروں آپشنز توجہ سے پڑھیں؛ زمانے کے اشارے اور املا کے حروف ضرور چیک کریں۔
            </p>
          </div>

          <FlashcardDeck
            title="High-Yield Exam Traps"
            cards={TEST_FLASHCARDS}
            onCardReviewed={(cardId) => onRecordAnswer(`pt-item:${cardId}`, true)}
          />
        </div>
      )}

      {/* MODE 3: PRACTISE — FULL REUSABLE ASSESSMENT ENGINE */}
      {mode === 'practise' && (
        <AssessmentEngine
          key={engineResetKey}
          onRecordProgress={(qId, isCorrect, scorePercent) =>
            onRecordAnswer(`pt-item:${qId}`, isCorrect, scorePercent)
          }
          onSessionCompleted={onSessionCompleted}
        />
      )}

      <TopicNavigatorFooter currentSection="practice-tests" onNavigate={onNavigate} />
    </div>
  );
}
