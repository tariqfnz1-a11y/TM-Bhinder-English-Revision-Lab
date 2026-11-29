import { useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  RotateCcw,
  Sparkles,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import {
  AssessmentTopic,
  EvaluatedQuestionResult,
  StudentQuestionResponse,
} from '../../types/assessment';
import {
  computeTopicStrengths,
  FORMAT_LABELS,
  formatTimerSeconds,
} from '../../utils/assessmentUtils';

interface AssessmentResultsProps {
  results: EvaluatedQuestionResult[];
  elapsedSeconds: number | null;
  onRetryIncorrect: () => void;
  onNewRandomSet: () => void;
  onBackToSetup: () => void;
  onPracticeWeakTopic: (topic: AssessmentTopic) => void;
  onUpdateResponse: (questionId: string, next: StudentQuestionResponse) => void;
}

type ReviewFilter = 'all' | 'incorrect' | 'correct' | 'subjective';

export function AssessmentResults({
  results,
  elapsedSeconds,
  onRetryIncorrect,
  onNewRandomSet,
  onBackToSetup,
  onPracticeWeakTopic,
  onUpdateResponse,
}: AssessmentResultsProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const objectiveResults = results.filter((r) => !r.isSubjective);
  const subjectiveResults = results.filter((r) => r.isSubjective);

  const objectiveCorrectCount = objectiveResults.filter((r) => r.isCorrect).length;
  const objectiveIncorrectCount = objectiveResults.length - objectiveCorrectCount;
  const objectivePercent =
    objectiveResults.length > 0
      ? Math.round((objectiveCorrectCount / objectiveResults.length) * 100)
      : null;

  const subjectiveMaxMarks = subjectiveResults.reduce((s, r) => s + r.maxMarks, 0);
  const subjectiveSelfMarks = subjectiveResults.reduce((s, r) => s + r.earnedMarks, 0);

  const topicBreakdown = computeTopicStrengths(results);

  const filteredResults = results.filter((r) => {
    if (filter === 'incorrect') return !r.isSubjective && !r.isCorrect;
    if (filter === 'correct') return !r.isSubjective && !!r.isCorrect;
    if (filter === 'subjective') return r.isSubjective;
    return true;
  });

  const toggleResultRubric = (r: EvaluatedQuestionResult, criterionId: string) => {
    const existing = new Set(r.response.checkedRubricIds ?? []);
    if (existing.has(criterionId)) {
      existing.delete(criterionId);
    } else {
      existing.add(criterionId);
    }
    onUpdateResponse(r.prepared.source.id, {
      ...r.response,
      checkedRubricIds: Array.from(existing),
    });
  };

  return (
    <div className="space-y-6">
      {/* Score Overview Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              Assessment Summary · BISE Term 1 Evaluation
            </p>
            <h3 className="mt-1 text-2xl font-extrabold text-[#0f294a] dark:text-white">
              {objectivePercent !== null
                ? objectivePercent >= 80
                  ? 'Excellent Term 1 Performance'
                  : objectivePercent >= 50
                  ? 'Good Effort — Review Weak Topics'
                  : 'Keep Revising — Retry Your Missed Questions'
                : 'Subjective Writing Self-Assessment'}
            </h3>
            {elapsedSeconds !== null && (
              <p className="font-mono-num mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                Time Elapsed: {formatTimerSeconds(elapsedSeconds)}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2.5">
            {objectiveIncorrectCount > 0 && (
              <button
                type="button"
                onClick={onRetryIncorrect}
                className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-700 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Retry Incorrect Answers ({objectiveIncorrectCount})
              </button>
            )}
            <button
              type="button"
              onClick={onNewRandomSet}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0f294a] px-4 py-2.5 text-sm font-bold text-white hover:bg-sky-800 whitespace-nowrap shrink-0 dark:bg-sky-600 dark:hover:bg-sky-500"
            >
              New Random Set
            </button>
            <button
              type="button"
              onClick={onBackToSetup}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Change Settings
            </button>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/60">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Objective Auto-Score
            </p>
            <p className="font-mono-num mt-1 text-2xl font-extrabold text-[#0f294a] dark:text-white">
              {objectiveResults.length > 0
                ? `${objectiveCorrectCount} / ${objectiveResults.length} (${objectivePercent}%)`
                : 'None Selected'}
            </p>
          </div>

          <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 dark:border-teal-900/50 dark:bg-teal-950/20">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
              Correct Responses
            </p>
            <p className="font-mono-num mt-1 text-2xl font-extrabold text-teal-700 dark:text-teal-400">
              {objectiveCorrectCount}
            </p>
          </div>

          <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-4 dark:border-orange-900/50 dark:bg-orange-950/20">
            <p className="text-xs font-bold uppercase tracking-wider text-orange-800 dark:text-orange-300">
              Incorrect / Missed
            </p>
            <p className="font-mono-num mt-1 text-2xl font-extrabold text-orange-700 dark:text-orange-400">
              {objectiveIncorrectCount}
            </p>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
              Subjective Self-Check
            </p>
            <p className="font-mono-num mt-1 text-2xl font-extrabold text-amber-800 dark:text-amber-300">
              {subjectiveResults.length > 0
                ? `${subjectiveSelfMarks} / ${subjectiveMaxMarks} Marks`
                : 'No Writing Items'}
            </p>
          </div>
        </div>
      </section>

      {/* Topic-Wise Strengths & Weaknesses */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="inline-flex items-center gap-2 text-base font-extrabold text-[#0f294a] dark:text-white">
              <TrendingUp className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              Topic-Wise Strengths &amp; Weaknesses
            </h4>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Objective topics below 50% are marked Needs Revision so you can drill them immediately.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topicBreakdown.map((item) => {
            const statusConfig = {
              strong: {
                label: 'Strong',
                icon: Award,
                tone: 'border-teal-200 bg-teal-50/60 text-teal-800 dark:border-teal-900/50 dark:bg-teal-950/20 dark:text-teal-300',
                bar: 'bg-teal-600 dark:bg-teal-400',
              },
              developing: {
                label: 'Developing',
                icon: Sparkles,
                tone: 'border-sky-200 bg-sky-50/60 text-sky-800 dark:border-sky-900/50 dark:bg-sky-950/20 dark:text-sky-300',
                bar: 'bg-sky-600 dark:bg-sky-400',
              },
              weak: {
                label: 'Needs Revision',
                icon: AlertTriangle,
                tone: 'border-orange-200 bg-orange-50/70 text-orange-800 dark:border-orange-900/50 dark:bg-orange-950/20 dark:text-orange-300',
                bar: 'bg-orange-600 dark:bg-orange-400',
              },
              'self-check': {
                label: 'Self-Check Writing',
                icon: ClipboardCheck,
                tone: 'border-amber-200 bg-amber-50/60 text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-amber-300',
                bar: 'bg-amber-500 dark:bg-amber-400',
              },
            }[item.status];

            const Icon = statusConfig.icon;

            return (
              <div
                key={item.topic}
                className={`rounded-xl border p-4 ${statusConfig.tone}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-extrabold text-[#0f294a] dark:text-white">
                    {item.topicLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold whitespace-nowrap">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {statusConfig.label}
                  </span>
                </div>

                {item.accuracyPercent !== null ? (
                  <>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/80 dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full ${statusConfig.bar}`}
                        style={{ width: `${item.accuracyPercent}%` }}
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs font-semibold">
                      <span className="font-mono-num">
                        {item.objectiveCorrect}/{item.objectiveTotal} objective ({item.accuracyPercent}%)
                      </span>
                      {(item.status === 'weak' || item.status === 'developing') && (
                        <button
                          type="button"
                          onClick={() => onPracticeWeakTopic(item.topic)}
                          className="font-bold underline hover:opacity-80"
                        >
                          Practise Topic
                        </button>
                      )}
                    </div>
                  </>
                ) : (
                  <p className="mt-2 text-xs font-medium">
                    {item.subjectiveCount} subjective item(s) — check rubric below.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Detailed Response Review & Subjective Rubric Self-Checking */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h4 className="text-base font-extrabold text-[#0f294a] dark:text-white">
            Answer Key, Explanations &amp; Teacher Rubrics
          </h4>

          <div className="flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                { id: 'all', label: `All (${results.length})` },
                { id: 'incorrect', label: `Incorrect (${objectiveIncorrectCount})` },
                { id: 'correct', label: `Correct (${objectiveCorrectCount})` },
                { id: 'subjective', label: `Self-Check (${subjectiveResults.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-white text-[#0f294a] shadow-2xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {filteredResults.length === 0 ? (
            <p className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400">
              No responses match this filter.
            </p>
          ) : (
            filteredResults.map((r, idx) => {
              const q = r.prepared.source;
              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Item {idx + 1} · {FORMAT_LABELS[q.format]} · {q.topicLabel}
                    </span>

                    {r.isSubjective ? (
                      <span className="font-mono-num inline-flex items-center gap-1 text-xs font-bold text-amber-800 dark:text-amber-300">
                        <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        Self-Checked: {r.earnedMarks}/{r.maxMarks}
                      </span>
                    ) : r.isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 dark:text-teal-400">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Correct (+1)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-orange-700 dark:text-orange-400">
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Incorrect (0)
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm font-bold text-[#0f294a] dark:text-white">
                    {q.prompt}
                    {'directSpeech' in q && (
                      <span className="mt-1 block font-medium text-sky-800 dark:text-sky-300">
                        {q.directSpeech}
                      </span>
                    )}
                    {'incorrectSentence' in q && (
                      <span className="mt-1 block font-medium text-orange-800 dark:text-orange-300">
                        {q.incorrectSentence}
                      </span>
                    )}
                    {'statement' in q && (
                      <span className="mt-1 block font-medium text-slate-700 dark:text-slate-300">
                        “{q.statement}”
                      </span>
                    )}
                  </p>

                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs dark:border-slate-700 dark:bg-slate-900">
                      <p className="font-bold text-slate-500 dark:text-slate-400">Your Response</p>
                      <p className="mt-1 whitespace-pre-line font-medium text-slate-800 dark:text-slate-200">
                        {r.studentAnswerDisplay}
                      </p>
                    </div>

                    <div className="rounded-lg border border-teal-200 bg-teal-50/50 p-3 text-xs dark:border-teal-900/50 dark:bg-teal-950/20">
                      <p className="font-bold text-teal-800 dark:text-teal-300">
                        {r.isSubjective ? 'Model Answer / Teacher Key' : 'Approved Answer'}
                      </p>
                      <p className="mt-1 whitespace-pre-line font-medium text-slate-800 dark:text-slate-100">
                        {r.correctAnswerDisplay}
                      </p>
                    </div>
                  </div>

                  {/* Explanation */}
                  <div className="mt-3 flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <HelpCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                    <p>{q.explanation}</p>
                  </div>

                  {/* Interactive Teacher Rubric for Subjective Items */}
                  {r.isSubjective && 'rubric' in q && (
                    <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50/60 p-3 dark:border-amber-900/50 dark:bg-amber-950/20">
                      <p className="text-xs font-bold text-amber-900 dark:text-amber-200">
                        Self-Check Teacher Rubric (tick criteria you met — not AI-scored):
                      </p>
                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
                        {q.rubric.map((criterion) => {
                          const checked = (r.response.checkedRubricIds ?? []).includes(
                            criterion.id
                          );
                          return (
                            <label
                              key={criterion.id}
                              className="flex cursor-pointer items-start gap-2 rounded-lg bg-white p-2 text-xs dark:bg-slate-900"
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleResultRubric(r, criterion.id)}
                                className="mt-0.5 h-3.5 w-3.5 rounded text-teal-600"
                              />
                              <span>
                                <strong className="text-slate-800 dark:text-slate-100">
                                  {criterion.label}
                                </strong>{' '}
                                <span className="font-mono-num font-bold text-teal-700 dark:text-teal-400">
                                  (+{criterion.marks})
                                </span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
