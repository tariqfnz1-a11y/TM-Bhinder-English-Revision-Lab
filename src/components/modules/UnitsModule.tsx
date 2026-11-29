import { useState } from 'react';
import { BookOpen, CheckCircle2, Eye, EyeOff, Lightbulb, XCircle } from 'lucide-react';
import { MODULE_A_UNIT_EXTRAS, T1_UNITS } from '../../data/englishT1Content';
import { FlashcardItem, LearningMode, QuizQuestion, SectionId } from '../../types/revision';
import {
  FlashcardDeck,
  HighlightText,
  LearningModeTabs,
  TopicNavigatorFooter,
} from '../ClassroomShell';
import { QuizCard } from '../QuizCard';

interface UnitsModuleProps {
  isCompleted: boolean;
  visitedModes: LearningMode[];
  completedItems: number;
  totalItems: number;
  onModeVisit: (mode: LearningMode) => void;
  onRecordAnswer: (itemId: string, isCorrect: boolean) => void;
  onToggleComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

export function UnitsModule({
  isCompleted,
  visitedModes,
  completedItems,
  totalItems,
  onModeVisit,
  onRecordAnswer,
  onToggleComplete,
  onNavigate,
}: UnitsModuleProps) {
  const [activeUnitIndex, setActiveUnitIndex] = useState(0);
  const [mode, setMode] = useState<LearningMode>('learn');
  const [practiceTab, setPracticeTab] = useState<'mcqs' | 'blanks' | 'tf'>('mcqs');
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [blankChoices, setBlankChoices] = useState<Record<string, string>>({});
  const [tfChoices, setTfChoices] = useState<Record<string, boolean>>({});

  const unit = T1_UNITS[activeUnitIndex];
  const extras = MODULE_A_UNIT_EXTRAS[unit.id as 'unit-1' | 'unit-2'];
  const allMcqs = [...unit.starterQuiz, ...extras.extraMcqs];
  const progressPct = Math.round((completedItems / Math.max(1, totalItems)) * 100);

  const handleModeChange = (nextMode: LearningMode) => {
    setMode(nextMode);
    onModeVisit(nextMode);
  };

  const toggleAnswer = (key: string) => {
    setRevealedAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePickBlank = (id: string, word: string, answer: string) => {
    setBlankChoices((prev) => ({ ...prev, [id]: word }));
    onRecordAnswer(`unit-item:${id}`, word === answer);
  };

  const handlePickTf = (id: string, picked: boolean, isTrue: boolean) => {
    setTfChoices((prev) => ({ ...prev, [id]: picked }));
    onRecordAnswer(`unit-item:${id}`, picked === isTrue);
  };

  const flashcards: FlashcardItem[] = unit.glossary.map((term) => ({
    id: `${unit.id}-fc-${term.word}`,
    frontTitle: term.word,
    frontSubtitle: `${term.partOfSpeech} · Unit ${unit.unitNumber}`,
    backMeaning: term.meaning,
    backTrick: `Remember in context of Unit ${unit.unitNumber}: ${unit.theme}`,
    backExample: term.example,
  }));

  return (
    <div className="space-y-6">
      {/* Textbook Header & Unit Switcher */}
      <div className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                MODULE A · TEXTBOOK · PECTAA Grade 10 · {unit.sourceRef}
              </p>
              <h2 className="text-xl font-extrabold text-[#0f294a] sm:text-2xl dark:text-white">
                Unit {unit.unitNumber}: {unit.title}
              </h2>
              {unit.urduTitle && (
                <p
                  dir="rtl"
                  className="font-urdu mt-0.5 text-right text-sm font-semibold text-teal-700 dark:text-teal-300"
                >
                  {unit.urduTitle}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleComplete}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${
              isCompleted
                ? 'bg-teal-600 text-white hover:bg-teal-700'
                : 'border border-teal-600 bg-white text-teal-700 hover:bg-teal-50 dark:bg-slate-800 dark:text-teal-300 dark:hover:bg-slate-700'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {isCompleted ? 'Completed' : 'Mark Topic Complete'}
          </button>
        </div>

        {/* Unit + Summary + Quick Sheet Controls */}
        <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div className="flex flex-wrap gap-2">
            {T1_UNITS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveUnitIndex(idx);
                  setRevealedAnswers({});
                }}
                className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                  activeUnitIndex === idx
                    ? 'bg-[#0f294a] text-white dark:bg-sky-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-sky-50 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                Unit {item.unitNumber}: {item.unitNumber === 1 ? 'Social Reforms' : 'My Beloved Pakistan'}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onNavigate('summary')}
              className="rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-extrabold text-[#0f294a] hover:bg-sky-100 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300"
            >
              Unit 2 Summary: My Beloved Pakistan →
            </button>
            <button
              type="button"
              onClick={() => onNavigate('quick-revision')}
              className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-extrabold text-amber-900 hover:bg-amber-100 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200"
            >
              1-Page Quick Sheet
            </button>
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

      {/* 3 Learning Options: LEARN | REMEMBER | PRACTISE */}
      <LearningModeTabs
        activeMode={mode}
        onChangeMode={handleModeChange}
        visitedModes={visitedModes}
      />

      {/* MODE 1: LEARN */}
      {mode === 'learn' && (
        <div className="space-y-6">
          {/* Brief Intro + Main Theme & Central Idea */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                {unit.genre} · {unit.theme}
              </span>
              <h3 className="mt-1 text-lg font-extrabold text-[#0f294a] dark:text-white">
                Brief Introduction &amp; Central Idea
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-200">
                <HighlightText text={unit.overview} keywords={unit.highlightWords ?? []} />
              </p>
              <div className="mt-3 rounded-xl bg-teal-50/80 p-4 text-sm text-teal-950 dark:bg-teal-950/35 dark:text-teal-200">
                <strong className="font-extrabold">Central Idea: </strong>
                {extras.centralIdea}
              </div>
              {unit.urduOverview && (
                <p
                  dir="rtl"
                  className="font-urdu mt-3 rounded-xl bg-sky-50/80 p-4 text-right text-base text-[#0f294a] dark:bg-slate-800/80 dark:text-sky-200"
                >
                  {unit.urduOverview}
                </p>
              )}
            </div>

            {/* Easy Student-Friendly Explanation */}
            <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-5 dark:border-slate-800 dark:bg-slate-800/60">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#0f294a] dark:text-sky-300">
                Easy Explanation of Unit {unit.unitNumber}
              </h4>
              <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {extras.easyExplanation.map((step) => (
                  <li key={step}>
                    <HighlightText text={step} keywords={unit.highlightWords ?? []} />
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <h4 className="text-sm font-extrabold text-[#0f294a] dark:text-sky-300">
                  Key Points to Remember
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {unit.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400" />
                      <span>
                        <HighlightText text={point} keywords={unit.highlightWords ?? []} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Grammar &amp; Language Skills in Unit {unit.unitNumber}
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {unit.skillsCovered.map((skill) => (
                      <li key={skill}>• {skill}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-4 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-300">
                  <p className="font-bold text-[#0f294a] dark:text-sky-300">
                    Editable Teacher Passage Slot (`src/data/englishT1Content.js`)
                  </p>
                  <p className="mt-1">{unit.teacherPassageSlot}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Important Vocabulary */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-extrabold text-[#0f294a] dark:text-white">
              Important Vocabulary (Unit {unit.unitNumber})
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {unit.glossary.map((term) => (
                <div
                  key={term.word}
                  className="rounded-xl border border-slate-200 bg-sky-50/40 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-base font-extrabold text-[#0f294a] dark:text-white">
                      {term.word}
                    </span>
                    <span className="text-[11px] font-bold uppercase text-sky-700 dark:text-sky-400">
                      {term.partOfSpeech}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">{term.meaning}</p>
                  <p className="mt-2 text-xs italic text-slate-600 dark:text-slate-400">
                    "{term.example}"
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Short-Answer Questions + Important Exam Questions */}
          <section className="space-y-4">
            <h3 className="text-lg font-extrabold text-[#0f294a] dark:text-white">
              Short-Answer &amp; Important Examination Questions (BISE Q-2)
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {unit.shortQuestions.map((sq, idx) => {
                const key = `sq-${unit.id}-${idx}`;
                const visible = Boolean(revealedAnswers[key]);
                return (
                  <div
                    key={sq.question}
                    className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                      Short Question {idx + 1}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#0f294a] dark:text-white">
                      {sq.question}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleAnswer(key)}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:underline dark:text-sky-400"
                    >
                      {visible ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      {visible ? 'Hide Solved Answer' : 'Show Solved Answer'}
                    </button>
                    {visible && (
                      <p className="mt-2.5 rounded-xl bg-teal-50 p-3 text-sm text-teal-950 dark:bg-teal-950/40 dark:text-teal-200">
                        <HighlightText text={sq.modelAnswer} keywords={unit.highlightWords ?? []} />
                      </p>
                    )}
                  </div>
                );
              })}

              {extras.examQuestions.map((eq, idx) => {
                const key = `eq-${unit.id}-${idx}`;
                const visible = Boolean(revealedAnswers[key]);
                return (
                  <div
                    key={eq.question}
                    className="rounded-2xl border border-orange-200 bg-orange-50/30 p-5 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-orange-700 dark:text-orange-400">
                        Important Board Question
                      </span>
                      <span className="font-mono-num text-xs font-bold text-slate-600 dark:text-slate-300">
                        {eq.marks} Marks
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-bold text-[#0f294a] dark:text-white">
                      {eq.question}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleAnswer(key)}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 hover:underline dark:text-orange-400"
                    >
                      {visible ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      {visible ? 'Hide Model Answer' : 'Show Board Model Answer'}
                    </button>
                    {visible && (
                      <p className="mt-2.5 rounded-xl bg-teal-50 p-3 text-sm text-teal-950 dark:bg-teal-950/40 dark:text-teal-200">
                        {eq.modelAnswer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* MODE 2: REMEMBER */}
      {mode === 'remember' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-5 dark:border-amber-900/60 dark:bg-amber-950/30">
            <h3 className="inline-flex items-center gap-2 text-base font-extrabold text-amber-900 dark:text-amber-300">
              <Lightbulb className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              Unit {unit.unitNumber} Memory Trick &amp; Central Idea
            </h3>
            <p className="mt-2 text-sm font-medium text-amber-950 dark:text-amber-100">
              {unit.memoryTip}
            </p>
            <p className="mt-2 text-xs font-semibold text-amber-900/90 dark:text-amber-200">
              Central Idea Anchor: {extras.centralIdea}
            </p>
          </div>

          <FlashcardDeck
            title={`Unit ${unit.unitNumber} Glossary`}
            cards={flashcards}
            onCardReviewed={(cardId) => onRecordAnswer(`unit-item:${cardId}`, true)}
          />
        </div>
      )}

      {/* MODE 3: PRACTISE */}
      {mode === 'practise' && (
        <div className="space-y-5">
          {/* Sub-tab switcher: MCQs | Fill in the Blanks | True/False */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-teal-200 bg-teal-50/70 p-3.5 dark:border-teal-900/50 dark:bg-teal-950/20">
            <p className="text-xs font-extrabold uppercase tracking-wider text-teal-900 dark:text-teal-200">
              Unit {unit.unitNumber} Interactive Practice (Instant Feedback)
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'mcqs', label: `MCQs (${allMcqs.length})` },
                { id: 'blanks', label: `Fill in the Blanks (${extras.fillBlanks.length})` },
                { id: 'tf', label: `True / False (${extras.trueFalse.length})` },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPracticeTab(t.id as 'mcqs' | 'blanks' | 'tf')}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition ${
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

          {/* 3A: MCQs */}
          {practiceTab === 'mcqs' && (
            <div className="space-y-4">
              {allMcqs.map((q, idx) => (
                <QuizCard
                  key={q.id}
                  question={q as QuizQuestion}
                  indexNumber={idx + 1}
                  onAnswered={(qId, ok) => onRecordAnswer(`unit-item:${qId}`, ok)}
                />
              ))}
            </div>
          )}

          {/* 3B: Fill in the Blanks */}
          {practiceTab === 'blanks' && (
            <div className="grid gap-4 md:grid-cols-2">
              {extras.fillBlanks.map((fb, idx) => {
                const picked = blankChoices[fb.id];
                const isCorrect = picked === fb.answer;

                return (
                  <div
                    key={fb.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <p className="font-mono-num text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                      Blank {idx + 1} · Unit {unit.unitNumber}
                    </p>
                    <p className="mt-2 text-sm font-semibold leading-relaxed text-[#0f294a] dark:text-slate-100">
                      {fb.sentenceBefore}
                      <span className="mx-1 inline-block min-w-[90px] border-b-2 border-sky-500 px-2 text-center font-extrabold text-sky-700 dark:text-sky-300">
                        {picked ?? '______'}
                      </span>
                      {fb.sentenceAfter}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {fb.wordBank.map((w) => {
                        let cls =
                          'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200';
                        if (picked) {
                          if (w === fb.answer) {
                            cls =
                              'border-teal-500 bg-teal-50 text-teal-900 dark:bg-teal-950/50 dark:text-teal-200';
                          } else if (picked === w) {
                            cls =
                              'border-orange-500 bg-orange-50 text-orange-900 dark:bg-orange-950/50 dark:text-orange-200';
                          }
                        }
                        return (
                          <button
                            key={w}
                            type="button"
                            onClick={() => handlePickBlank(fb.id, w, fb.answer)}
                            className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${cls}`}
                          >
                            {w}
                          </button>
                        );
                      })}
                    </div>

                    {picked && (
                      <div
                        className={`mt-3 flex items-start gap-2 rounded-xl p-3 text-xs ${
                          isCorrect
                            ? 'bg-teal-50 text-teal-900 dark:bg-teal-950/40 dark:text-teal-200'
                            : 'bg-amber-50 text-amber-950 dark:bg-amber-950/40 dark:text-amber-200'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                        ) : (
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
                        )}
                        <span>
                          <strong>{isCorrect ? 'Correct! ' : `Answer: ${fb.answer}. `}</strong>
                          {fb.explanation}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* 3C: True / False */}
          {practiceTab === 'tf' && (
            <div className="space-y-4">
              {extras.trueFalse.map((tf, idx) => {
                const picked = tfChoices[tf.id];
                const answered = picked !== undefined;
                const isCorrect = picked === tf.isTrue;

                return (
                  <div
                    key={tf.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <p className="font-mono-num text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                      Statement {idx + 1} · True or False
                    </p>
                    <p className="mt-1.5 text-sm font-bold text-[#0f294a] dark:text-slate-100">
                      {tf.statement}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      {[true, false].map((val) => {
                        let cls =
                          'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200';
                        if (answered) {
                          if (val === tf.isTrue) {
                            cls =
                              'border-teal-500 bg-teal-50 text-teal-900 dark:bg-teal-950/50 dark:text-teal-200';
                          } else if (picked === val) {
                            cls =
                              'border-orange-500 bg-orange-50 text-orange-900 dark:bg-orange-950/50 dark:text-orange-200';
                          }
                        }
                        return (
                          <button
                            key={String(val)}
                            type="button"
                            onClick={() => handlePickTf(tf.id, val, tf.isTrue)}
                            className={`rounded-xl border px-4 py-1.5 text-xs font-extrabold transition ${cls}`}
                          >
                            {val ? 'True' : 'False'}
                          </button>
                        );
                      })}
                    </div>

                    {answered && (
                      <p
                        className={`mt-3 rounded-xl p-3 text-xs font-medium ${
                          isCorrect
                            ? 'bg-teal-50 text-teal-900 dark:bg-teal-950/40 dark:text-teal-200'
                            : 'bg-amber-50 text-amber-950 dark:bg-amber-950/40 dark:text-amber-200'
                        }`}
                      >
                        {tf.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      <TopicNavigatorFooter currentSection="units" onNavigate={onNavigate} />
    </div>
  );
}
