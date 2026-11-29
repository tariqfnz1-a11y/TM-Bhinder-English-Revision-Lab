import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Languages,
  Lightbulb,
} from 'lucide-react';
import {
  MODULE_C_TRANSLATION_EXTRAS,
  T1_TRANSLATION_PARAGRAPHS,
} from '../../data/englishT1Content';
import { FlashcardItem, LearningMode, SectionId } from '../../types/revision';
import {
  FlashcardDeck,
  HighlightText,
  LearningModeTabs,
  TopicNavigatorFooter,
} from '../ClassroomShell';

interface TranslationModuleProps {
  isCompleted: boolean;
  visitedModes: LearningMode[];
  completedItems: number;
  totalItems: number;
  essayNotes: Record<string, string>;
  onModeVisit: (mode: LearningMode) => void;
  onSaveDraft: (key: string, value: string) => void;
  onRecordPractice: (itemId: string) => void;
  onToggleComplete: () => void;
  onNavigate: (section: SectionId) => void;
}

type TransId = keyof typeof MODULE_C_TRANSLATION_EXTRAS;

export function TranslationModule({
  isCompleted,
  visitedModes,
  completedItems,
  totalItems,
  essayNotes,
  onModeVisit,
  onSaveDraft,
  onRecordPractice,
  onToggleComplete,
  onNavigate,
}: TranslationModuleProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mode, setMode] = useState<LearningMode>('learn');
  const [showTeacherKey, setShowTeacherKey] = useState(false);
  const [selfChecks, setSelfChecks] = useState<Record<string, boolean>>({});

  const paragraph = T1_TRANSLATION_PARAGRAPHS[selectedIndex];
  const extras = MODULE_C_TRANSLATION_EXTRAS[paragraph.id as TransId];
  const draftKey = `trans-draft-${paragraph.id}`;
  const studentDraft = essayNotes[draftKey] ?? '';
  const progressPct = Math.round((completedItems / Math.max(1, totalItems)) * 100);

  const handleModeChange = (nextMode: LearningMode) => {
    setMode(nextMode);
    onModeVisit(nextMode);
  };

  const handleSelect = (idx: number) => {
    setSelectedIndex(idx);
    setShowTeacherKey(false);
    onRecordPractice(`trans-item:${T1_TRANSLATION_PARAGRAPHS[idx].id}`);
  };

  const vocabFlashcards: FlashcardItem[] = paragraph.vocabularyClues.map((clue) => ({
    id: `${paragraph.id}-vc-${clue.index}`,
    frontTitle: `Paragraph ${paragraph.paragraphNumber} · Clue #${clue.index}`,
    frontSubtitle: paragraph.title,
    backMeaning: clue.english,
    backTrick: `Tense Focus: ${paragraph.tenseFocus}. ${paragraph.grammarTip}`,
  }));

  const checklistQuestions = [
    'Checked main tense (Present Indefinite vs Past Simple / used to)',
    'Used the printed textbook vocabulary clues accurately',
    'Applied correct prepositions and idioms (e.g. look after, beware of)',
    'Compared draft manually with teacher-approved key (no automatic grading assumed)',
  ];

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white">
              <Languages className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                MODULE C · TRANSLATION · Paragraphs 1–10 · {paragraph.boardReference}
              </p>
              <h2 className="text-xl font-extrabold text-[#0f294a] dark:text-white">
                {paragraph.title}
              </h2>
              <p
                dir="rtl"
                className="font-urdu mt-0.5 text-right text-sm font-semibold text-sky-700 dark:text-sky-300"
              >
                {extras.urduContextNote}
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

        {/* Paragraph 1–10 Selector & Progress */}
        <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {T1_TRANSLATION_PARAGRAPHS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`font-mono-num rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  selectedIndex === idx
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-teal-50 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                P-{item.paragraphNumber}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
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

      <LearningModeTabs
        activeMode={mode}
        onChangeMode={handleModeChange}
        visitedModes={visitedModes}
      />

      {/* MODE 1: LEARN */}
      {mode === 'learn' && (
        <section className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                Tense Focus: {paragraph.tenseFocus}
              </span>
              <span className="text-xs font-bold text-orange-700 dark:text-orange-400">
                Key Status: {paragraph.verificationStatus}
              </span>
            </div>

            {/* Urdu RTL Paragraph Display */}
            <div className="rounded-xl border border-dashed border-sky-300 bg-sky-50/50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0f294a] dark:text-sky-300">
                Urdu Paragraph Display (Right-to-Left Teacher Source Field)
              </p>
              <p
                dir="rtl"
                className="font-urdu mt-2 text-right text-base leading-loose text-[#0f294a] dark:text-slate-100"
              >
                {paragraph.teacherUrduPassage}
              </p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                <strong>Verified Scene Context: </strong>
                <HighlightText
                  text={paragraph.summaryCue}
                  keywords={paragraph.vocabularyClues.slice(0, 4).map((c) => c.english)}
                />
              </p>
            </div>

            {/* Vocabulary Assistance */}
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Vocabulary Assistance ({paragraph.vocabularyClues.length} Book Clues)
              </h3>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {paragraph.vocabularyClues.map((clue) => (
                  <div
                    key={`${paragraph.id}-${clue.index}`}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-xs dark:border-slate-800 dark:bg-slate-800/60"
                  >
                    <span className="font-mono-num font-bold text-teal-700 dark:text-teal-400">
                      {clue.index}.
                    </span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {clue.english}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Important Verb Forms */}
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Important Verb Forms for Paragraph {paragraph.paragraphNumber}
              </h3>
              <div className="mt-2.5 grid gap-3 md:grid-cols-3">
                {extras.importantVerbForms.map((vf) => (
                  <div
                    key={vf.base}
                    className="rounded-xl border border-slate-200 bg-sky-50/50 p-3 text-xs dark:border-slate-800 dark:bg-slate-800/60"
                  >
                    <p className="font-mono-num font-extrabold text-[#0f294a] dark:text-sky-300">
                      {vf.base} → {vf.past} → {vf.participle}
                    </p>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">{vf.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Sentence-by-Sentence Hints */}
            <div className="rounded-xl bg-teal-50/60 p-4 dark:bg-teal-950/25">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                Sentence-by-Sentence Translation Hints
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                {extras.sentenceHints.map((hint) => (
                  <li key={hint}>• {hint}</li>
                ))}
              </ul>
            </div>

            {/* Common Translation Mistakes */}
            <div className="rounded-xl border border-orange-200 bg-orange-50/60 p-4 dark:border-orange-900/50 dark:bg-orange-950/20">
              <h3 className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-orange-800 dark:text-orange-300">
                <AlertTriangle className="h-3.5 w-3.5" />
                Common Translation Mistakes to Avoid
              </h3>
              <ul className="mt-2 space-y-1 text-xs text-orange-950 dark:text-orange-200">
                {extras.commonMistakes.map((err) => (
                  <li key={err}>• {err}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* MODE 2: REMEMBER */}
      {mode === 'remember' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-5 dark:border-amber-900/60 dark:bg-amber-950/30">
            <h3 className="inline-flex items-center gap-1.5 text-sm font-extrabold text-amber-900 dark:text-amber-300">
              <Lightbulb className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              Translation Grammar Trick for Paragraph {paragraph.paragraphNumber}
            </h3>
            <p className="mt-2 text-sm text-amber-950 dark:text-amber-100">
              {paragraph.grammarTip}
            </p>
            <p
              dir="rtl"
              className="font-urdu mt-2.5 text-right text-base font-semibold text-[#0f294a] dark:text-amber-200"
            >
              ترجمہ کرتے وقت سب سے پہلے زمانہ (فعل حال، ماضی یا مستقبل) پہچانیں اور پھر فاعل و فعل کو ترتیب دیں۔
            </p>
          </div>

          <FlashcardDeck
            title={`Paragraph ${paragraph.paragraphNumber} Vocabulary Clues`}
            cards={vocabFlashcards}
            onCardReviewed={() => onRecordPractice(`trans-item:${paragraph.id}`)}
          />
        </div>
      )}

      {/* MODE 3: PRACTISE */}
      {mode === 'practise' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-extrabold text-[#0f294a] dark:text-white">
                English Translation Writing Area (Paragraph {paragraph.paragraphNumber})
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Translate using your textbook Urdu paragraph ({paragraph.sourceRef}). Self-check
                against your teacher’s approved version—no automatic translation grading is claimed.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() =>
                  handleSelect(
                    selectedIndex === 0
                      ? T1_TRANSLATION_PARAGRAPHS.length - 1
                      : selectedIndex - 1
                  )
                }
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-sky-50 dark:border-slate-700 dark:text-slate-200"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Prev P
              </button>
              <button
                type="button"
                onClick={() =>
                  handleSelect((selectedIndex + 1) % T1_TRANSLATION_PARAGRAPHS.length)
                }
                className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-700"
              >
                Next P <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Urdu Context + Vocabulary Pills */}
          <div className="rounded-xl bg-sky-50/60 p-4 space-y-2.5 dark:bg-slate-800/60">
            <p
              dir="rtl"
              className="font-urdu text-right text-sm font-semibold text-[#0f294a] dark:text-sky-200"
            >
              {paragraph.teacherUrduPassage}
            </p>
            <div className="flex flex-wrap gap-2">
              {paragraph.vocabularyClues.map((c) => (
                <span
                  key={c.index}
                  className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-[#0f294a] shadow-2xs dark:bg-slate-900 dark:text-sky-300"
                >
                  {c.index}. {c.english}
                </span>
              ))}
            </div>
          </div>

          <textarea
            value={studentDraft}
            onChange={(e) => {
              onSaveDraft(draftKey, e.target.value);
              if (e.target.value.trim().length > 15) {
                onRecordPractice(`trans-item:${paragraph.id}`);
              }
            }}
            rows={7}
            placeholder={`Write your English translation for Paragraph ${paragraph.paragraphNumber} (${paragraph.boardReference}) here...`}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />

          {/* Reveal Teacher-Approved Model Translation Slot */}
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-4 text-xs dark:border-slate-700 dark:bg-slate-800/40">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[#0f294a] dark:text-sky-300">
                Teacher-Approved Translation Key ({paragraph.verificationStatus})
              </span>
              <button
                type="button"
                onClick={() => setShowTeacherKey((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 font-bold text-sky-700 shadow-2xs hover:bg-sky-50 dark:bg-slate-900 dark:text-sky-300"
              >
                {showTeacherKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {showTeacherKey ? 'Hide Model Translation' : 'Reveal Model Translation'}
              </button>
            </div>
            {showTeacherKey && (
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {paragraph.teacherApprovedTranslation}
              </p>
            )}
          </div>

          {/* Self-Assessment Checklist */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0f294a] dark:text-sky-300">
              Self-Assessment Checklist
            </h4>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {checklistQuestions.map((item) => {
                const key = `${paragraph.id}-${item}`;
                return (
                  <label
                    key={key}
                    className="flex cursor-pointer items-center gap-2.5 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(selfChecks[key])}
                      onChange={() => setSelfChecks((prev) => ({ ...prev, [key]: !prev[key] }))}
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

      <TopicNavigatorFooter currentSection="translation" onNavigate={onNavigate} />
    </div>
  );
}
