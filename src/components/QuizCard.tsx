import { useState } from 'react';
import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { QuizQuestion } from '../types/revision';

interface QuizCardProps {
  question: QuizQuestion;
  indexNumber: number;
  onAnswered?: (questionId: string, isCorrect: boolean) => void;
}

export function QuizCard({ question, indexNumber, onAnswered }: QuizCardProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const isAnswered = selected !== null;
  const isCorrect = selected === question.correctIndex;

  const handleSelect = (optionIndex: number) => {
    setSelected(optionIndex);
    onAnswered?.(question.id, optionIndex === question.correctIndex);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-num text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
          Question {indexNumber}
          {question.category ? ` · ${question.category}` : ''}
        </span>
        {isAnswered && (
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-bold ${
              isCorrect
                ? 'text-teal-700 dark:text-teal-400'
                : 'text-orange-700 dark:text-orange-400'
            }`}
          >
            {isCorrect ? (
              <>
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Correct
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4" aria-hidden="true" />
                Try Reviewing
              </>
            )}
          </span>
        )}
      </div>

      <p className="mt-2.5 text-base font-semibold text-[#0f294a] dark:text-slate-100">
        {question.prompt}
      </p>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {question.options.map((opt, idx) => {
          const isChosen = selected === idx;
          const isAnswer = idx === question.correctIndex;

          let optionStyle =
            'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 hover:bg-sky-50/70 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:bg-slate-800';

          if (isAnswered) {
            if (isAnswer) {
              optionStyle =
                'border-teal-500 bg-teal-50 text-teal-950 font-semibold dark:border-teal-500 dark:bg-teal-950/50 dark:text-teal-200';
            } else if (isChosen && !isAnswer) {
              optionStyle =
                'border-orange-500 bg-orange-50 text-orange-950 dark:border-orange-500 dark:bg-orange-950/50 dark:text-orange-200';
            } else {
              optionStyle =
                'border-slate-200 bg-slate-50/60 text-slate-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-500';
            }
          }

          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleSelect(idx)}
              className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${optionStyle}`}
            >
              <span className="font-mono-num flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/80 text-xs font-bold text-slate-700 shadow-2xs dark:bg-slate-900/80 dark:text-slate-300">
                {String.fromCharCode(65 + idx)}
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div
          className={`mt-4 flex items-start gap-2.5 rounded-xl p-3 text-sm ${
            isCorrect
              ? 'bg-teal-50 text-teal-900 dark:bg-teal-950/40 dark:text-teal-200'
              : 'bg-amber-50 text-amber-950 dark:bg-amber-950/40 dark:text-amber-200'
          }`}
        >
          <HelpCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{question.explanation}</p>
        </div>
      )}
    </div>
  );
}
