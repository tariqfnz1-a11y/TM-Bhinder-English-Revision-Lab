import { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, FileText, Lightbulb } from 'lucide-react';
import { MODULE_A_SUMMARY_EXTRAS, T1_SUMMARY } from '../../data/englishT1Content';
import { FlashcardItem, LearningMode, QuizQuestion, SectionId } from '../../types/revision';
import {
  FlashcardDeck,
  HighlightText,
  LearningModeTabs,
  TopicNavigatorFooter,
} from '../ClassroomShell';
import { QuizCard } from '../QuizCard';

interface SummaryModuleProps {
  isCompleted: boolean;
  visitedModes: LearningMode[];
  completedItems: number;
  totalItems: number;
  onModeVisit: (mode: LearningMode) => void;
  onRecordAnswer: (itemId: string, isCorrect: boolean) => void;
  onToggleComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

export function SummaryModule({
  isCompleted,
  visitedModes,
  completedItems,
  totalItems,
  onModeVisit,
  onRecordAnswer,
  onToggleComplete,
  onNavigate,
}: SummaryModuleProps) {
  const [mode, setMode] = useState<LearningMode>('learn');
  const [showSummary, setShowSummary] = useState(true);
  const [activeStanza, setActiveStanza] = useState<number>(1);
  const [practiceMode, setPracticeMode] = useState<'questions' | 'writing'>('questions');
  const [summaryDraft, setSummaryDraft] = useState('');
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const selectedStanza =
    T1_SUMMARY.stanzas.find((s) => s.stanzaNumber === activeStanza) ?? T1_SUMMARY.stanzas[0];
  const progressPct = Math.round((completedItems / Math.max(1, totalItems)) * 100);
  const draftWords = summaryDraft.trim() ? summaryDraft.trim().split(/\s+/).length : 0;

  const handleModeChange = (nextMode: LearningMode) => {
    setMode(nextMode);
    onModeVisit(nextMode);
  };

  const summaryFlashcards: FlashcardItem[] = T1_SUMMARY.stanzas.map((stanza) => ({
    id: `sum-fc-${stanza.stanzaNumber}`,
    frontTitle: `Stanza ${stanza.stanzaNumber}: ${stanza.focusHeading}`,
    frontSubtitle: 'Tap to recall central idea & poetic device',
    backMeaning: stanza.paraphrase,
    backTrick: `Poetic device: ${stanza.poeticDevice}`,
  }));

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0f294a] text-white dark:bg-sky-600">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                MODULE A · {T1_SUMMARY.unitLabel} · {T1_SUMMARY.sourceRef}
              </p>
              <h2 className="text-2xl font-extrabold text-[#0f294a] dark:text-white">
                Summary – {T1_SUMMARY.poemTitle}
              </h2>
              {T1_SUMMARY.urduTitle && (
                <p
                  dir="rtl"
                  className="font-urdu mt-0.5 text-right text-sm font-semibold text-teal-700 dark:text-teal-300"
                >
                  {T1_SUMMARY.urduTitle}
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

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('units')}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-[#0f294a] hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300"
            >
              ← Back to Units 1 &amp; 2
            </button>
            <button
              type="button"
              onClick={() => onNavigate('quick-revision')}
              className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-extrabold text-amber-900 hover:bg-amber-100 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200"
            >
              1-Page Quick Sheet
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-[#0f294a] transition-all duration-300 dark:bg-sky-400"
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
          {/* Main Idea & Central Message */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/75 p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                Main Idea
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0f294a] dark:text-slate-200">
                {MODULE_A_SUMMARY_EXTRAS.mainIdea}
              </p>
            </div>
            <div className="rounded-2xl border border-teal-200 bg-teal-50/75 p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                Central Message
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-teal-950 dark:text-slate-200">
                {MODULE_A_SUMMARY_EXTRAS.centralMessage}
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-extrabold text-[#0f294a] dark:text-white">
                  Stanza-by-Stanza Guide
                </h3>
                <div className="flex gap-1.5">
                  {T1_SUMMARY.stanzas.map((stanza) => (
                    <button
                      key={stanza.stanzaNumber}
                      type="button"
                      onClick={() => setActiveStanza(stanza.stanzaNumber)}
                      className={`font-mono-num h-8 w-8 rounded-lg text-xs font-bold transition ${
                        activeStanza === stanza.stanzaNumber
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-sky-100 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {stanza.stanzaNumber}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-sky-50/70 p-4 dark:bg-slate-800/70">
                <p className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                  Stanza {selectedStanza.stanzaNumber} · {selectedStanza.focusHeading}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#0f294a] dark:text-slate-100">
                  <HighlightText
                    text={selectedStanza.paraphrase}
                    keywords={T1_SUMMARY.highlightWords ?? []}
                  />
                </p>
              </div>

              <p className="text-sm font-bold text-teal-700 dark:text-teal-400">
                Poetic Device:{' '}
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {selectedStanza.poeticDevice}
                </span>
              </p>

              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-3.5 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-300">
                <p className="font-bold text-[#0f294a] dark:text-sky-300">
                  Teacher Poem Text Slot (`teacherPoemLines`)
                </p>
                <p className="mt-1">{selectedStanza.teacherPoemLines.join(' ')}</p>
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-extrabold text-[#0f294a] dark:text-white">
                  Easy-to-Understand 5-Mark Summary
                </h3>
                <button
                  type="button"
                  onClick={() => setShowSummary((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:underline dark:text-sky-400"
                >
                  {showSummary ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {showSummary ? 'Hide to Test Recall' : 'Show Summary Model'}
                </button>
              </div>

              {showSummary ? (
                <div className="space-y-3 font-serif-text text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                  {T1_SUMMARY.modelSummary.map((para) => (
                    <p key={para}>
                      <HighlightText text={para} keywords={T1_SUMMARY.highlightWords ?? []} />
                    </p>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-400">
                  <p className="font-bold text-[#0f294a] dark:text-slate-200">Key Points to Include:</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {T1_SUMMARY.keyThemes.map((theme) => (
                      <li key={theme}>{theme}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Important Vocabulary */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-extrabold text-[#0f294a] dark:text-white">
              Important Poem &amp; Summary Vocabulary
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {MODULE_A_SUMMARY_EXTRAS.summaryVocabulary.map((v) => (
                <div
                  key={v.word}
                  className="rounded-xl border border-slate-200 bg-sky-50/40 p-3.5 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <p className="font-extrabold text-[#0f294a] dark:text-white">{v.word}</p>
                  <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">{v.meaning}</p>
                  <p className="mt-1.5 text-xs italic text-slate-500 dark:text-slate-400">
                    "{v.example}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: REMEMBER */}
      {mode === 'remember' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-5 dark:border-amber-900/60 dark:bg-amber-950/30">
            <h3 className="inline-flex items-center gap-2 text-base font-extrabold text-amber-900 dark:text-amber-300">
              <Lightbulb className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              Examiner Memory Trick &amp; Urdu Guidance
            </h3>
            <p className="mt-2 text-sm text-amber-950 dark:text-amber-100">
              {T1_SUMMARY.examinerTip}
            </p>
            {T1_SUMMARY.urduSummaryTip && (
              <p
                dir="rtl"
                className="font-urdu mt-2.5 text-right text-base font-semibold text-[#0f294a] dark:text-amber-200"
              >
                {T1_SUMMARY.urduSummaryTip}
              </p>
            )}
          </div>

          {/* Visual 5-Node Summary Memory Map */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0f294a] dark:text-sky-300">
              5-Step Visual Memory Map (Follow the Arrows)
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-5">
              {T1_SUMMARY.stanzas.map((s) => (
                <div
                  key={s.stanzaNumber}
                  className="rounded-xl border border-sky-200 bg-sky-50/70 p-3.5 dark:border-slate-700 dark:bg-slate-800/70"
                >
                  <span className="font-mono-num text-xs font-extrabold text-sky-700 dark:text-sky-400">
                    Step {s.stanzaNumber} →
                  </span>
                  <p className="mt-1 text-xs font-extrabold text-[#0f294a] dark:text-white">
                    {s.focusHeading}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                    {s.poeticDevice}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <FlashcardDeck
            title="Stanza Idea Flashcards"
            cards={summaryFlashcards}
            onCardReviewed={(id) => onRecordAnswer(`summary-item:${id}`, true)}
          />
        </div>
      )}

      {/* MODE 3: PRACTISE */}
      {mode === 'practise' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-teal-200 bg-teal-50/70 p-3.5 dark:border-teal-900/50 dark:bg-teal-950/20">
            <p className="text-xs font-extrabold uppercase tracking-wider text-teal-900 dark:text-teal-200">
              Summary Practice: 5 Questions + Writing Workspace
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPracticeMode('questions')}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition ${
                  practiceMode === 'questions'
                    ? 'bg-teal-600 text-white'
                    : 'bg-white text-slate-700 hover:bg-sky-50 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                5 Practice Questions
              </button>
              <button
                type="button"
                onClick={() => setPracticeMode('writing')}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition ${
                  practiceMode === 'writing'
                    ? 'bg-teal-600 text-white'
                    : 'bg-white text-slate-700 hover:bg-sky-50 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                Summary Writing Practice
              </button>
            </div>
          </div>

          {practiceMode === 'questions' ? (
            <div className="space-y-4">
              {MODULE_A_SUMMARY_EXTRAS.fivePracticeQuestions.map((q, idx) => (
                <QuizCard
                  key={q.id}
                  question={q as QuizQuestion}
                  indexNumber={idx + 1}
                  onAnswered={(qId, ok) => onRecordAnswer(`summary-item:${qId}`, ok)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-[#0f294a] dark:text-white">
                    Write Your Own Summary of "My Beloved Pakistan"
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Aim for 90–130 words across 3 clean paragraphs in Present Simple tense.
                  </p>
                </div>
                <span className="font-mono-num rounded-lg bg-sky-50 px-3 py-1 text-xs font-extrabold text-sky-800 dark:bg-slate-800 dark:text-sky-300">
                  {draftWords} words
                </span>
              </div>

              <textarea
                value={summaryDraft}
                onChange={(e) => {
                  setSummaryDraft(e.target.value);
                  if (e.target.value.trim().length > 35) {
                    onRecordAnswer('summary-item:writing-draft', true);
                  }
                }}
                rows={8}
                placeholder='Begin cleanly: The patriotic poem "My Beloved Pakistan" praises...'
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />

              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  'Used Present Simple tense ("praises", "calls", "unites")',
                  'Mentioned snowy North peaks and glowing South deserts',
                  'Included the green-and-white flag as a beacon',
                  'Ended with the youth call to work, learn, and serve in peace',
                ].map((item) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-center gap-2.5 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checkedSteps[item])}
                      onChange={() =>
                        setCheckedSteps((prev) => ({ ...prev, [item]: !prev[item] }))
                      }
                      className="h-4 w-4 rounded accent-teal-600"
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <TopicNavigatorFooter currentSection="summary" onNavigate={onNavigate} />
    </div>
  );
}
