import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Eye,
  EyeOff,
  Lightbulb,
  PenTool,
  Quote,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { MODULE_B_ESSAY_EXTRAS, T1_ESSAYS, T1_ESSAY_RUBRIC } from '../../data/englishT1Content';
import { FlashcardItem, LearningMode, SectionId } from '../../types/revision';
import {
  FlashcardDeck,
  HighlightText,
  LearningModeTabs,
  TopicNavigatorFooter,
} from '../ClassroomShell';

interface EssaysModuleProps {
  isCompleted: boolean;
  visitedModes: LearningMode[];
  completedItems: number;
  totalItems: number;
  essayNotes: Record<string, string>;
  onModeVisit: (mode: LearningMode) => void;
  onSaveNote: (essayId: string, note: string) => void;
  onRecordPractice: (itemId: string) => void;
  onToggleComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

type EssayId = keyof typeof MODULE_B_ESSAY_EXTRAS;

function getScrambledSentences(sentences: string[]): string[] {
  if (sentences.length < 4) return sentences;
  return [sentences[2], sentences[0], sentences[3], sentences[1]];
}

export function EssaysModule({
  isCompleted,
  visitedModes,
  completedItems,
  totalItems,
  essayNotes,
  onModeVisit,
  onSaveNote,
  onRecordPractice,
  onToggleComplete,
  onNavigate,
}: EssaysModuleProps) {
  const [selectedId, setSelectedId] = useState<string>(T1_ESSAYS[0].id);
  const [mode, setMode] = useState<LearningMode>('learn');
  const [practiceTab, setPracticeTab] = useState<'missing' | 'arrange' | 'write'>('missing');
  const [showModel, setShowModel] = useState(true);
  const [missingChoices, setMissingChoices] = useState<Record<string, string>>({});
  const [arrangedByEssay, setArrangedByEssay] = useState<Record<string, string[]>>({});
  const [arrangeChecked, setArrangeChecked] = useState<Record<string, boolean>>({});
  const [selfChecks, setSelfChecks] = useState<Record<string, boolean>>({});

  const essay = T1_ESSAYS.find((e) => e.id === selectedId) ?? T1_ESSAYS[0];
  const extras = MODULE_B_ESSAY_EXTRAS[essay.id as EssayId];
  const draft = essayNotes[essay.id] ?? '';
  const wordCount = draft.trim() ? draft.trim().split(/\s+/).length : 0;
  const modelWordCount = extras.modelEssay.trim().split(/\s+/).length;
  const progressPct = Math.round((completedItems / Math.max(1, totalItems)) * 100);

  const currentArrangement =
    arrangedByEssay[essay.id] ?? getScrambledSentences(extras.sentenceArrangement);

  const handleModeChange = (nextMode: LearningMode) => {
    setMode(nextMode);
    onModeVisit(nextMode);
  };

  const moveSentence = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= currentArrangement.length) return;
    const copy = [...currentArrangement];
    [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
    setArrangedByEssay((prev) => ({ ...prev, [essay.id]: copy }));
    setArrangeChecked((prev) => ({ ...prev, [essay.id]: false }));
  };

  const isOrderCorrect = extras.sentenceArrangement.every(
    (s, idx) => currentArrangement[idx] === s
  );

  const essayFlashcards: FlashcardItem[] = T1_ESSAYS.map((e) => {
    const eExtra = MODULE_B_ESSAY_EXTRAS[e.id as EssayId];
    return {
      id: `essay-fc-${e.id}`,
      frontTitle: e.title,
      frontSubtitle: `Target: ${e.targetWords} · 15 Marks`,
      frontUrdu: e.urduTitle,
      backMeaning: eExtra.fiveKeyPoints.join(' · '),
      backTrick: `Remember headings first: Intro → 3 Main Ideas → Conclusion.`,
      backExample: e.keyQuotations[0],
    };
  });

  const checklistItems = [
    'Clear opening paragraph introducing the topic cleanly',
    '3 organized body headings/ideas instead of random lines',
    'Used at least 3 vocabulary words or 1 quotation accurately',
    'Kept total length close to 150–200 words',
    'Checked verb tense consistency and spellings',
  ];

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white">
              <PenTool className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                MODULE B · Five Prescribed Term 1 Essays Only · {essay.sourceRef}
              </p>
              <h2 className="text-xl font-extrabold text-[#0f294a] sm:text-2xl dark:text-white">
                {essay.title}
              </h2>
              {essay.urduTitle && (
                <p
                  dir="rtl"
                  className="font-urdu mt-0.5 text-right text-sm font-semibold text-teal-700 dark:text-teal-300"
                >
                  {essay.urduTitle}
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
                : 'border border-teal-600 bg-white text-teal-700 hover:bg-teal-50 dark:bg-slate-800 dark:text-teal-300'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {isCompleted ? 'Completed' : 'Mark Topic Complete'}
          </button>
        </div>

        {/* 5 Prescribed Essay Cards Selector + Progress */}
        <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {T1_ESSAYS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                  onRecordPractice(`essay-item:${item.id}`);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                  item.id === essay.id
                    ? 'bg-[#0f294a] text-white dark:bg-sky-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-sky-50 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {idx + 1}. {item.title}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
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

      <LearningModeTabs
        activeMode={mode}
        onChangeMode={handleModeChange}
        visitedModes={visitedModes}
      />

      {/* MODE 1: LEARN */}
      {mode === 'learn' && (
        <div className="space-y-6">
          {/* Heading-based learning principle + BISE Rubric */}
          <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0f294a] dark:text-sky-300">
              Smart Method: Learn Headings &amp; Key Ideas (Not Sentence-by-Sentence Cramming)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Instead of memorizing 15 sentences word for word, memorize <strong>4 headings</strong>{' '}
              and <strong>5 key vocabulary words</strong>—then build your own clear sentences around
              them to earn full marks across the 15-mark BISE rubric:
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {T1_ESSAY_RUBRIC.map((item) => (
                <div
                  key={item.criterion}
                  className="rounded-xl border border-sky-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-800/80"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#0f294a] dark:text-white">
                      {item.criterion}
                    </span>
                    <span className="font-mono-num text-xs font-bold text-teal-700 dark:text-teal-400">
                      {item.marks}m
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{item.guide}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Intro, Main Ideas, Outline & Vocabulary */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl bg-sky-50/70 p-4 dark:bg-slate-800/70">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                  Introduction Focus
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {extras.introduction}
                </p>
                <p className="mt-2.5 text-xs italic text-[#0f294a] dark:text-sky-200">
                  Sample Hook: "
                  <HighlightText text={essay.openingHook} keywords={essay.highlightWords ?? []} />"
                </p>
              </div>

              <div className="rounded-xl bg-teal-50/60 p-4 dark:bg-slate-800/70">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                  Main Ideas
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                  {extras.mainIdeas.map((idea) => (
                    <li key={idea} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                      <span>{idea}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Essay Outline (4 Headings)
                </h4>
                <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-300">
                  {essay.outlinePoints.map((pt) => (
                    <li key={pt}>
                      <HighlightText text={pt} keywords={essay.highlightWords ?? []} />
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Important Vocabulary &amp; Quotations
                </h4>
                <div className="mt-2 space-y-1.5 text-xs">
                  {extras.vocabulary.map((v) => (
                    <p key={v.word} className="text-slate-700 dark:text-slate-300">
                      <strong className="text-[#0f294a] dark:text-sky-300">{v.word}:</strong>{' '}
                      {v.meaning}
                    </p>
                  ))}
                </div>
                <div className="mt-3 border-t border-slate-200 pt-2.5 text-xs font-semibold text-amber-900 dark:border-slate-700 dark:text-amber-300">
                  {essay.keyQuotations.map((q) => (
                    <p key={q}>• {q}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Teacher-Created Model Essay (~150-200 words) */}
            <div className="rounded-2xl border border-sky-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-950/40">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-base font-extrabold text-[#0f294a] dark:text-white">
                    Teacher-Created Model Essay: "{essay.title}"
                  </h4>
                  <span className="font-mono-num text-xs font-bold text-teal-700 dark:text-teal-400">
                    Approx. {modelWordCount} words · Target 150–200 words
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowModel((m) => !m)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:underline dark:text-sky-400"
                >
                  {showModel ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {showModel ? 'Hide Model Essay' : 'Reveal Model Essay'}
                </button>
              </div>

              {showModel && (
                <div className="mt-3 space-y-3 font-serif-text text-sm leading-relaxed text-slate-800 sm:text-base dark:text-slate-200">
                  {extras.modelEssay.split('\n\n').map((para) => (
                    <p key={para}>
                      <HighlightText
                        text={para}
                        keywords={[
                          ...(essay.highlightWords ?? []),
                          ...extras.vocabulary.map((v) => v.word),
                        ]}
                      />
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: REMEMBER */}
      {mode === 'remember' && (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-5 dark:border-amber-900/60 dark:bg-amber-950/30">
              <h3 className="inline-flex items-center gap-1.5 text-sm font-extrabold text-amber-900 dark:text-amber-300">
                <Lightbulb className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                Five Key Points to Memorize ({essay.title})
              </h3>
              <ol className="mt-2.5 list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                {extras.fiveKeyPoints.map((kp) => (
                  <li key={kp}>{kp}</li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-5 dark:border-amber-900/60 dark:bg-amber-950/30">
              <h3 className="inline-flex items-center gap-1.5 text-sm font-extrabold text-amber-900 dark:text-amber-300">
                <Quote className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                Quotations &amp; Bilingual Memory Tip
              </h3>
              <ul className="mt-2 space-y-1 text-xs font-semibold text-amber-950 dark:text-amber-100">
                {essay.keyQuotations.map((q) => (
                  <li key={q}>• {q}</li>
                ))}
              </ul>
              <p
                dir="rtl"
                className="font-urdu mt-3 text-right text-sm font-semibold text-[#0f294a] dark:text-amber-200"
              >
                پورا مضمون رٹنے کے بجائے صرف 5 اہم نکات اور ایک حوالہ (Quotation) ذہن میں رکھیں اور اپنے الفاظ میں لکھیں۔
              </p>
            </div>
          </div>

          <FlashcardDeck
            title="All 5 Prescribed T1 Essays"
            cards={essayFlashcards}
            onCardReviewed={(id) => onRecordPractice(id)}
          />
        </div>
      )}

      {/* MODE 3: PRACTISE */}
      {mode === 'practise' && (
        <div className="space-y-5">
          {/* Sub-tabs: Missing-Word | Sentence Arrangement | Writing Workspace */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-teal-200 bg-teal-50/70 p-3.5 dark:border-teal-900/50 dark:bg-teal-950/20">
            <p className="text-xs font-extrabold uppercase tracking-wider text-teal-900 dark:text-teal-200">
              Practise "{essay.title}"
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'missing', label: '1. Missing-Word Practice' },
                { id: 'arrange', label: '2. Sentence Arrangement' },
                { id: 'write', label: '3. Writing Workspace & Checklist' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPracticeTab(t.id as 'missing' | 'arrange' | 'write')}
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

          {/* 3A: Missing-Word Practice */}
          {practiceTab === 'missing' && (
            <div className="grid gap-4 md:grid-cols-2">
              {extras.missingWordPractice.map((m, idx) => {
                const picked = missingChoices[m.id];
                const isCorrect = picked === m.answer;

                return (
                  <div
                    key={m.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                  >
                    <p className="font-mono-num text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                      Blank {idx + 1} · {essay.title}
                    </p>
                    <p className="mt-2 text-sm font-semibold leading-relaxed text-[#0f294a] dark:text-slate-100">
                      {m.before}
                      <span className="mx-1 inline-block min-w-[90px] border-b-2 border-sky-500 px-2 text-center font-extrabold text-sky-700 dark:text-sky-300">
                        {picked ?? '______'}
                      </span>
                      {m.after}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {m.options.map((opt) => {
                        let cls =
                          'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200';
                        if (picked) {
                          if (opt === m.answer) {
                            cls =
                              'border-teal-500 bg-teal-50 text-teal-900 dark:bg-teal-950/50 dark:text-teal-200';
                          } else if (picked === opt) {
                            cls =
                              'border-orange-500 bg-orange-50 text-orange-900 dark:bg-orange-950/50 dark:text-orange-200';
                          }
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setMissingChoices((prev) => ({ ...prev, [m.id]: opt }));
                              onRecordPractice(`essay-item:${m.id}`);
                            }}
                            className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {picked && (
                      <p
                        className={`mt-3 flex items-start gap-1.5 rounded-xl p-2.5 text-xs font-medium ${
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
                          <strong>{isCorrect ? 'Correct! ' : `Answer: ${m.answer}. `}</strong>
                          {m.explanation}
                        </span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* 3B: Sentence Arrangement Activity */}
          {practiceTab === 'arrange' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-[#0f294a] dark:text-white">
                    Arrange the 4 Essay Sentences in Logical Order (Intro → Body → Conclusion)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Use Up / Down buttons to place the four sentences in paragraph order, then verify.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setArrangedByEssay((prev) => ({
                        ...prev,
                        [essay.id]: getScrambledSentences(extras.sentenceArrangement),
                      }));
                      setArrangeChecked((prev) => ({ ...prev, [essay.id]: false }));
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setArrangeChecked((prev) => ({ ...prev, [essay.id]: true }));
                      if (isOrderCorrect) onRecordPractice(`essay-item:arr-${essay.id}`);
                    }}
                    className="rounded-xl bg-[#0f294a] px-4 py-1.5 text-xs font-bold text-white hover:bg-sky-900 dark:bg-sky-600"
                  >
                    Check Order
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {currentArrangement.map((sentence, idx) => (
                  <div
                    key={sentence}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/70"
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono-num flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-sky-600 text-xs font-extrabold text-white">
                        {idx + 1}
                      </span>
                      <p className="text-sm text-slate-800 dark:text-slate-100">{sentence}</p>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      <button
                        type="button"
                        aria-label={`Move sentence ${idx + 1} up`}
                        disabled={idx === 0}
                        onClick={() => moveSentence(idx, -1)}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 disabled:opacity-40 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Move sentence ${idx + 1} down`}
                        disabled={idx === currentArrangement.length - 1}
                        onClick={() => moveSentence(idx, 1)}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 disabled:opacity-40 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {arrangeChecked[essay.id] && (
                <div
                  className={`rounded-xl p-3.5 text-xs font-bold ${
                    isOrderCorrect
                      ? 'bg-teal-50 text-teal-900 dark:bg-teal-950/40 dark:text-teal-200'
                      : 'bg-amber-50 text-amber-950 dark:bg-amber-950/40 dark:text-amber-200'
                  }`}
                >
                  {isOrderCorrect
                    ? 'Well done! Your Introduction → Detail → Example → Conclusion order flows smoothly.'
                    : 'Not quite yet — place the opening definition first, then body details, and end with the concluding advice ("Therefore / Finally").'}
                </div>
              )}
            </div>
          )}

          {/* 3C: Writing Workspace + Word Counter + Self-Assessment Checklist */}
          {practiceTab === 'write' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-[#0f294a] dark:text-white">
                    Essay Writing Workspace: {essay.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Draft saved automatically in your browser. Write using your 4 headings.
                  </p>
                </div>
                <span
                  className={`font-mono-num rounded-lg px-3 py-1 text-xs font-extrabold ${
                    wordCount >= 150 && wordCount <= 210
                      ? 'bg-teal-50 text-teal-800 dark:bg-teal-950/50 dark:text-teal-300'
                      : 'bg-sky-50 text-sky-800 dark:bg-slate-800 dark:text-sky-300'
                  }`}
                >
                  {wordCount} / 150–200 words
                </span>
              </div>

              <textarea
                value={draft}
                onChange={(e) => {
                  onSaveNote(essay.id, e.target.value);
                  if (e.target.value.trim().length > 25) {
                    onRecordPractice(`essay-item:${essay.id}`);
                  }
                }}
                rows={10}
                placeholder={`Write your essay on "${essay.title}" here using the 4 outline points...`}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0f294a] dark:text-sky-300">
                  Self-Assessment Checklist
                </h4>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {checklistItems.map((item) => {
                    const key = `${essay.id}-${item}`;
                    return (
                      <label
                        key={key}
                        className="flex cursor-pointer items-center gap-2.5 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
                      >
                        <input
                          type="checkbox"
                          checked={Boolean(selfChecks[key])}
                          onChange={() =>
                            setSelfChecks((prev) => ({ ...prev, [key]: !prev[key] }))
                          }
                          className="h-4 w-4 rounded accent-teal-600"
                        />
                        <span>{item}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      <TopicNavigatorFooter currentSection="essays" onNavigate={onNavigate} />
    </div>
  );
}
