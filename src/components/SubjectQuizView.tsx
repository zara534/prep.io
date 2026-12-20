import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { SUBJECTS } from '../data/syllabus';
import { buildSubjectMixedQuiz, MixedQuizItem } from '../data/lessons';
import { QuizOutcomeInput } from '../hooks/useAppState';

interface SubjectQuizViewProps {
  subIndex: number;
  onBack: () => void;
  onOpenLesson: (topicId: string) => void;
  onRecordQuizOutcomes: (outcomes: QuizOutcomeInput[]) => void;
}

export const SubjectQuizView: React.FC<SubjectQuizViewProps> = ({
  subIndex,
  onBack,
  onOpenLesson,
  onRecordQuizOutcomes,
}) => {
  const subject = SUBJECTS[subIndex];
  const [seed, setSeed] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [completed, setCompleted] = useState(false);
  const [retrySubset, setRetrySubset] = useState<MixedQuizItem[] | null>(null);

  const generatedQuestions = useMemo(
    () => buildSubjectMixedQuiz(subIndex, 10),
    [subIndex, seed]
  );

  const questions = retrySubset ?? generatedQuestions;
  const currentQ = questions[qIndex] ?? questions[0];
  const selectedOption = answers[qIndex];
  const hasAnsweredCurrent = selectedOption !== undefined;

  const handleSelectOption = (optIdx: number) => {
    if (hasAnsweredCurrent) return;
    setAnswers((prev) => ({ ...prev, [qIndex]: optIdx }));
  };

  const handleNext = () => {
    if (qIndex < questions.length - 1) {
      setQIndex((prev) => prev + 1);
    } else {
      onRecordQuizOutcomes(
        questions.map((q, idx) => ({
          questionId: q.id,
          topicId: q.topicId,
          subIndex: q.subIndex,
          correct: answers[idx] === q.correctIndex,
        }))
      );
      setCompleted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNewMix = () => {
    setRetrySubset(null);
    setSeed((s) => s + 1);
    setQIndex(0);
    setAnswers({});
    setCompleted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetryMissed = () => {
    const wrong = questions.filter((q, idx) => answers[idx] !== q.correctIndex);
    if (wrong.length === 0) return;
    setRetrySubset(wrong);
    setQIndex(0);
    setAnswers({});
    setCompleted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (questions.length === 0) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-6 text-center text-sm text-slate-500">
          No quiz questions available for this subject yet.
        </div>
      </div>
    );
  }

  const finalScore = questions.reduce(
    (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const finalPct = Math.round((finalScore / questions.length) * 100);
  const wrongCount = questions.length - finalScore;

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-700 dark:hover:text-indigo-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={handleNewMix}
          className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-indigo-400 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" />
          <span>New 10Q Mix</span>
        </button>
      </div>

      <header className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {subject.shortName} · WAEC & JAMB Mixed Practice
        </p>
        <h1 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 mt-1">
          {retrySubset
            ? `Missed Question Drill (${questions.length})`
            : `${subject.name} Mixed Quiz`}
        </h1>
      </header>

      {completed ? (
        <div className="space-y-4 sm:space-y-6">
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-5 sm:p-6 space-y-4">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Mixed Practice Complete
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">
                {finalScore}/{questions.length} · {finalPct}%
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">
                {finalPct >= 80
                  ? 'Exam-ready accuracy across topics!'
                  : finalPct >= 60
                  ? 'Solid run — open any missed topic below to brush up.'
                  : 'Good warmup — tap Study Lesson on any topic you missed below.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
              {wrongCount > 0 && (
                <button
                  type="button"
                  onClick={handleRetryMissed}
                  className="min-h-[42px] px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Retry Missed ({wrongCount})</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleNewMix}
                className="min-h-[42px] px-4 py-2 rounded-lg bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
              >
                <Shuffle className="w-4 h-4" />
                <span>Fresh 10 Questions</span>
              </button>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6">
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Topic-by-Topic Answer Review
            </h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {questions.map((q, idx) => {
                const picked = answers[idx];
                const isCorrect = picked === q.correctIndex;
                return (
                  <div key={`${q.id}-${idx}`} className="py-4 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          SS{q.ssLevel} · {q.topicName}
                        </p>
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                          <span className="font-mono text-xs text-slate-400 mr-2">
                            Q{idx + 1}.
                          </span>
                          {q.question}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 inline-flex items-center gap-1 text-xs font-semibold ${
                          isCorrect
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Correct</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" />
                            <span>Missed</span>
                          </>
                        )}
                      </span>
                    </div>

                    {!isCorrect && picked !== undefined && (
                      <p className="text-xs text-rose-700 dark:text-rose-400">
                        Your answer: {q.options[picked]}
                      </p>
                    )}
                    <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      Correct answer: {q.options[q.correctIndex]}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {q.explanation}
                    </p>

                    {!isCorrect && (
                      <button
                        type="button"
                        onClick={() => onOpenLesson(q.topicId)}
                        className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Study {q.topicName}</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      ) : (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              <span>
                Question {qIndex + 1} of {questions.length} · SS{currentQ.ssLevel} {currentQ.topicName}
              </span>
              <span className="font-mono shrink-0">
                Score:{' '}
                {questions.reduce(
                  (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
                  0
                )}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-indigo-600 dark:bg-indigo-500 transition-[width] duration-300"
                style={{ width: `${((qIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 leading-snug">
            {currentQ.question}
          </h2>

          <div className="space-y-2.5">
            {currentQ.options.map((optionText, optIdx) => {
              const isPicked = selectedOption === optIdx;
              const isRight = currentQ.correctIndex === optIdx;

              let btnStyle =
                'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1017] text-slate-800 dark:text-slate-200 hover:border-indigo-400';

              if (hasAnsweredCurrent) {
                if (isRight) {
                  btnStyle =
                    'border-emerald-600 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                } else if (isPicked) {
                  btnStyle =
                    'border-rose-500 bg-rose-50 dark:bg-rose-500/15 text-rose-900 dark:text-rose-200';
                } else {
                  btnStyle =
                    'border-slate-200 dark:border-slate-800/70 bg-slate-50/50 dark:bg-[#0D1017]/50 text-slate-400 dark:text-slate-500';
                }
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={hasAnsweredCurrent}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`w-full min-h-[48px] px-4 py-3 rounded-lg border text-left text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  <span className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold opacity-70 mt-0.5">
                      {String.fromCharCode(65 + optIdx)}.
                    </span>
                    <span>{optionText}</span>
                  </span>

                  {hasAnsweredCurrent && isRight && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Correct</span>
                    </span>
                  )}

                  {hasAnsweredCurrent && isPicked && !isRight && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-300 shrink-0">
                      <XCircle className="w-4 h-4" />
                      <span className="hidden sm:inline">Wrong</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {hasAnsweredCurrent && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B0E14] p-4 space-y-3">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                {selectedOption === currentQ.correctIndex
                  ? 'Correct! Here’s why:'
                  : 'Not quite — here’s the breakdown:'}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {currentQ.explanation}
              </p>
              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-[42px] px-5 py-2 rounded-lg bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>
                    {qIndex < questions.length - 1 ? 'Next Question' : 'See My Score'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
