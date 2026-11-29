import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Dumbbell,
  Lightbulb,
  RotateCw,
} from 'lucide-react';
import { FlashcardItem, LearningMode, SectionId } from '../types/revision';

interface LearningModeTabsProps {
  activeMode: LearningMode;
  onChangeMode: (mode: LearningMode) => void;
  visitedModes?: LearningMode[];
}

const MODE_CONFIG: {
  id: LearningMode;
  label: string;
  urduLabel: string;
  hint: string;
  icon: typeof BookOpen;
  activeClass: string;
}[] = [
  {
    id: 'learn',
    label: 'LEARN',
    urduLabel: 'سیکھیں',
    hint: 'Rules & solved examples',
    icon: BookOpen,
    activeClass: 'bg-sky-600 text-white shadow-sm dark:bg-sky-500',
  },
  {
    id: 'remember',
    label: 'REMEMBER',
    urduLabel: 'یاد رکھیں',
    hint: 'Notes, tricks & flashcards',
    icon: Brain,
    activeClass: 'bg-amber-500 text-slate-950 shadow-sm dark:bg-amber-400',
  },
  {
    id: 'practise',
    label: 'PRACTISE',
    urduLabel: 'مشق کریں',
    hint: 'Interactive feedback',
    icon: Dumbbell,
    activeClass: 'bg-teal-600 text-white shadow-sm dark:bg-teal-500',
  },
];

export function LearningModeTabs({
  activeMode,
  onChangeMode,
  visitedModes = [],
}: LearningModeTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Section learning modes"
      className="grid grid-cols-1 gap-2.5 rounded-2xl border border-slate-200 bg-white p-2 sm:grid-cols-3 dark:border-slate-800 dark:bg-slate-900"
    >
      {MODE_CONFIG.map((mode) => {
        const Icon = mode.icon;
        const active = activeMode === mode.id;
        const visited = visitedModes.includes(mode.id);

        return (
          <button
            key={mode.id}
            role="tab"
            aria-selected={active}
            type="button"
            onClick={() => onChangeMode(mode.id)}
            className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition ${
              active
                ? mode.activeClass
                : 'bg-slate-50 text-slate-700 hover:bg-slate-100 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center gap-3">
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold tracking-wider">{mode.label}</span>
                  <span
                    dir="rtl"
                    className={`font-urdu text-xs ${
                      active ? 'opacity-90' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {mode.urduLabel}
                  </span>
                </div>
                <p
                  className={`text-xs ${
                    active ? 'opacity-90' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {mode.hint}
                </p>
              </div>
            </div>

            {visited && (
              <CheckCircle2
                className={`h-4 w-4 shrink-0 ${
                  active ? 'opacity-95' : 'text-teal-600 dark:text-teal-400'
                }`}
                aria-label={`${mode.label} visited`}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

interface FlashcardDeckProps {
  title: string;
  cards: FlashcardItem[];
  onCardReviewed?: (cardId: string) => void;
}

export function FlashcardDeck({ title, cards, onCardReviewed }: FlashcardDeckProps) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const safeIndex = Math.min(index, Math.max(0, cards.length - 1));
  const current = cards[safeIndex];

  if (!current) return null;

  const goPrev = () => {
    setFlipped(false);
    setIndex((prev) => (prev === 0 ? cards.length - 1 : prev - 1));
  };

  const goNext = () => {
    setFlipped(false);
    setIndex((prev) => (prev + 1) % cards.length);
  };

  const handleFlip = () => {
    const nextFlip = !flipped;
    setFlipped(nextFlip);
    if (nextFlip) {
      onCardReviewed?.(current.id);
    }
  };

  return (
    <div className="rounded-2xl border border-amber-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            Interactive Memory Flashcards · {title}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Click the card to reveal the memory trick and example, then step forward.
          </p>
        </div>
        <span className="font-mono-num text-xs font-extrabold text-[#0f294a] dark:text-sky-300">
          Card {safeIndex + 1} / {cards.length}
        </span>
      </div>

      {/* Card Surface */}
      <button
        type="button"
        onClick={handleFlip}
        aria-label={flipped ? 'Flip flashcard back to question side' : 'Flip flashcard to reveal answer'}
        className={`mt-4 flex min-h-[210px] w-full flex-col items-center justify-center rounded-2xl border-2 p-6 text-center transition ${
          flipped
            ? 'border-teal-400 bg-teal-50/70 dark:border-teal-600 dark:bg-teal-950/30'
            : 'border-sky-300 bg-sky-50/70 hover:border-sky-500 dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-sky-500'
        }`}
      >
        {!flipped ? (
          <div className="max-w-xl space-y-2.5">
            <span className="text-xs font-extrabold uppercase tracking-widest text-sky-700 dark:text-sky-400">
              Tap to Flip · Front
            </span>
            <h4 className="text-2xl font-extrabold tracking-tight text-[#0f294a] dark:text-white">
              {current.frontTitle}
            </h4>
            {current.frontSubtitle && (
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {current.frontSubtitle}
              </p>
            )}
            {current.frontUrdu && (
              <p
                dir="rtl"
                className="font-urdu pt-1 text-lg font-semibold text-[#0f294a] dark:text-sky-300"
              >
                {current.frontUrdu}
              </p>
            )}
          </div>
        ) : (
          <div className="max-w-xl space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-teal-700 dark:text-teal-400">
              Memory Answer & Trick
            </span>
            <p className="text-lg font-extrabold text-[#0f294a] dark:text-white">
              {current.backMeaning}
            </p>
            <div className="flex items-start justify-center gap-2 rounded-xl bg-amber-100/80 px-4 py-2.5 text-left text-xs font-semibold text-amber-950 dark:bg-amber-950/50 dark:text-amber-200">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>{current.backTrick}</span>
            </div>
            {current.backExample && (
              <p className="text-xs italic text-slate-700 dark:text-slate-300">
                "{current.backExample}"
              </p>
            )}
          </div>
        )}
      </button>

      {/* Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={goPrev}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0f294a] hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Previous Card
        </button>

        <button
          type="button"
          onClick={handleFlip}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f294a] px-4 py-2 text-xs font-bold text-white hover:bg-sky-900 dark:bg-sky-600 dark:hover:bg-sky-500"
        >
          <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
          {flipped ? 'Show Front' : 'Flip for Trick'}
        </button>

        <button
          type="button"
          onClick={goNext}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0f294a] hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          Next Card
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

interface HighlightTextProps {
  text: string;
  keywords: string[];
}

export function HighlightText({ text, keywords }: HighlightTextProps) {
  if (!keywords.length) return <>{text}</>;
  const escaped = keywords
    .filter(Boolean)
    .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!escaped.length) return <>{text}</>;

  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, i) => {
        const isMatch = keywords.some((k) => k.toLowerCase() === part.toLowerCase());
        return isMatch ? (
          <mark
            key={`${part}-${i}`}
            className="rounded bg-amber-100 px-1 py-0.5 font-bold text-[#0f294a] dark:bg-amber-900/50 dark:text-amber-200"
          >
            {part}
          </mark>
        ) : (
          <span key={`${part}-${i}`}>{part}</span>
        );
      })}
    </>
  );
}

const TOPIC_SEQUENCE: { id: SectionId; label: string }[] = [
  { id: 'units', label: 'Textbook (Units 1–2)' },
  { id: 'summary', label: 'Summary (My Beloved Pakistan)' },
  { id: 'essays', label: 'Essays (5 Topics)' },
  { id: 'translation', label: 'Translation (1–10)' },
  { id: 'pair-of-words', label: 'Pair of Words (1–20)' },
  { id: 'prepositions', label: 'Prepositions (1–30)' },
  { id: 'narration', label: 'Narration (Assertive)' },
  { id: 'quick-revision', label: 'Quick Revision Sheets' },
  { id: 'practice-tests', label: 'Practice Test' },
  { id: 'exam-simulator', label: 'Board Pattern' },
  { id: 'progress', label: 'My Progress' },
];

interface TopicNavigatorFooterProps {
  currentSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

export function TopicNavigatorFooter({
  currentSection,
  onNavigate,
}: TopicNavigatorFooterProps) {
  const idx = TOPIC_SEQUENCE.findIndex((t) => t.id === currentSection);
  if (idx === -1) return null;

  const prev = idx > 0 ? TOPIC_SEQUENCE[idx - 1] : null;
  const next = idx < TOPIC_SEQUENCE.length - 1 ? TOPIC_SEQUENCE[idx + 1] : null;

  return (
    <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
      {prev ? (
        <button
          type="button"
          onClick={() => onNavigate(prev.id)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-bold text-[#0f294a] transition hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Previous: {prev.label}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-bold text-[#0f294a] transition hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Dashboard</span>
        </button>
      )}

      {next && (
        <button
          type="button"
          onClick={() => onNavigate(next.id)}
          className="inline-flex items-center justify-end gap-2 rounded-xl bg-[#0f294a] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-sky-900 dark:bg-sky-600 dark:hover:bg-sky-500"
        >
          <span>Next: {next.label}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
