import { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  EyeOff,
  Flag,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  AssessmentMode,
  PreparedAssessmentQuestion,
  StudentQuestionResponse,
} from '../../types/assessment';
import {
  countWords,
  evaluateQuestion,
  FORMAT_LABELS,
  isResponseProvided,
  isSubjectiveFormat,
} from '../../utils/assessmentUtils';

interface QuestionRendererProps {
  prepared: PreparedAssessmentQuestion;
  questionNumber: number;
  totalQuestions: number;
  mode: AssessmentMode;
  response: StudentQuestionResponse;
  onChangeResponse: (next: StudentQuestionResponse) => void;
  onCheckedInPractice?: (isCorrect: boolean | null) => void;
}

const DIFFICULTY_LABELS = {
  easy: 'Easy',
  standard: 'Standard',
  challenge: 'Challenge',
} as const;

export function QuestionRenderer({
  prepared,
  questionNumber,
  totalQuestions,
  mode,
  response,
  onChangeResponse,
  onCheckedInPractice,
}: QuestionRendererProps) {
  const q = prepared.source;
  const [showHint, setShowHint] = useState(false);
  const [activeLeftPairId, setActiveLeftPairId] = useState<string | null>(null);

  const isSubjective = isSubjectiveFormat(q.format);
  const answered = isResponseProvided(q, response);
  const showFeedback = mode === 'practice' && !!response.checkedInPractice;
  const evaluation = showFeedback ? evaluateQuestion(prepared, response) : null;

  const updateResponse = (patch: Partial<StudentQuestionResponse>) => {
    // If student edits an objective answer after checking in practice mode, reset check state so they can re-check cleanly
    const shouldResetCheck =
      mode === 'practice' &&
      !isSubjective &&
      response.checkedInPractice &&
      ('selectedOptionIndex' in patch ||
        'booleanAnswer' in patch ||
        'textAnswer' in patch ||
        'matchingMap' in patch);

    onChangeResponse({
      ...response,
      ...patch,
      ...(shouldResetCheck ? { checkedInPractice: false } : {}),
    });
  };

  const handleCheckPractice = () => {
    const next = {
      ...response,
      checkedInPractice: true,
      ...(isSubjective ? { revealedModel: true } : {}),
    };
    onChangeResponse(next);
    const res = evaluateQuestion(prepared, next);
    onCheckedInPractice?.(res.isCorrect);
  };

  const handleMcqSelect = (idx: number) => {
    if (mode === 'practice') {
      const next: StudentQuestionResponse = {
        ...response,
        selectedOptionIndex: idx,
        checkedInPractice: true,
      };
      onChangeResponse(next);
      const res = evaluateQuestion(prepared, next);
      onCheckedInPractice?.(res.isCorrect);
    } else {
      updateResponse({ selectedOptionIndex: idx });
    }
  };

  const handleTrueFalseSelect = (val: boolean) => {
    if (mode === 'practice') {
      const next: StudentQuestionResponse = {
        ...response,
        booleanAnswer: val,
        checkedInPractice: true,
      };
      onChangeResponse(next);
      const res = evaluateQuestion(prepared, next);
      onCheckedInPractice?.(res.isCorrect);
    } else {
      updateResponse({ booleanAnswer: val });
    }
  };

  const toggleRubricCriterion = (criterionId: string) => {
    const existing = new Set(response.checkedRubricIds ?? []);
    if (existing.has(criterionId)) {
      existing.delete(criterionId);
    } else {
      existing.add(criterionId);
    }
    updateResponse({ checkedRubricIds: Array.from(existing) });
  };

  const handleMatchingPairClick = (rightText: string) => {
    if (!activeLeftPairId) return;
    const currentMap = { ...(response.matchingMap ?? {}) };
    // Ensure one-to-one mapping: remove rightText from any other left key first
    for (const [leftKey, mappedVal] of Object.entries(currentMap)) {
      if (mappedVal === rightText) {
        delete currentMap[leftKey];
      }
    }
    currentMap[activeLeftPairId] = rightText;
    updateResponse({ matchingMap: currentMap });
    setActiveLeftPairId(null);
  };

  const clearSinglePair = (leftId: string) => {
    const currentMap = { ...(response.matchingMap ?? {}) };
    delete currentMap[leftId];
    updateResponse({ matchingMap: currentMap });
  };

  const currentWordCount = countWords(response.textAnswer ?? '');

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      {/* Clean unboxed metadata header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span className="font-mono-num font-bold text-[#0f294a] dark:text-sky-300">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-sky-700 dark:text-sky-400">{FORMAT_LABELS[q.format]}</span>
          <span aria-hidden="true">·</span>
          <span>{q.topicLabel}</span>
          <span aria-hidden="true">·</span>
          <span>Level: {DIFFICULTY_LABELS[q.difficulty]}</span>
          {isSubjective && 'maxMarks' in q && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num text-amber-700 dark:text-amber-300">
                {q.maxMarks} Marks (Self-Check Rubric)
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {q.hint && (
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100 whitespace-nowrap shrink-0 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200"
            >
              <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
              {showHint ? 'Hide Hint' : 'Hint'}
            </button>
          )}

          {mode === 'test' && (
            <button
              type="button"
              onClick={() => updateResponse({ flagged: !response.flagged })}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition ${
                response.flagged
                  ? 'border-orange-400 bg-orange-50 text-orange-800 dark:border-orange-600 dark:bg-orange-950/40 dark:text-orange-200'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              {response.flagged ? 'Flagged' : 'Flag for Review'}
            </button>
          )}
        </div>
      </div>

      {/* Optional Hint */}
      {showHint && q.hint && (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs font-medium text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-100">
          <span className="font-bold">Study Hint: </span>
          {q.hint}
        </div>
      )}

      {/* Question Prompt */}
      <h3 className="mt-4 text-base font-bold leading-relaxed text-[#0f294a] sm:text-lg dark:text-white">
        {q.prompt}
      </h3>

      {/* 1. MCQ FORMAT */}
      {q.format === 'mcq' && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {(prepared.shuffledOptions ?? q.options).map((opt, idx) => {
            const isChosen = response.selectedOptionIndex === idx;
            const correctIdx = prepared.shuffledCorrectIndex ?? q.correctIndex;
            const isAnswer = idx === correctIdx;

            let style =
              'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 hover:bg-sky-50/70 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-sky-500';

            if (showFeedback) {
              if (isAnswer) {
                style =
                  'border-teal-500 bg-teal-50 text-teal-950 font-semibold dark:border-teal-500 dark:bg-teal-950/50 dark:text-teal-100';
              } else if (isChosen && !isAnswer) {
                style =
                  'border-orange-500 bg-orange-50 text-orange-950 dark:border-orange-500 dark:bg-orange-950/50 dark:text-orange-100';
              } else {
                style =
                  'border-slate-200 bg-slate-50/50 text-slate-400 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-500';
              }
            } else if (isChosen) {
              style =
                'border-sky-600 bg-sky-50 text-[#0f294a] font-semibold ring-1 ring-sky-600 dark:border-sky-400 dark:bg-sky-950/50 dark:text-white dark:ring-sky-400';
            }

            return (
              <button
                key={`${q.id}-opt-${idx}`}
                type="button"
                onClick={() => handleMcqSelect(idx)}
                className={`flex min-h-[44px] items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${style}`}
              >
                <span className="font-mono-num flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-xs font-bold text-slate-700 shadow-2xs dark:bg-slate-900 dark:text-slate-200">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* 2. TRUE OR FALSE FORMAT */}
      {q.format === 'true-false' && (
        <div className="mt-4 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100">
            {q.statement}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:max-w-md">
            {[true, false].map((val) => {
              const isChosen = response.booleanAnswer === val;
              const isAnswer = q.isTrue === val;
              let btnStyle =
                'border-slate-200 bg-white text-slate-800 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200';

              if (showFeedback) {
                if (isAnswer) {
                  btnStyle =
                    'border-teal-500 bg-teal-50 text-teal-900 font-bold dark:border-teal-500 dark:bg-teal-950/50 dark:text-teal-100';
                } else if (isChosen && !isAnswer) {
                  btnStyle =
                    'border-orange-500 bg-orange-50 text-orange-900 dark:border-orange-500 dark:bg-orange-950/50 dark:text-orange-100';
                }
              } else if (isChosen) {
                btnStyle =
                  'border-sky-600 bg-sky-50 text-[#0f294a] font-bold ring-1 ring-sky-600 dark:border-sky-400 dark:bg-sky-950/50 dark:text-white';
              }

              return (
                <button
                  key={val ? 'true' : 'false'}
                  type="button"
                  onClick={() => handleTrueFalseSelect(val)}
                  className={`min-h-[44px] rounded-xl border px-4 py-2.5 text-sm font-bold transition ${btnStyle}`}
                >
                  {val ? 'True' : 'False'}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. FILL IN THE BLANKS FORMAT */}
      {q.format === 'fill-blank' && (
        <div className="mt-4 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-base leading-relaxed text-slate-800 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100">
            <span>{q.sentenceBefore}</span>
            <input
              type="text"
              value={response.textAnswer ?? ''}
              onChange={(e) => updateResponse({ textAnswer: e.target.value })}
              placeholder="type missing word"
              aria-label="Fill in the blank answer"
              className="mx-1.5 inline-block w-40 rounded-lg border border-sky-400 bg-white px-2.5 py-1 text-center text-sm font-bold text-[#0f294a] focus:outline-none focus:ring-2 focus:ring-sky-500 dark:border-sky-600 dark:bg-slate-900 dark:text-white"
            />
            <span>{q.sentenceAfter}</span>
          </div>

          {q.wordBank && q.wordBank.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Word Bank (tap to fill or type above):
              </p>
              <div className="flex flex-wrap gap-2">
                {q.wordBank.map((word) => (
                  <button
                    key={word}
                    type="button"
                    onClick={() => updateResponse({ textAnswer: word })}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                      (response.textAnswer ?? '').trim().toLowerCase() === word.toLowerCase()
                        ? 'border-sky-600 bg-sky-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. PREPOSITION EXERCISES FORMAT (Strictly #1-30) */}
      {q.format === 'preposition' && (
        <div className="mt-4 space-y-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Prescribed Item #{q.itemNumber} · Headword: <strong className="text-[#0f294a] dark:text-sky-300">{q.headword}</strong>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-base leading-relaxed text-slate-800 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100">
            <span>{q.sentenceBefore}</span>
            <input
              type="text"
              value={response.textAnswer ?? ''}
              onChange={(e) => updateResponse({ textAnswer: e.target.value })}
              placeholder="preposition"
              aria-label="Preposition answer"
              className="mx-1.5 inline-block w-32 rounded-lg border border-sky-400 bg-white px-2.5 py-1 text-center text-sm font-bold text-[#0f294a] focus:outline-none focus:ring-2 focus:ring-sky-500 dark:border-sky-600 dark:bg-slate-900 dark:text-white"
            />
            <span>{q.sentenceAfter}</span>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Quick Preposition Options (tap or type):
            </p>
            <div className="flex flex-wrap gap-2">
              {(prepared.shuffledOptions ?? q.choices).map((choice) => (
                <button
                  key={choice}
                  type="button"
                  onClick={() => updateResponse({ textAnswer: choice })}
                  className={`min-h-[40px] rounded-xl border px-4 py-1.5 text-sm font-bold transition ${
                    (response.textAnswer ?? '').trim().toLowerCase() === choice.toLowerCase()
                      ? 'border-sky-600 bg-sky-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {choice}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 5. MATCHING PAIRS FORMAT */}
      {q.format === 'matching' && (
        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
            <span>{q.instruction}</span>
            <button
              type="button"
              onClick={() => {
                setActiveLeftPairId(null);
                updateResponse({ matchingMap: {} });
              }}
              className="inline-flex items-center gap-1 font-bold text-sky-700 hover:underline dark:text-sky-400"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Pairs
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Left Column */}
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Column A (Select Item)
              </p>
              {q.pairs.map((pair, idx) => {
                const isSelectedLeft = activeLeftPairId === pair.id;
                const mappedRight = response.matchingMap?.[pair.id];
                const isPairCorrect = showFeedback && mappedRight === pair.right;
                const isPairWrong = showFeedback && mappedRight !== pair.right;

                return (
                  <div
                    key={pair.id}
                    className={`rounded-xl border p-3 transition ${
                      isPairCorrect
                        ? 'border-teal-500 bg-teal-50/70 dark:border-teal-500 dark:bg-teal-950/30'
                        : isPairWrong
                        ? 'border-orange-500 bg-orange-50/70 dark:border-orange-500 dark:bg-orange-950/30'
                        : isSelectedLeft
                        ? 'border-sky-600 bg-sky-50 ring-1 ring-sky-600 dark:border-sky-400 dark:bg-sky-950/40'
                        : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveLeftPairId(isSelectedLeft ? null : pair.id)}
                        className="flex flex-1 items-center gap-2 text-left text-sm font-bold text-[#0f294a] dark:text-white"
                      >
                        <span className="font-mono-num flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-xs font-bold text-slate-700 shadow-2xs dark:bg-slate-900 dark:text-slate-200">
                          {idx + 1}
                        </span>
                        <span>{pair.left}</span>
                      </button>

                      {mappedRight && (
                        <button
                          type="button"
                          onClick={() => clearSinglePair(pair.id)}
                          className="text-xs font-semibold text-slate-500 hover:text-orange-600 dark:text-slate-400"
                        >
                          Clear
                        </button>
                      )}
                    </div>

                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                      {mappedRight ? (
                        <span>
                          Matched: <strong className="text-sky-700 dark:text-sky-300">{mappedRight}</strong>
                        </span>
                      ) : isSelectedLeft ? (
                        <span className="font-semibold text-sky-700 dark:text-sky-300">
                          Now choose its match from Column B →
                        </span>
                      ) : (
                        <span className="text-slate-400">Tap item, then tap match in Column B</span>
                      )}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Right Column */}
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Column B (Tap Match)
              </p>
              {(prepared.shuffledMatchingRight ?? q.pairs.map((p) => ({ id: p.id, text: p.right }))).map(
                (item) => {
                  const usedByLeftId = Object.entries(response.matchingMap ?? {}).find(
                    ([, val]) => val === item.text
                  )?.[0];
                  const usedIndex = usedByLeftId
                    ? q.pairs.findIndex((p) => p.id === usedByLeftId) + 1
                    : null;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={!activeLeftPairId}
                      onClick={() => handleMatchingPairClick(item.text)}
                      className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border p-3 text-left text-sm transition ${
                        activeLeftPairId
                          ? 'cursor-pointer border-sky-300 bg-white hover:border-sky-500 hover:bg-sky-50 dark:border-sky-700 dark:bg-slate-800 dark:hover:bg-slate-700'
                          : usedIndex
                          ? 'border-teal-300 bg-teal-50/50 text-slate-800 dark:border-teal-800 dark:bg-teal-950/20 dark:text-slate-200'
                          : 'border-slate-200 bg-slate-50/70 text-slate-700 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300'
                      }`}
                    >
                      <span>{item.text}</span>
                      {usedIndex && (
                        <span className="font-mono-num shrink-0 text-xs font-bold text-teal-700 dark:text-teal-300">
                          #{usedIndex}
                        </span>
                      )}
                    </button>
                  );
                }
              )}
            </div>
          </div>
        </div>
      )}

      {/* 6. CORRECT THE SENTENCE FORMAT */}
      {q.format === 'correct-sentence' && (
        <div className="mt-4 space-y-3">
          <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-4 dark:border-orange-900/50 dark:bg-orange-950/20">
            <p className="text-xs font-bold uppercase tracking-wider text-orange-800 dark:text-orange-300">
              Sentence with Error
            </p>
            <p className="mt-1 text-base font-semibold text-slate-900 dark:text-white">
              {q.incorrectSentence}
            </p>
          </div>
          <div>
            <label
              htmlFor={`cs-${q.id}`}
              className="block text-xs font-bold text-slate-600 dark:text-slate-300"
            >
              Write the complete corrected sentence:
            </label>
            <input
              id={`cs-${q.id}`}
              type="text"
              value={response.textAnswer ?? ''}
              onChange={(e) => updateResponse({ textAnswer: e.target.value })}
              placeholder="Type the corrected sentence here..."
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>
      )}

      {/* 7. NARRATION TRANSFORMATION FORMAT (STRICTLY ASSERTIVE ONLY) */}
      {q.format === 'narration' && (
        <div className="mt-4 space-y-3">
          <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/70">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300">
              {q.sentenceType}
            </p>
            <p className="mt-1.5 text-base font-bold text-[#0f294a] dark:text-white">
              {q.directSpeech}
            </p>
            {q.wordHint && (
              <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                Transformation cue: {q.wordHint}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor={`nar-${q.id}`}
              className="block text-xs font-bold text-slate-600 dark:text-slate-300"
            >
              Type the Indirect Assertive sentence:
            </label>
            <input
              id={`nar-${q.id}`}
              type="text"
              value={response.textAnswer ?? ''}
              onChange={(e) => updateResponse({ textAnswer: e.target.value })}
              placeholder="e.g., Sana said that she..."
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>
      )}

      {/* 8. SHORT-ANSWER FORMAT (Rubric Self-Check) */}
      {q.format === 'short-answer' && (
        <div className="mt-4 space-y-3">
          <textarea
            rows={4}
            value={response.textAnswer ?? ''}
            onChange={(e) => updateResponse({ textAnswer: e.target.value })}
            placeholder="Write 2–4 clear sentences answering the question..."
            aria-label="Short answer response"
            className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono-num">Words written: {currentWordCount}</span>
            <span>Self-checked against Teacher Rubric (No automatic AI grading)</span>
          </div>
        </div>
      )}

      {/* 9. TRANSLATION WRITING FORMAT (Paragraphs 1–10, Self-Check) */}
      {q.format === 'translation' && (
        <div className="mt-4 space-y-4">
          <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-4 space-y-2.5 dark:border-teal-900/50 dark:bg-teal-950/20">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span>
                Paragraph #{q.paragraphNumber} · {q.boardReference} · Tense: {q.tenseFocus}
              </span>
              <span className="text-amber-700 dark:text-amber-300">{q.verificationStatus}</span>
            </div>
            <p
              dir="rtl"
              className="font-urdu text-right text-base font-semibold text-[#0f294a] dark:text-sky-200"
            >
              {q.urduContextNote}
            </p>
            <p
              dir="rtl"
              className="font-urdu rounded-lg bg-white/80 p-3 text-right text-sm text-slate-700 dark:bg-slate-900/70 dark:text-slate-300"
            >
              {q.teacherUrduPassage}
            </p>
            <div className="text-xs text-slate-700 dark:text-slate-300">
              <span className="font-bold">Textbook Vocabulary Clues: </span>
              {q.vocabularyClues.join(' · ')}
            </div>
          </div>

          <textarea
            rows={5}
            value={response.textAnswer ?? ''}
            onChange={(e) => updateResponse({ textAnswer: e.target.value })}
            placeholder="Translate the Urdu paragraph carefully into clear English..."
            aria-label="English translation workspace"
            className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono-num">Words written: {currentWordCount}</span>
            <span>Self-checked against 8-Mark Translation Rubric</span>
          </div>
        </div>
      )}

      {/* 10. ESSAY WRITING PRACTICE FORMAT (Strictly 5 Prescribed Topics) */}
      {q.format === 'essay' && (
        <div className="mt-4 space-y-4">
          <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-4 space-y-2.5 dark:border-slate-700 dark:bg-slate-800/70">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-[#0f294a] dark:text-white">
                {q.essayTitle}
              </span>
              <span dir="rtl" className="font-urdu text-sm font-semibold text-sky-700 dark:text-sky-300">
                {q.urduTitle}
              </span>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
                Heading Outline to Remember:
              </p>
              <ol className="mt-1 list-inside list-decimal space-y-0.5 text-xs text-slate-700 dark:text-slate-300">
                {q.outlinePoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ol>
            </div>
            {q.keyQuotations.length > 0 && (
              <p className="text-xs font-medium italic text-slate-600 dark:text-slate-300">
                Suggested Quote: {q.keyQuotations.join(' · ')}
              </p>
            )}
          </div>

          <textarea
            rows={8}
            value={response.textAnswer ?? ''}
            onChange={(e) => updateResponse({ textAnswer: e.target.value })}
            placeholder={`Write your 3-paragraph essay on "${q.essayTitle}" (Target: ${q.targetWords})...`}
            aria-label="Essay writing workspace"
            className="w-full rounded-xl border border-slate-300 bg-white p-4 text-sm leading-relaxed text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span
              className={`font-mono-num font-bold ${
                currentWordCount >= 150 && currentWordCount <= 220
                  ? 'text-teal-700 dark:text-teal-400'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Word Count: {currentWordCount} / Target {q.targetWords}
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              Self-checked against 15-Mark BISE Essay Rubric
            </span>
          </div>
        </div>
      )}

      {/* PRACTICE MODE ACTION BUTTONS */}
      {mode === 'practice' && q.format !== 'mcq' && q.format !== 'true-false' && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {!isSubjective ? (
            <button
              type="button"
              disabled={!answered}
              onClick={handleCheckPractice}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0f294a] px-4 py-2 text-sm font-bold text-white transition hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-sky-600 dark:hover:bg-sky-500"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Check Answer
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                const nextRevealed = !response.revealedModel;
                updateResponse({
                  revealedModel: nextRevealed,
                  checkedInPractice: true,
                });
                onCheckedInPractice?.(null);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-teal-700"
            >
              {response.revealedModel ? (
                <>
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                  Hide Rubric &amp; Model
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  Reveal Teacher Rubric &amp; Model Answer
                </>
              )}
            </button>
          )}
        </div>
      )}

      {/* IMMEDIATE FEEDBACK PANEL (Practice Mode - Objective) */}
      {showFeedback && evaluation && !evaluation.isSubjective && (
        <div
          className={`mt-4 rounded-xl border p-4 text-sm ${
            evaluation.isCorrect
              ? 'border-teal-200 bg-teal-50 text-teal-950 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-100'
              : 'border-orange-200 bg-orange-50 text-orange-950 dark:border-orange-800 dark:bg-orange-950/40 dark:text-orange-100'
          }`}
        >
          <div className="flex items-center gap-2 font-bold">
            {evaluation.isCorrect ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
                <span>Correct Answer</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-orange-700 dark:text-orange-300" aria-hidden="true" />
                <span>Needs Review</span>
              </>
            )}
          </div>

          {!evaluation.isCorrect && (
            <p className="mt-2 text-xs font-semibold">
              Approved Answer: <span className="underline">{evaluation.correctAnswerDisplay}</span>
            </p>
          )}

          <div className="mt-2 flex items-start gap-2 text-xs leading-relaxed">
            <HelpCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>{q.explanation}</p>
          </div>
        </div>
      )}

      {/* SUBJECTIVE SELF-CHECK RUBRIC & MODEL ANSWER (Practice Mode) */}
      {mode === 'practice' && isSubjective && response.revealedModel && 'rubric' in q && (
        <div className="mt-5 space-y-4 rounded-xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0f294a] dark:text-amber-200">
              <ClipboardCheck className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              Teacher Marking Rubric &amp; Model Answer (Self-Check)
            </h4>
            <span className="font-mono-num text-xs font-bold text-amber-800 dark:text-amber-300">
              Self-Checked:{' '}
              {q.rubric
                .filter((r) => (response.checkedRubricIds ?? []).includes(r.id))
                .reduce((s, r) => s + r.marks, 0)}{' '}
              / {q.maxMarks} Marks
            </span>
          </div>

          <p className="flex items-start gap-2 text-xs text-amber-950 dark:text-amber-100">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Subjective writing is never auto-graded by AI. Compare your draft against the model below and tick each rubric box you genuinely satisfied.
            </span>
          </p>

          <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Model Answer / Teacher Key
            </p>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {q.modelAnswer}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
              Tick Criteria Satisfied:
            </p>
            {q.rubric.map((criterion) => {
              const checked = (response.checkedRubricIds ?? []).includes(criterion.id);
              return (
                <label
                  key={criterion.id}
                  className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-2.5 text-xs hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleRubricCriterion(criterion.id)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                  />
                  <div className="flex-1">
                    <span className="font-bold text-slate-800 dark:text-slate-100">
                      {criterion.label}
                    </span>
                    <span className="font-mono-num ml-2 font-bold text-teal-700 dark:text-teal-400">
                      (+{criterion.marks})
                    </span>
                    <p className="text-slate-500 dark:text-slate-400">{criterion.guide}</p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {q.sourceRef && (
        <p className="mt-4 text-xs text-slate-400 dark:text-slate-500">
          Reference: {q.sourceRef}
        </p>
      )}
    </div>
  );
}
