import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  Lightbulb,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import {
  MODULE_E_CORRECTION_DRILLS,
  MODULE_E_PREP_COMMON_MISTAKES,
  T1_PREPOSITIONS,
} from '../../data/englishT1Content';
import { FlashcardItem, LearningMode, QuizQuestion, SectionId } from '../../types/revision';
import {
  FlashcardDeck,
  HighlightText,
  LearningModeTabs,
  TopicNavigatorFooter,
} from '../ClassroomShell';
import { QuizCard } from '../QuizCard';

interface PrepositionsModuleProps {
  isCompleted: boolean;
  visitedModes: LearningMode[];
  completedItems: number;
  totalItems: number;
  onModeVisit: (mode: LearningMode) => void;
  onRecordAnswer: (itemId: string, isCorrect: boolean) => void;
  onToggleComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

type PrepTab = 'mcq' | 'blanks' | 'match' | 'correct' | 'mixed';
type PrepId = keyof typeof MODULE_E_PREP_COMMON_MISTAKES;

export function PrepositionsModule({
  isCompleted,
  visitedModes,
  completedItems,
  totalItems,
  onModeVisit,
  onRecordAnswer,
  onToggleComplete,
  onNavigate,
}: PrepositionsModuleProps) {
  const [mode, setMode] = useState<LearningMode>('learn');
  const [practiceTab, setPracticeTab] = useState<PrepTab>('mcq');
  const [rangeFilter, setRangeFilter] = useState<'all' | '1-15' | '16-30'>('all');

  // Drill states
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [typedBlanks, setTypedBlanks] = useState<Record<string, string>>({});
  const [checkedBlanks, setCheckedBlanks] = useState<Record<string, boolean>>({});
  const [matchSetIndex, setMatchSetIndex] = useState(0);
  const [pickedHeadword, setPickedHeadword] = useState<string | null>(null);
  const [matchedPrepIds, setMatchedPrepIds] = useState<Record<string, boolean>>({});
  const [matchError, setMatchError] = useState<string | null>(null);
  const [mixedSeed, setMixedSeed] = useState(0);

  const progressPct = Math.round((completedItems / Math.max(1, totalItems)) * 100);

  const visibleItems = T1_PREPOSITIONS.filter((item) => {
    if (rangeFilter === '1-15') return item.itemNumber <= 15;
    if (rangeFilter === '16-30') return item.itemNumber >= 16;
    return true;
  });

  const handleModeChange = (nextMode: LearningMode) => {
    setMode(nextMode);
    onModeVisit(nextMode);
  };

  const pickOption = (id: string, idx: number, correctIndex: number) => {
    setSelected((prev) => ({ ...prev, [id]: idx }));
    onRecordAnswer(`prep-item:${id}`, idx === correctIndex);
  };

  // Match phrases: 5 sets of 6 items (covers all 30!)
  const matchItems = T1_PREPOSITIONS.slice(matchSetIndex * 6, matchSetIndex * 6 + 6);
  const sortedMatchTargets = [...matchItems].sort((a, b) =>
    a.preposition.localeCompare(b.preposition)
  );

  const handleMatchPrep = (targetItemId: string, targetPrep: string) => {
    if (!pickedHeadword) return;
    const pickedObj = matchItems.find((m) => m.id === pickedHeadword);
    if (!pickedObj) return;

    if (pickedObj.id === targetItemId || pickedObj.preposition === targetPrep) {
      setMatchedPrepIds((prev) => ({ ...prev, [pickedObj.id]: true }));
      setPickedHeadword(null);
      setMatchError(null);
      onRecordAnswer(`prep-item:${pickedObj.id}`, true);
    } else {
      setMatchError(`"${pickedObj.headword}" does not take "${targetPrep}". Try again!`);
    }
  };

  // Mixed 10-question rotating selection from all 30 items
  const mixedItems = Array.from({ length: 10 }, (_, idx) => {
    const item = T1_PREPOSITIONS[(idx * 3 + mixedSeed) % T1_PREPOSITIONS.length];
    return item;
  });

  const flashcards: FlashcardItem[] = T1_PREPOSITIONS.map((item) => ({
    id: `prep-fc-${item.id}`,
    frontTitle: `#${item.itemNumber}  ${item.headword} + ____`,
    frontSubtitle: item.meaning,
    backMeaning: `${item.headword} ${item.preposition}`,
    backTrick: `${item.memoryTip} (${MODULE_E_PREP_COMMON_MISTAKES[item.id as PrepId]})`,
    backExample: item.example,
  }));

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                MODULE E · PREPOSITIONS · Grammar Ch. 4 · Items #1–30 (Book pp. 110–111)
              </p>
              <h2 className="text-xl font-extrabold text-[#0f294a] sm:text-2xl dark:text-white">
                Words Followed by Appropriate Preposition (#1–30)
              </h2>
              <p
                dir="rtl"
                className="font-urdu mt-0.5 text-right text-sm font-semibold text-teal-700 dark:text-teal-300"
              >
                مخصوص حروفِ جار · پہلے 30 مقررہ الفاظ (سوال نمبر 1 معروضی)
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
            {(['all', '1-15', '16-30'] as const).map((r) => (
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
                {r === 'all' ? 'All 30 Items' : `Items ${r}`}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-sky-600 transition-all duration-300 dark:bg-sky-400"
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
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => {
              const mistake = MODULE_E_PREP_COMMON_MISTAKES[item.id as PrepId];
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0f294a] dark:text-white">
                      <span className="font-mono-num mr-1.5 text-xs text-slate-500 dark:text-slate-400">
                        #{item.itemNumber}
                      </span>
                      {item.headword}{' '}
                      <span className="text-sky-700 dark:text-sky-400">{item.preposition}</span>
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      {item.meaning}
                    </p>
                    <p className="mt-2.5 rounded-xl bg-sky-50/75 p-3 text-xs italic leading-relaxed text-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                      "<HighlightText text={item.example} keywords={[item.preposition]} />"
                    </p>
                  </div>

                  <p className="flex items-start gap-1.5 rounded-xl bg-orange-50/70 px-3 py-2 text-[11px] font-semibold text-orange-900 dark:bg-orange-950/30 dark:text-orange-200">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-600" />
                    <span>{mistake}</span>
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
              Quick Grouping Trick for Items 1–30
            </h3>
            <p className="mt-2 text-sm text-amber-950 dark:text-amber-100">
              Group <strong>"OF"</strong> adjectives together: <em>accused of, ashamed of, assure
              of, aware of, confident of, conscious of</em>. Group <strong>"TO"</strong> targets:
              <em> belong to, born to (parents), dear to, delivered to</em>.
            </p>
            <p
              dir="rtl"
              className="font-urdu mt-2.5 text-right text-base font-semibold text-[#0f294a] dark:text-amber-200"
            >
              ایک جیسے حروفِ جار (مثلاً of، to، for) والے الفاظ کو اکٹھا کر کے یاد کریں تاکہ امتحان میں غلطی نہ ہو۔
            </p>
          </div>

          <FlashcardDeck
            title="All 30 Fixed Prepositions"
            cards={flashcards}
            onCardReviewed={(cardId) => onRecordAnswer(`prep-item:${cardId}`, true)}
          />
        </div>
      )}

      {/* MODE 3: PRACTISE (All 5 Drill Modes) */}
      {mode === 'practise' && (
        <div className="space-y-5">
          {/* 5 Drill Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-teal-200 bg-teal-50/70 p-3 dark:border-teal-900/50 dark:bg-teal-950/20">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'mcq', label: '1. Multiple Choice' },
                { id: 'blanks', label: '2. Fill in the Blanks' },
                { id: 'match', label: '3. Match Phrases' },
                { id: 'correct', label: '4. Correct the Sentence' },
                { id: 'mixed', label: '5. Mixed Practice' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPracticeTab(t.id as PrepTab)}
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

          {/* 3.1 Multiple Choice */}
          {practiceTab === 'mcq' && (
            <div className="grid gap-5 md:grid-cols-2">
              {visibleItems.map((item) => {
                const chosen = selected[item.id];
                const answered = chosen !== undefined;
                const isCorrect = chosen === item.correctIndex;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div>
                      <span className="font-mono-num text-xs font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                        Item #{item.itemNumber} · {item.headword}
                      </span>
                      <p className="mt-2 text-sm font-bold text-[#0f294a] dark:text-slate-100">
                        {item.quizPrompt}
                      </p>
                    </div>
                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                      <div className="flex flex-wrap gap-2">
                        {item.options.map((opt, idx) => {
                          let cls =
                            'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200';
                          if (answered) {
                            if (idx === item.correctIndex) cls = 'border-teal-500 bg-teal-50 text-teal-900 dark:bg-teal-950/50 dark:text-teal-200';
                            else if (chosen === idx) cls = 'border-orange-500 bg-orange-50 text-orange-900 dark:bg-orange-950/50 dark:text-orange-200';
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => pickOption(item.id, idx, item.correctIndex)}
                              className={`rounded-xl border px-3.5 py-1.5 text-sm font-bold transition ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <p
                          className={`rounded-lg px-3 py-2 text-xs font-bold ${
                            isCorrect
                              ? 'bg-teal-50 text-teal-900 dark:bg-teal-950/40 dark:text-teal-200'
                              : 'bg-amber-50 text-amber-950 dark:bg-amber-950/40 dark:text-amber-200'
                          }`}
                        >
                          {isCorrect
                            ? `✓ Correct: "${item.headword} ${item.preposition}". ${item.memoryTip}`
                            : `✗ Answer: "${item.headword} ${item.preposition}". ${item.memoryTip}`}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* 3.2 Fill in the Blanks */}
          {practiceTab === 'blanks' && (
            <div className="grid gap-4 md:grid-cols-2">
              {visibleItems.map((item) => {
                const val = typedBlanks[item.id] ?? '';
                const checked = Boolean(checkedBlanks[item.id]);
                const isCorrect = val.trim().toLowerCase() === item.preposition.toLowerCase();
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <p className="font-mono-num text-xs font-bold text-sky-700 dark:text-sky-400">
                      Item #{item.itemNumber} ({item.headword})
                    </p>
                    <p className="text-sm font-semibold text-[#0f294a] dark:text-slate-100">
                      {item.quizPrompt}
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={val}
                        onChange={(e) => {
                          setTypedBlanks((prev) => ({ ...prev, [item.id]: e.target.value }));
                          setCheckedBlanks((prev) => ({ ...prev, [item.id]: false }));
                        }}
                        placeholder="Type preposition (e.g. by, of, on)..."
                        className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-800 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setCheckedBlanks((prev) => ({ ...prev, [item.id]: true }));
                          onRecordAnswer(`prep-item:${item.id}`, isCorrect);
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
                          ? `✓ Correct! "${item.headword} ${item.preposition}". ${item.memoryTip}`
                          : `✗ Answer is "${item.preposition}". ${item.memoryTip}`}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* 3.3 Match Phrases */}
          {practiceTab === 'match' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-extrabold text-[#0f294a] dark:text-white">
                    Match Headwords to Prepositions (5 Sets Covering #1–30)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Tap a word on the left, then tap its matching preposition on the right.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setMatchSetIndex(s);
                        setPickedHeadword(null);
                        setMatchError(null);
                      }}
                      className={`font-mono-num rounded-xl px-3 py-1.5 text-xs font-bold ${
                        matchSetIndex === s
                          ? 'bg-[#0f294a] text-white dark:bg-sky-600'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      #{s * 6 + 1}–{s * 6 + 6}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setMatchedPrepIds({});
                      setPickedHeadword(null);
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
                  {matchItems.map((m) => {
                    const done = Boolean(matchedPrepIds[m.id]);
                    const active = pickedHeadword === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        disabled={done}
                        onClick={() => {
                          setPickedHeadword(m.id);
                          setMatchError(null);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-bold transition ${
                          done
                            ? 'border-teal-300 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-200'
                            : active
                              ? 'border-sky-600 bg-sky-600 text-white'
                              : 'border-slate-200 bg-slate-50 text-[#0f294a] hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white'
                        }`}
                      >
                        <span>
                          #{m.itemNumber} {m.headword}
                        </span>
                        {done && <span className="text-xs font-extrabold">{m.preposition}</span>}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 gap-2 self-start">
                  {sortedMatchTargets.map((t) => {
                    const done = Boolean(matchedPrepIds[t.id]);
                    return (
                      <button
                        key={`${t.id}-target`}
                        type="button"
                        disabled={done}
                        onClick={() => handleMatchPrep(t.id, t.preposition)}
                        className={`rounded-xl border px-4 py-3 text-center text-sm font-extrabold transition ${
                          done
                            ? 'border-teal-300 bg-teal-50 text-teal-800 opacity-60 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-200'
                            : 'border-slate-200 bg-slate-50 text-[#0f294a] hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300'
                        }`}
                      >
                        {t.preposition}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 3.4 Correct the Sentence */}
          {practiceTab === 'correct' && (
            <div className="space-y-4">
              {MODULE_E_CORRECTION_DRILLS.map((drill, idx) => (
                <QuizCard
                  key={drill.id}
                  indexNumber={idx + 1}
                  question={
                    {
                      id: drill.id,
                      category: `Correct the Sentence · ${drill.itemRef}`,
                      prompt: `Fix the wrong preposition in: "${drill.wrongSentence}"`,
                      options: drill.options,
                      correctIndex: drill.correctIndex,
                      explanation: drill.explanation,
                    } as QuizQuestion
                  }
                  onAnswered={(qId, ok) => onRecordAnswer(`prep-item:${qId}`, ok)}
                />
              ))}
            </div>
          )}

          {/* 3.5 Mixed Practice */}
          {practiceTab === 'mixed' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-bold text-[#0f294a] dark:text-sky-200">
                  10-Question Mixed Review across Items #1–30
                </p>
                <button
                  type="button"
                  onClick={() => setMixedSeed((s) => (s + 5) % 30)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f294a] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-sky-900 dark:bg-sky-600"
                >
                  <Shuffle className="h-3.5 w-3.5" /> New Mixed Set
                </button>
              </div>
              {mixedItems.map((item, idx) => (
                <QuizCard
                  key={`${item.id}-${mixedSeed}`}
                  indexNumber={idx + 1}
                  question={
                    {
                      id: `${item.id}-mix-${mixedSeed}`,
                      category: `Mixed Drill · Item #${item.itemNumber}`,
                      prompt: item.quizPrompt,
                      options: item.options,
                      correctIndex: item.correctIndex,
                      explanation: `${item.headword} ${item.preposition}: ${item.memoryTip}`,
                    } as QuizQuestion
                  }
                  onAnswered={(_, ok) => onRecordAnswer(`prep-item:${item.id}`, ok)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <TopicNavigatorFooter currentSection="prepositions" onNavigate={onNavigate} />
    </div>
  );
}
