import { useState } from 'react';
import {
  ArrowLeftRight,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  MODULE_D_INCORRECT_USAGE_DRILLS,
  MODULE_D_PAIR_EXTRAS,
  T1_PAIR_OF_WORDS,
} from '../../data/englishT1Content';
import { FlashcardItem, LearningMode, SectionId } from '../../types/revision';
import {
  FlashcardDeck,
  HighlightText,
  LearningModeTabs,
  TopicNavigatorFooter,
} from '../ClassroomShell';

interface PairOfWordsModuleProps {
  isCompleted: boolean;
  visitedModes: LearningMode[];
  completedItems: number;
  totalItems: number;
  onModeVisit: (mode: LearningMode) => void;
  onRecordAnswer: (itemId: string, isCorrect: boolean) => void;
  onToggleComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

type PowPracticeTab = 'select' | 'match' | 'complete' | 'incorrect' | 'compose';
type PowId = keyof typeof MODULE_D_PAIR_EXTRAS;

export function PairOfWordsModule({
  isCompleted,
  visitedModes,
  completedItems,
  totalItems,
  onModeVisit,
  onRecordAnswer,
  onToggleComplete,
  onNavigate,
}: PairOfWordsModuleProps) {
  const [mode, setMode] = useState<LearningMode>('learn');
  const [practiceTab, setPracticeTab] = useState<PowPracticeTab>('select');
  const [rangeFilter, setRangeFilter] = useState<'all' | '1-10' | '11-20'>('all');

  // Drill states
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, 'A' | 'B'>>({});
  const [typedBlanks, setTypedBlanks] = useState<Record<string, string>>({});
  const [checkedBlanks, setCheckedBlanks] = useState<Record<string, boolean>>({});
  const [incorrectChoice, setIncorrectChoice] = useState<Record<string, 'A' | 'B'>>({});
  const [studentSentences, setStudentSentences] = useState<Record<string, string>>({});

  // Matching game state (4 rounds of 5 pairs = all 20 pairs)
  const [matchRound, setMatchRound] = useState(0);
  const [pickedWordKey, setPickedWordKey] = useState<string | null>(null);
  const [matchedKeys, setMatchedKeys] = useState<Record<string, boolean>>({});
  const [matchError, setMatchError] = useState<string | null>(null);

  const progressPct = Math.round((completedItems / Math.max(1, totalItems)) * 100);

  const visiblePairs = T1_PAIR_OF_WORDS.filter((p) => {
    if (rangeFilter === '1-10') return p.itemNumber <= 10;
    if (rangeFilter === '11-20') return p.itemNumber >= 11;
    return true;
  });

  const handleModeChange = (nextMode: LearningMode) => {
    setMode(nextMode);
    onModeVisit(nextMode);
  };

  const chooseSelectWord = (pairId: string, choice: 'A' | 'B', correct: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [pairId]: choice }));
    onRecordAnswer(`pow-item:${pairId}`, choice === correct);
  };

  // Matching game pairs for active round (5 pairs -> 10 word cards, sorted cleanly)
  const roundPairs = T1_PAIR_OF_WORDS.slice(matchRound * 5, matchRound * 5 + 5);
  const wordButtons = roundPairs.flatMap((p) => [
    { key: `${p.id}-A`, word: p.wordA, meaning: p.meaningA },
    { key: `${p.id}-B`, word: p.wordB, meaning: p.meaningB },
  ]);
  const meaningButtons = [...wordButtons].sort((a, b) => a.meaning.localeCompare(b.meaning));

  const handlePickMeaning = (meaningKey: string) => {
    if (!pickedWordKey) return;
    if (pickedWordKey === meaningKey) {
      setMatchedKeys((prev) => ({ ...prev, [meaningKey]: true }));
      setPickedWordKey(null);
      setMatchError(null);
      const baseId = meaningKey.replace(/-[AB]$/, '');
      onRecordAnswer(`pow-item:${baseId}`, true);
    } else {
      setMatchError('Not a match — check spelling & part of speech carefully!');
    }
  };

  const flashcards: FlashcardItem[] = T1_PAIR_OF_WORDS.map((pair) => {
    const extra = MODULE_D_PAIR_EXTRAS[pair.id as PowId];
    return {
      id: `pow-fc-${pair.id}`,
      frontTitle: `${pair.wordA}  /  ${pair.wordB}`,
      frontSubtitle: `Pair #${pair.itemNumber} · ${extra.usageDifference}`,
      frontUrdu: `${pair.wordA}: ${extra.urduA}  |  ${pair.wordB}: ${extra.urduB}`,
      backMeaning: `${pair.wordA}: ${pair.meaningA}  |  ${pair.wordB}: ${pair.meaningB}`,
      backTrick: pair.memoryTip,
      backExample: `${pair.sentenceA} — ${pair.sentenceB}`,
    };
  });

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="rounded-2xl border border-orange-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-600 text-white">
              <ArrowLeftRight className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-orange-700 dark:text-orange-400">
                MODULE D · PAIR OF WORDS · Grammar Ch. 4 · Pairs 1–20 (Book pp. 128–129)
              </p>
              <h2 className="text-xl font-extrabold text-[#0f294a] sm:text-2xl dark:text-white">
                Pair of Words – First 20 Prescribed Pairs
              </h2>
              <p
                dir="rtl"
                className="font-urdu mt-0.5 text-right text-sm font-semibold text-sky-700 dark:text-sky-300"
              >
                ہم آواز الفاظ کے جوڑے · پہلے 20 مقررہ جوڑے (سوال نمبر 7 — 5 نمبر)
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

        {/* Range & Progress */}
        <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div className="flex flex-wrap gap-2">
            {(['all', '1-10', '11-20'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRangeFilter(r)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition ${
                  rangeFilter === r
                    ? 'bg-[#0f294a] text-white dark:bg-sky-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-sky-50 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {r === 'all' ? 'All 20 Pairs' : `Pairs ${r}`}
              </button>
            ))}
          </div>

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

      {/* 3 Learning Options */}
      <LearningModeTabs
        activeMode={mode}
        onChangeMode={handleModeChange}
        visitedModes={visitedModes}
      />

      {/* MODE 1: LEARN */}
      {mode === 'learn' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 text-sm text-[#0f294a] dark:border-slate-800 dark:bg-slate-900 dark:text-sky-200">
            <span className="font-extrabold">BISE Q-7 Rule (5 Marks): </span>
            Learn each pair’s <strong>simple meaning</strong>, <strong>Urdu meaning</strong>,{' '}
            <strong>difference in usage</strong>, and write one clear original sentence per word.
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {visiblePairs.map((pair) => {
              const extra = MODULE_D_PAIR_EXTRAS[pair.id as PowId];
              return (
                <div
                  key={pair.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="font-mono-num text-xs font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                    Pair {pair.itemNumber} · {pair.wordA} / {pair.wordB}
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl bg-sky-50/75 p-3.5 dark:bg-slate-800/70">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-base font-extrabold text-[#0f294a] dark:text-white">
                          {pair.wordA}
                        </p>
                        <span
                          dir="rtl"
                          className="font-urdu text-xs font-semibold text-teal-700 dark:text-teal-300"
                        >
                          {extra.urduA}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        {pair.meaningA}
                      </p>
                      <p className="mt-2 text-xs italic leading-relaxed text-slate-800 dark:text-slate-200">
                        "<HighlightText text={pair.sentenceA} keywords={[pair.wordA]} />"
                      </p>
                    </div>

                    <div className="rounded-xl bg-sky-50/75 p-3.5 dark:bg-slate-800/70">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-base font-extrabold text-[#0f294a] dark:text-white">
                          {pair.wordB}
                        </p>
                        <span
                          dir="rtl"
                          className="font-urdu text-xs font-semibold text-teal-700 dark:text-teal-300"
                        >
                          {extra.urduB}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        {pair.meaningB}
                      </p>
                      <p className="mt-2 text-xs italic leading-relaxed text-slate-800 dark:text-slate-200">
                        "<HighlightText text={pair.sentenceB} keywords={[pair.wordB]} />"
                      </p>
                    </div>
                  </div>

                  <p className="rounded-xl bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                    <strong className="text-[#0f294a] dark:text-sky-300">Usage Difference: </strong>
                    {extra.usageDifference}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE 2: REMEMBER */}
      {mode === 'remember' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-5 dark:border-amber-900/60 dark:bg-amber-950/30">
            <h3 className="inline-flex items-center gap-2 text-base font-extrabold text-amber-900 dark:text-amber-300">
              <Lightbulb className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              Spelling &amp; Memory Shortcuts
            </h3>
            <p className="mt-2 text-sm text-amber-950 dark:text-amber-100">
              Spot the letter clue inside confusing pairs: <strong>advICE / devICE</strong> (-ce =
              noun) vs <strong>advISE / devISE</strong> (-se = verb); <strong>bErth</strong> (train
              bEd) vs <strong>bIrth</strong> (lIfe); <strong>dIAry</strong> (I write) vs{' '}
              <strong>dAIry</strong> (milk).
            </p>
            <p
              dir="rtl"
              className="font-urdu mt-2.5 text-right text-base font-semibold text-[#0f294a] dark:text-amber-200"
            >
              ایک جیسے تلفظ والے الفاظ میں حروفِ تہجی کا فرق یاد رکھیں اور ہر لفظ کے لیے الگ، سادہ اور واضح جملہ بنائیں۔
            </p>
          </div>

          <FlashcardDeck
            title="All 20 Prescribed Word Pairs"
            cards={flashcards}
            onCardReviewed={(cardId) => onRecordAnswer(`pow-item:${cardId}`, true)}
          />
        </div>
      )}

      {/* MODE 3: PRACTISE (All 5 Exercise Types) */}
      {mode === 'practise' && (
        <div className="space-y-5">
          {/* 5 Drill Mode Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-teal-200 bg-teal-50/70 p-3 dark:border-teal-900/50 dark:bg-teal-950/20">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'select', label: '1. Select Correct Word' },
                { id: 'match', label: '2. Matching Game' },
                { id: 'complete', label: '3. Complete Sentence' },
                { id: 'incorrect', label: '4. Spot Incorrect Usage' },
                { id: 'compose', label: '5. Make Your Own Sentence' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPracticeTab(t.id as PowPracticeTab)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                    practiceTab === t.id
                      ? 'bg-teal-600 text-white'
                      : 'bg-white text-slate-700 hover:bg-sky-50 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3.1 Select Correct Word */}
          {practiceTab === 'select' && (
            <div className="grid gap-5 md:grid-cols-2">
              {visiblePairs.map((pair) => {
                const picked = selectedAnswers[pair.id];
                const isCorrect = picked === pair.correctChoice;
                return (
                  <div
                    key={pair.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div>
                      <span className="font-mono-num text-xs font-extrabold uppercase tracking-wider text-orange-700 dark:text-orange-400">
                        Pair #{pair.itemNumber} · {pair.wordA} / {pair.wordB}
                      </span>
                      <p className="mt-2 text-sm font-bold leading-relaxed text-[#0f294a] dark:text-slate-100">
                        {pair.challengePrompt}
                      </p>
                    </div>
                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {(['A', 'B'] as const).map((choice) => {
                          const label = choice === 'A' ? pair.wordA : pair.wordB;
                          const chosen = picked === choice;
                          const right = pair.correctChoice === choice;
                          let cls =
                            'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200';
                          if (picked) {
                            if (right) cls = 'border-teal-500 bg-teal-50 text-teal-900 dark:bg-teal-950/50 dark:text-teal-200';
                            else if (chosen) cls = 'border-orange-500 bg-orange-50 text-orange-900 dark:bg-orange-950/50 dark:text-orange-200';
                          }
                          return (
                            <button
                              key={choice}
                              type="button"
                              onClick={() => chooseSelectWord(pair.id, choice, pair.correctChoice)}
                              className={`rounded-xl border px-4 py-1.5 text-sm font-bold transition ${cls}`}
                            >
                              {label}
                            </button>
                          );
                        })}
                        {picked && (
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-bold ${
                              isCorrect ? 'text-teal-700 dark:text-teal-400' : 'text-orange-700 dark:text-orange-400'
                            }`}
                          >
                            {isCorrect ? (
                              <>
                                <CheckCircle2 className="h-4 w-4" /> Correct!
                              </>
                            ) : (
                              <>
                                <XCircle className="h-4 w-4" /> Answer:{' '}
                                {pair.correctChoice === 'A' ? pair.wordA : pair.wordB}
                              </>
                            )}
                          </span>
                        )}
                      </div>
                      {picked && (
                        <p className="rounded-lg bg-amber-50/80 px-3 py-2 text-xs text-amber-950 dark:bg-amber-950/35 dark:text-amber-200">
                          {pair.memoryTip}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* 3.2 Matching Game */}
          {practiceTab === 'match' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-extrabold text-[#0f294a] dark:text-white">
                    Word-to-Meaning Matching Game (4 Rounds covering Pairs 1–20)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Step 1: Tap a word on the left. Step 2: Tap its exact meaning on the right.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[0, 1, 2, 3].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => {
                        setMatchRound(r);
                        setPickedWordKey(null);
                        setMatchError(null);
                      }}
                      className={`font-mono-num rounded-xl px-3 py-1.5 text-xs font-bold ${
                        matchRound === r
                          ? 'bg-[#0f294a] text-white dark:bg-sky-600'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      Pairs {r * 5 + 1}–{r * 5 + 5}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setMatchedKeys({});
                      setPickedWordKey(null);
                      setMatchError(null);
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset
                  </button>
                </div>
              </div>

              {matchError && (
                <p className="rounded-xl bg-orange-50 px-3.5 py-2 text-xs font-bold text-orange-800 dark:bg-orange-950/40 dark:text-orange-200">
                  {matchError}
                </p>
              )}

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                    1. Pick a Word
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {wordButtons.map((w) => {
                      const done = Boolean(matchedKeys[w.key]);
                      const active = pickedWordKey === w.key;
                      return (
                        <button
                          key={w.key}
                          type="button"
                          disabled={done}
                          onClick={() => {
                            setPickedWordKey(w.key);
                            setMatchError(null);
                          }}
                          className={`rounded-xl border px-3 py-2 text-left text-sm font-bold transition ${
                            done
                              ? 'border-teal-300 bg-teal-50 text-teal-800 opacity-75 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-300'
                              : active
                                ? 'border-sky-600 bg-sky-600 text-white'
                                : 'border-slate-200 bg-slate-50 text-[#0f294a] hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white'
                          }`}
                        >
                          {w.word}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                    2. Tap Matching Meaning
                  </p>
                  <div className="space-y-2">
                    {meaningButtons.map((m) => {
                      const done = Boolean(matchedKeys[m.key]);
                      return (
                        <button
                          key={m.key}
                          type="button"
                          disabled={done}
                          onClick={() => handlePickMeaning(m.key)}
                          className={`w-full rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition ${
                            done
                              ? 'border-teal-300 bg-teal-50 text-teal-900 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-200'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {done ? `✓ ${m.word} — ${m.meaning}` : m.meaning}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3.3 Complete the Sentence (Type Word) */}
          {practiceTab === 'complete' && (
            <div className="grid gap-4 md:grid-cols-2">
              {visiblePairs.map((pair) => {
                const target = pair.correctChoice === 'A' ? pair.wordA : pair.wordB;
                const val = typedBlanks[pair.id] ?? '';
                const checked = Boolean(checkedBlanks[pair.id]);
                const isCorrect = val.trim().toLowerCase() === target.toLowerCase();

                return (
                  <div
                    key={pair.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <p className="font-mono-num text-xs font-extrabold text-sky-700 dark:text-sky-400">
                      Pair #{pair.itemNumber} ({pair.wordA} / {pair.wordB})
                    </p>
                    <p className="text-sm font-semibold text-[#0f294a] dark:text-slate-100">
                      {pair.challengePrompt}
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={val}
                        onChange={(e) => {
                          setTypedBlanks((prev) => ({ ...prev, [pair.id]: e.target.value }));
                          setCheckedBlanks((prev) => ({ ...prev, [pair.id]: false }));
                        }}
                        placeholder="Type the missing word..."
                        className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-800 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setCheckedBlanks((prev) => ({ ...prev, [pair.id]: true }));
                          onRecordAnswer(`pow-item:${pair.id}`, isCorrect);
                        }}
                        className="rounded-xl bg-[#0f294a] px-4 py-1.5 text-xs font-bold text-white hover:bg-sky-900 dark:bg-sky-600"
                      >
                        Check
                      </button>
                    </div>
                    {checked && (
                      <p
                        className={`text-xs font-bold ${
                          isCorrect ? 'text-teal-700 dark:text-teal-400' : 'text-orange-700 dark:text-orange-400'
                        }`}
                      >
                        {isCorrect
                          ? `✓ Correct! "${target}" fits perfectly.`
                          : `✗ Expected "${target}". ${pair.memoryTip}`}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* 3.4 Identify Incorrect Usage */}
          {practiceTab === 'incorrect' && (
            <div className="grid gap-4 md:grid-cols-2">
              {MODULE_D_INCORRECT_USAGE_DRILLS.map((drill) => {
                const picked = incorrectChoice[drill.id];
                const isCorrect = picked === drill.incorrectOption;
                return (
                  <div
                    key={drill.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <p className="text-xs font-extrabold uppercase tracking-wider text-orange-700 dark:text-orange-400">
                      Spot the Incorrect Sentence · {drill.pairRef}
                    </p>
                    <div className="space-y-2">
                      {(['A', 'B'] as const).map((opt) => {
                        const txt = opt === 'A' ? drill.sentenceA : drill.sentenceB;
                        const isWrongTarget = opt === drill.incorrectOption;
                        let cls =
                          'border-slate-200 bg-slate-50 text-slate-800 hover:border-orange-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200';
                        if (picked) {
                          if (isWrongTarget) {
                            cls =
                              'border-teal-500 bg-teal-50 text-teal-950 dark:bg-teal-950/50 dark:text-teal-200';
                          } else if (picked === opt) {
                            cls =
                              'border-orange-500 bg-orange-50 text-orange-950 dark:bg-orange-950/50 dark:text-orange-200';
                          }
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setIncorrectChoice((prev) => ({ ...prev, [drill.id]: opt }));
                              onRecordAnswer(`pow-item:${drill.id}`, opt === drill.incorrectOption);
                            }}
                            className={`w-full rounded-xl border p-3 text-left text-xs font-semibold transition ${cls}`}
                          >
                            <span className="font-mono-num mr-2 font-extrabold">{opt}.</span>
                            {txt}
                          </button>
                        );
                      })}
                    </div>
                    {picked && (
                      <p
                        className={`rounded-xl p-3 text-xs font-medium ${
                          isCorrect
                            ? 'bg-teal-50 text-teal-900 dark:bg-teal-950/40 dark:text-teal-200'
                            : 'bg-amber-50 text-amber-950 dark:bg-amber-950/40 dark:text-amber-200'
                        }`}
                      >
                        {drill.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* 3.5 Make Your Own Sentence */}
          {practiceTab === 'compose' && (
            <div className="grid gap-4 md:grid-cols-2">
              {visiblePairs.map((pair) => {
                const valA = studentSentences[`${pair.id}-A`] ?? '';
                const valB = studentSentences[`${pair.id}-B`] ?? '';
                const hasA = valA.toLowerCase().includes(pair.wordA.toLowerCase());
                const hasB = valB.toLowerCase().includes(pair.wordB.toLowerCase());
                return (
                  <div
                    key={pair.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <p className="font-mono-num text-xs font-extrabold text-[#0f294a] dark:text-sky-300">
                      Pair #{pair.itemNumber}: Write one sentence for "{pair.wordA}" and one for "{pair.wordB}"
                    </p>
                    <div>
                      <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                        Sentence with "{pair.wordA}" ({pair.meaningA})
                      </label>
                      <input
                        type="text"
                        value={valA}
                        onChange={(e) => {
                          setStudentSentences((prev) => ({
                            ...prev,
                            [`${pair.id}-A`]: e.target.value,
                          }));
                          if (e.target.value.toLowerCase().includes(pair.wordA.toLowerCase())) {
                            onRecordAnswer(`pow-item:${pair.id}`, true);
                          }
                        }}
                        placeholder={`Write your sentence using "${pair.wordA}"...`}
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                      {valA.trim().length > 5 && (
                        <span
                          className={`mt-1 inline-block text-[11px] font-bold ${
                            hasA ? 'text-teal-700 dark:text-teal-400' : 'text-orange-600'
                          }`}
                        >
                          {hasA ? `✓ "${pair.wordA}" included` : `Remember to include "${pair.wordA}"`}
                        </span>
                      )}
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                        Sentence with "{pair.wordB}" ({pair.meaningB})
                      </label>
                      <input
                        type="text"
                        value={valB}
                        onChange={(e) => {
                          setStudentSentences((prev) => ({
                            ...prev,
                            [`${pair.id}-B`]: e.target.value,
                          }));
                          if (e.target.value.toLowerCase().includes(pair.wordB.toLowerCase())) {
                            onRecordAnswer(`pow-item:${pair.id}`, true);
                          }
                        }}
                        placeholder={`Write your sentence using "${pair.wordB}"...`}
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                      {valB.trim().length > 5 && (
                        <span
                          className={`mt-1 inline-block text-[11px] font-bold ${
                            hasB ? 'text-teal-700 dark:text-teal-400' : 'text-orange-600'
                          }`}
                        >
                          {hasB ? `✓ "${pair.wordB}" included` : `Remember to include "${pair.wordB}"`}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      <TopicNavigatorFooter currentSection="pair-of-words" onNavigate={onNavigate} />
    </div>
  );
}
