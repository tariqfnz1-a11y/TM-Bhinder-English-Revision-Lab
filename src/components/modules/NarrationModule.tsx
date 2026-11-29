import { useState } from 'react';
import { CheckCircle2, Lightbulb, MessageSquareQuote } from 'lucide-react';
import { MODULE_F_NARRATION_EXTRAS, T1_NARRATION_RULES } from '../../data/englishT1Content';
import { FlashcardItem, LearningMode, QuizQuestion, SectionId } from '../../types/revision';
import {
  FlashcardDeck,
  HighlightText,
  LearningModeTabs,
  TopicNavigatorFooter,
} from '../ClassroomShell';
import { QuizCard } from '../QuizCard';

interface NarrationModuleProps {
  isCompleted: boolean;
  visitedModes: LearningMode[];
  completedItems: number;
  totalItems: number;
  onModeVisit: (mode: LearningMode) => void;
  onRecordAnswer: (itemId: string, isCorrect: boolean) => void;
  onToggleComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

type NarrationPracticeTab = 'set5' | 'set8' | 'rv-pronoun' | 'correct' | 'complete';

const NARRATION_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'nar-fc-son',
    frontTitle: 'SON Pronoun Formula (1 – 2 – 3)',
    frontSubtitle: 'How pronouns change inside Assertive Indirect Speech',
    backMeaning: '1st Person (I/we) → Subject · 2nd Person (you) → Object · 3rd Person → No Change',
    backTrick: 'Write S-O-N under 1-2-3 on your rough sheet before solving Q-6.',
    backExample: 'He said to me, "You helped my brother." → He told me that I had helped his brother.',
  },
  {
    id: 'nar-fc-saidto',
    frontTitle: 'said vs said to + object',
    frontSubtitle: 'Reporting verb rule for Assertive statements',
    backMeaning: '"said" stays "said that..." · "said to me" becomes "told me that..."',
    backTrick: 'Never write "told to me" or "told that" without a listener object!',
    backExample: 'Ali said to Sara, "I am ready." → Ali told Sara that he was ready.',
  },
  {
    id: 'nar-fc-neg',
    frontTitle: 'Negative Assertive: "did not + V1"',
    frontSubtitle: 'Past Indefinite negative backshift',
    backMeaning: 'Changes to Past Perfect negative: "had not + 3rd form (V3)".',
    backTrick: 'Never write "had not went" — use "had not gone" (V3)!',
    backExample: 'He said, "I did not go." → He said that he had not gone.',
  },
  {
    id: 'nar-fc-rule7',
    frontTitle: 'says / will say + Statement (Rule 7)',
    frontSubtitle: 'Present or Future reporting verb rule',
    backMeaning: 'Keep the original tense unchanged inside the reported clause; only adjust pronouns.',
    backTrick: 'Look closely at "says" vs "said" — a single letter changes whether tense shifts back!',
    backExample: 'The teacher says, "The class has improved." → The teacher says that the class has improved.',
  },
];

const TIME_WORD_PAIRS = [
  ['this', 'that'],
  ['these', 'those'],
  ['here', 'there'],
  ['now', 'then'],
  ['today', 'that day'],
  ['tomorrow', 'the next day'],
  ['yesterday', 'the day before'],
  ['last night', 'the night before'],
  ['ago', 'before'],
];

export function NarrationModule({
  isCompleted,
  visitedModes,
  completedItems,
  totalItems,
  onModeVisit,
  onRecordAnswer,
  onToggleComplete,
  onNavigate,
}: NarrationModuleProps) {
  const [mode, setMode] = useState<LearningMode>('learn');
  const [practiceTab, setPracticeTab] = useState<NarrationPracticeTab>('set5');
  const [typedCompletions, setTypedCompletions] = useState<Record<string, string>>({});
  const [checkedCompletions, setCheckedCompletions] = useState<Record<string, boolean>>({});

  const progressPct = Math.round((completedItems / Math.max(1, totalItems)) * 100);

  const handleModeChange = (nextMode: LearningMode) => {
    setMode(nextMode);
    onModeVisit(nextMode);
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="rounded-2xl border border-amber-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-slate-950">
              <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                MODULE F · NARRATION · Assertive Sentences Only (Rules 1–3 &amp; 7, pp. 123–128)
              </p>
              <h2 className="text-xl font-extrabold text-[#0f294a] sm:text-2xl dark:text-white">
                Direct and Indirect Narration (Assertive Only)
              </h2>
              <p
                dir="rtl"
                className="font-urdu mt-0.5 text-right text-sm font-semibold text-teal-700 dark:text-teal-300"
              >
                بیانیہ جملے · ٹرم 1 میں صرف خبریہ (Assertive) مثبت اور منفی جملے شامل ہیں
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

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Strict Term 1 Scope: Positive &amp; Negative Assertive Statements ONLY (No questions, commands, or exclamations)
          </span>
          <div className="flex items-center gap-3">
            <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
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

      {/* 3 Learning Options */}
      <LearningModeTabs
        activeMode={mode}
        onChangeMode={handleModeChange}
        visitedModes={visitedModes}
      />

      {/* MODE 1: LEARN */}
      {mode === 'learn' && (
        <div className="space-y-6">
          {/* Core Concepts: Direct, Indirect, Reporting Verb, Use of that */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {MODULE_F_NARRATION_EXTRAS.coreDefinitions.map((c) => (
              <div
                key={c.term}
                className="rounded-2xl border border-sky-200 bg-sky-50/60 p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <h3 className="text-sm font-extrabold text-[#0f294a] dark:text-sky-300">
                  {c.term}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {c.definition}
                </p>
                <p className="mt-2 rounded-lg bg-white px-2.5 py-1.5 text-[11px] italic text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {c.example}
                </p>
              </div>
            ))}
          </div>

          {/* Positive & Negative Assertive Examples */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-extrabold text-[#0f294a] dark:text-white">
              Solved Positive &amp; Negative Assertive Statements
            </h3>
            <div className="grid gap-4 md:grid-cols-3">
              {MODULE_F_NARRATION_EXTRAS.positiveAndNegativeExamples.map((ex) => (
                <div
                  key={ex.type}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2 text-xs dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <p className="font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                    {ex.type}
                  </p>
                  <p className="text-slate-700 dark:text-slate-200">
                    <strong>Direct:</strong> {ex.direct}
                  </p>
                  <p className="font-bold text-teal-700 dark:text-teal-300">
                    <strong>Indirect:</strong> {ex.indirect}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{ex.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Simple Rule Table */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-extrabold text-[#0f294a] dark:text-white">
              Assertive Conversion Rule Table (Reporting Verb, Tenses &amp; Time Words)
            </h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[580px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="py-2.5 pr-4">Grammar Point</th>
                    <th className="py-2.5 pr-4">Direct Speech</th>
                    <th className="py-2.5 pr-4">Indirect Speech</th>
                    <th className="py-2.5">Example</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {MODULE_F_NARRATION_EXTRAS.ruleTableRows.map((row) => (
                    <tr key={row.aspect}>
                      <td className="py-3 pr-4 font-bold text-[#0f294a] dark:text-white">
                        {row.aspect}
                      </td>
                      <td className="py-3 pr-4 text-orange-700 dark:text-orange-300">{row.direct}</td>
                      <td className="py-3 pr-4 font-semibold text-teal-700 dark:text-teal-300">
                        {row.indirect}
                      </td>
                      <td className="py-3 italic text-slate-600 dark:text-slate-300">
                        {row.example}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Rules 1-3 & 7 Detailed Breakdown */}
          <section className="grid gap-4 md:grid-cols-2">
            {T1_NARRATION_RULES.map((rule) => (
              <div
                key={rule.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {rule.sourceRef}
                </p>
                <h3 className="mt-1 text-base font-extrabold text-[#0f294a] dark:text-white">
                  {rule.ruleTitle}
                </h3>
                <div className="mt-3 space-y-2 text-xs leading-relaxed">
                  <p className="rounded-lg bg-orange-50/70 p-2.5 text-slate-700 dark:bg-orange-950/30 dark:text-slate-200">
                    <span className="font-extrabold text-orange-700 dark:text-orange-400">
                      Direct:{' '}
                    </span>
                    <HighlightText
                      text={rule.directRule}
                      keywords={['Present Indefinite', 'Past Indefinite', '1st person', '2nd person', 'says', 'will say']}
                    />
                  </p>
                  <p className="rounded-lg bg-teal-50/70 p-2.5 text-slate-700 dark:bg-teal-950/30 dark:text-slate-200">
                    <span className="font-extrabold text-teal-700 dark:text-teal-400">
                      Indirect:{' '}
                    </span>
                    <HighlightText
                      text={rule.indirectRule}
                      keywords={['that', 'told', 'that day', 'the day before', 'original tense']}
                    />
                  </p>
                </div>
                <div className="mt-3 space-y-1 rounded-xl bg-sky-50/75 p-3 text-xs dark:bg-slate-800/70">
                  <p className="text-slate-700 dark:text-slate-300">
                    <span className="font-bold">Direct:</span> {rule.exampleDirect}
                  </p>
                  <p className="font-bold text-teal-800 dark:text-teal-300">
                    Indirect: {rule.exampleIndirect}
                  </p>
                </div>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* MODE 2: REMEMBER */}
      {mode === 'remember' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-5 dark:border-amber-900/60 dark:bg-amber-950/30">
            <h3 className="inline-flex items-center gap-2 text-base font-extrabold text-amber-900 dark:text-amber-300">
              <Lightbulb className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              Visual SON Formula &amp; Bilingual Rule
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-white p-3.5 text-center dark:bg-slate-900">
                <p className="font-mono-num text-xl font-extrabold text-sky-700 dark:text-sky-400">
                  1 → S
                </p>
                <p className="mt-1 text-xs font-bold text-[#0f294a] dark:text-white">
                  1st Person (I, we, my)
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">Changes with Subject</p>
              </div>
              <div className="rounded-xl bg-white p-3.5 text-center dark:bg-slate-900">
                <p className="font-mono-num text-xl font-extrabold text-teal-700 dark:text-teal-400">
                  2 → O
                </p>
                <p className="mt-1 text-xs font-bold text-[#0f294a] dark:text-white">
                  2nd Person (you, your)
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">Changes with Object</p>
              </div>
              <div className="rounded-xl bg-white p-3.5 text-center dark:bg-slate-900">
                <p className="font-mono-num text-xl font-extrabold text-orange-700 dark:text-orange-400">
                  3 → N
                </p>
                <p className="mt-1 text-xs font-bold text-[#0f294a] dark:text-white">
                  3rd Person (he, she, they)
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">No Change</p>
              </div>
            </div>
            <p
              dir="rtl"
              className="font-urdu mt-3 text-right text-base font-semibold text-[#0f294a] dark:text-amber-200"
            >
              خبریہ جملوں میں واوین ختم کر کے "that" لگائیں؛ "said to" کو "told" میں بدلیں اور ماضی کے reporting verb کی صورت میں زمانہ پیچھے لے جائیں۔
            </p>
          </div>

          <FlashcardDeck
            title="Assertive Narration Rules"
            cards={NARRATION_FLASHCARDS}
            onCardReviewed={(cardId) => onRecordAnswer(`nar-item:${cardId}`, true)}
          />

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0f294a] dark:text-sky-300">
              Nearness → Distance Time &amp; Place Cheat Table (Rule 3)
            </h3>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {TIME_WORD_PAIRS.map(([directWord, indirectWord]) => (
                <div
                  key={directWord}
                  className="flex items-center justify-between rounded-xl bg-sky-50/70 px-3.5 py-2 text-xs dark:bg-slate-800/70"
                >
                  <span className="font-bold text-orange-700 dark:text-orange-300">
                    {directWord}
                  </span>
                  <span className="text-slate-400">→</span>
                  <span className="font-extrabold text-teal-700 dark:text-teal-300">
                    {indirectWord}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: PRACTISE (5Q Set, 8Q Set, Reporting Verb/Pronoun, Correct Narration, Complete Sentence) */}
      {mode === 'practise' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-teal-200 bg-teal-50/70 p-3 dark:border-teal-900/50 dark:bg-teal-950/20">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'set5', label: '1. Practice Set (5 Qs)' },
                { id: 'set8', label: '2. Practice Set (8 Qs)' },
                { id: 'rv-pronoun', label: '3. Reporting Verb & Pronoun' },
                { id: 'correct', label: '4. Correct Wrong Narration' },
                { id: 'complete', label: '5. Complete Indirect Sentence' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPracticeTab(t.id as NarrationPracticeTab)}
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

          {/* 5-Question Assertive Set */}
          {practiceTab === 'set5' && (
            <div className="space-y-4">
              {MODULE_F_NARRATION_EXTRAS.practiceSet5.map((q, idx) => (
                <QuizCard
                  key={q.id}
                  indexNumber={idx + 1}
                  question={q as QuizQuestion}
                  onAnswered={(qId, ok) => onRecordAnswer(`nar-item:${qId}`, ok)}
                />
              ))}
            </div>
          )}

          {/* 8-Question Assertive Set */}
          {practiceTab === 'set8' && (
            <div className="space-y-4">
              {MODULE_F_NARRATION_EXTRAS.practiceSet8.map((q, idx) => (
                <QuizCard
                  key={q.id}
                  indexNumber={idx + 1}
                  question={q as QuizQuestion}
                  onAnswered={(qId, ok) => onRecordAnswer(`nar-item:${qId}`, ok)}
                />
              ))}
            </div>
          )}

          {/* Identify Reporting Verb & Select Pronoun */}
          {practiceTab === 'rv-pronoun' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-base font-extrabold text-[#0f294a] dark:text-white">
                  Part A: Identify the Reporting Verb
                </h3>
                {MODULE_F_NARRATION_EXTRAS.identifyReportingVerbDrills.map((d, idx) => (
                  <QuizCard
                    key={d.id}
                    indexNumber={idx + 1}
                    question={
                      {
                        id: d.id,
                        category: 'Identify Reporting Verb',
                        prompt: `Which words form the reporting verb in: ${d.sentence}`,
                        options: d.options,
                        correctIndex: d.correctIndex,
                        explanation: d.explanation,
                      } as QuizQuestion
                    }
                    onAnswered={(qId, ok) => onRecordAnswer(`nar-item:${qId}`, ok)}
                  />
                ))}
              </div>

              <div className="space-y-4">
                <h3 className="text-base font-extrabold text-[#0f294a] dark:text-white">
                  Part B: Select the Correct Pronoun (SON Rule)
                </h3>
                {MODULE_F_NARRATION_EXTRAS.selectPronounDrills.map((d, idx) => (
                  <QuizCard
                    key={d.id}
                    indexNumber={idx + 1}
                    question={
                      {
                        id: d.id,
                        category: `SON Pronoun Shift ("${d.directWord}")`,
                        prompt: d.prompt,
                        options: d.options,
                        correctIndex: d.correctIndex,
                        explanation: d.explanation,
                      } as QuizQuestion
                    }
                    onAnswered={(qId, ok) => onRecordAnswer(`nar-item:${qId}`, ok)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Correct the Wrong Narration */}
          {practiceTab === 'correct' && (
            <div className="space-y-4">
              {MODULE_F_NARRATION_EXTRAS.correctWrongNarrationDrills.map((d, idx) => (
                <QuizCard
                  key={d.id}
                  indexNumber={idx + 1}
                  question={
                    {
                      id: d.id,
                      category: 'Correct the Wrong Indirect Assertive Sentence',
                      prompt: `Spot and fix the mistake in: "${d.wrong}"`,
                      options: d.options,
                      correctIndex: d.correctIndex,
                      explanation: d.explanation,
                    } as QuizQuestion
                  }
                  onAnswered={(qId, ok) => onRecordAnswer(`nar-item:${qId}`, ok)}
                />
              ))}
            </div>
          )}

          {/* Complete the Indirect Sentence */}
          {practiceTab === 'complete' && (
            <div className="grid gap-4 md:grid-cols-2">
              {MODULE_F_NARRATION_EXTRAS.completeIndirectDrills.map((d, idx) => {
                const val = typedCompletions[d.id] ?? '';
                const checked = Boolean(checkedCompletions[d.id]);
                const isCorrect = val.trim().toLowerCase() === d.answer.toLowerCase();

                return (
                  <div
                    key={d.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <p className="font-mono-num text-xs font-extrabold text-amber-700 dark:text-amber-400">
                      Item {idx + 1} · Hint: {d.hint}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      <strong>Direct:</strong> {d.direct}
                    </p>
                    <p className="text-sm font-bold text-[#0f294a] dark:text-slate-100">
                      {d.beforeBlank}
                      <span className="mx-1 inline-block min-w-[70px] border-b-2 border-teal-500 px-1.5 text-center text-teal-700 dark:text-teal-300">
                        {val || '____'}
                      </span>
                      {d.afterBlank}
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={val}
                        onChange={(e) => {
                          setTypedCompletions((prev) => ({ ...prev, [d.id]: e.target.value }));
                          setCheckedCompletions((prev) => ({ ...prev, [d.id]: false }));
                        }}
                        placeholder="Type missing word(s)..."
                        className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-800 focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setCheckedCompletions((prev) => ({ ...prev, [d.id]: true }));
                          onRecordAnswer(`nar-item:${d.id}`, isCorrect);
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
                          ? `✓ Correct! ${d.explanation}`
                          : `✗ Expected "${d.answer}". ${d.explanation}`}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      <TopicNavigatorFooter currentSection="narration" onNavigate={onNavigate} />
    </div>
  );
}
