import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  HelpCircle,
  RotateCcw,
  StickyNote,
  XCircle,
} from 'lucide-react';
import { STATUS_META, SUBJECTS, Topic, TopicStatus } from '../data/syllabus';
import { TopicLesson } from '../data/lessons/types';
import { QuizOutcomeInput, QuizScoreRecord, ReaderFontSize } from '../hooks/useAppState';
import { LessonDiagram } from './LessonDiagram';

interface LessonViewProps {
  topic: Topic;
  lesson: TopicLesson;
  status: TopicStatus;
  quizScore?: QuizScoreRecord;
  note: string;
  fontSize: ReaderFontSize;
  onChangeFontSize: (size: ReaderFontSize) => void;
  onBack: () => void;
  onSetStatus: (status: TopicStatus) => void;
  onSaveQuizResult: (score: number, total: number) => void;
  onRecordQuizOutcomes: (outcomes: QuizOutcomeInput[]) => void;
  onSaveNote: (note: string) => void;
  onLogTopic: () => void;
}

export const LessonView: React.FC<LessonViewProps> = ({
  topic,
  lesson,
  status,
  quizScore,
  note,
  fontSize,
  onChangeFontSize,
  onBack,
  onSetStatus,
  onSaveQuizResult,
  onRecordQuizOutcomes,
  onSaveNote,
  onLogTopic,
}) => {
  const [tab, setTab] = useState<'lesson' | 'quiz'>('lesson');
  const [showNote, setShowNote] = useState(Boolean(note.trim()));

  // Quiz state
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [missedIds, setMissedIds] = useState<string[] | null>(null);

  const subject = SUBJECTS[topic.subIndex];
  const allQuestions = lesson.quiz;
  const questions = missedIds
    ? allQuestions.filter((q) => missedIds.includes(q.id))
    : allQuestions;
  const isRetryMissedMode = Boolean(missedIds);
  const currentQ = questions[qIndex] ?? questions[0];
  const selectedOption = answers[qIndex];
  const hasAnsweredCurrent = selectedOption !== undefined;

  const textSizeClass =
    fontSize === 'sm'
      ? 'text-[13.5px] leading-relaxed'
      : fontSize === 'lg'
      ? 'text-base sm:text-[17px] leading-relaxed'
      : 'text-sm sm:text-[15px] leading-relaxed';

  const handleSelectOption = (optionIdx: number) => {
    if (hasAnsweredCurrent) return;
    setAnswers((prev) => ({ ...prev, [qIndex]: optionIdx }));
  };

  const handleNextQuestion = () => {
    if (qIndex < questions.length - 1) {
      setQIndex((prev) => prev + 1);
    } else {
      const totalScore = questions.reduce(
        (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
        0
      );
      onRecordQuizOutcomes(
        questions.map((q, idx) => ({
          questionId: q.id,
          topicId: topic.id,
          subIndex: topic.subIndex,
          correct: answers[idx] === q.correctIndex,
        }))
      );
      if (!isRetryMissedMode) {
        onSaveQuizResult(totalScore, questions.length);
      }
      setQuizCompleted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRestartQuiz = () => {
    setMissedIds(null);
    setQIndex(0);
    setAnswers({});
    setQuizCompleted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetryMissed = () => {
    const wrong = questions
      .filter((q, idx) => answers[idx] !== q.correctIndex)
      .map((q) => q.id);
    if (wrong.length === 0) return;
    setMissedIds(wrong);
    setQIndex(0);
    setAnswers({});
    setQuizCompleted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finalScore = questions.reduce(
    (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const finalPct = questions.length
    ? Math.round((finalScore / questions.length) * 100)
    : 0;
  const wrongCount = questions.length - finalScore;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Top Reader Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-700 dark:hover:text-indigo-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-2">
          {/* Font size comfort toggle */}
          <div
            className="inline-flex p-0.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C]"
            role="group"
            aria-label="Reading text size"
          >
            {(
              [
                ['sm', 'A-'],
                ['md', 'A'],
                ['lg', 'A+'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => onChangeFontSize(key)}
                className={`min-w-[34px] min-h-[32px] px-2 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                  fontSize === key
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <select
            value={status}
            aria-label="Topic status"
            onChange={(e) => onSetStatus(Number(e.target.value) as TopicStatus)}
            className={`min-h-[36px] rounded-lg border px-2.5 py-1 text-xs font-medium outline-none cursor-pointer ${STATUS_META[status].selectClass}`}
          >
            {([0, 1, 2, 3] as const).map((code) => (
              <option
                key={code}
                value={code}
                className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
              >
                {STATUS_META[code].label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Topic Header Card */}
      <header className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 space-y-4">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {subject.shortName} · SS{topic.ssLevel} · {lesson.readMinutes} min read
            {quizScore && ` · Best Quiz: ${quizScore.best}/${quizScore.total}`}
          </p>
          <h1 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 mt-1">
            {topic.name}
          </h1>
        </div>

        {/* Lesson vs Quiz Switcher */}
        <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#090B10] max-w-sm">
          <button
            type="button"
            onClick={() => setTab('lesson')}
            className={`min-h-[38px] rounded-md text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              tab === 'lesson'
                ? 'bg-white dark:bg-[#1A1F2B] text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Lesson</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('quiz')}
            className={`min-h-[38px] rounded-md text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              tab === 'quiz'
                ? 'bg-white dark:bg-[#1A1F2B] text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Topic Quiz ({allQuestions.length})</span>
          </button>
        </div>
      </header>

      {tab === 'lesson' ? (
        <div className="space-y-4 sm:space-y-5">
          {/* Formal Exam Definitions */}
          {lesson.definitions && lesson.definitions.length > 0 && (
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                  Core Textbook Definitions
                </h2>
                <span className="text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
                  WAEC & JAMB Standard
                </span>
              </div>
              <dl className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {lesson.definitions.map((item, idx) => (
                  <div key={idx} className="py-2.5 first:pt-0 last:pb-0">
                    <dt className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {item.term}
                    </dt>
                    <dd className={`mt-0.5 text-slate-700 dark:text-slate-300 ${textSizeClass}`}>
                      {item.definition}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Plain-English Mental Model */}
          <section className="rounded-xl border border-indigo-200/80 dark:border-indigo-500/25 bg-indigo-50/70 dark:bg-indigo-500/10 p-4 sm:p-6">
            <p className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
              In Plain English
            </p>
            <p className={`mt-1.5 text-slate-800 dark:text-slate-100 ${textSizeClass}`}>
              {lesson.bigIdea}
            </p>
          </section>

          {/* Interactive Diagram if available */}
          {lesson.diagramId && <LessonDiagram diagramId={lesson.diagramId} />}

          {/* Structured Lesson Sections */}
          <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] divide-y divide-slate-100 dark:divide-slate-800/80">
            {lesson.sections.map((section, idx) => (
              <section key={idx} className="p-4 sm:p-6 space-y-3.5">
                <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {section.title}
                </h2>

                {section.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className={`text-slate-700 dark:text-slate-300 ${textSizeClass}`}
                  >
                    {p}
                  </p>
                ))}

                {section.equation && (
                  <div className="rounded-lg border border-indigo-200/70 dark:border-indigo-500/25 bg-indigo-50/60 dark:bg-indigo-500/10 px-3.5 py-2.5 font-mono text-xs sm:text-sm text-indigo-900 dark:text-indigo-200 overflow-x-auto">
                    {section.equation}
                  </div>
                )}

                {section.bullets && (
                  <ul className="space-y-2.5 pt-1">
                    {section.bullets.map((b, bIdx) => (
                      <li
                        key={bIdx}
                        className={`text-slate-700 dark:text-slate-300 ${textSizeClass}`}
                      >
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {b.label}:{' '}
                        </span>
                        <span>{b.detail}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pt-1">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[460px]">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800">
                          {section.table.headers.map((h, hIdx) => (
                            <th
                              key={hIdx}
                              className="py-2.5 pr-4 font-semibold text-slate-900 dark:text-slate-100"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-2.5 pr-4 align-top ${
                                  cIdx === 0
                                    ? 'font-medium text-slate-900 dark:text-slate-100'
                                    : 'text-slate-600 dark:text-slate-300'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.callout && (
                  <div
                    className={`rounded-lg border p-3.5 sm:p-4 mt-2 ${
                      section.callout.kind === 'exam-trap'
                        ? 'border-amber-200 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-500/10'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B0E14]'
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold ${
                        section.callout.kind === 'exam-trap'
                          ? 'text-amber-800 dark:text-amber-300'
                          : 'text-indigo-700 dark:text-indigo-300'
                      }`}
                    >
                      {section.callout.title}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-1 leading-relaxed whitespace-pre-line">
                      {section.callout.body}
                    </p>
                  </div>
                )}
              </section>
            ))}
          </article>

          {/* Exam Traps & Recap */}
          <div className="grid md:grid-cols-2 gap-4">
            <section className="rounded-xl border border-amber-200/80 dark:border-amber-500/25 bg-white dark:bg-[#11141C] p-4 sm:p-6">
              <h2 className="font-display text-sm sm:text-base font-semibold text-amber-800 dark:text-amber-300 mb-3">
                WAEC & JAMB Exam Traps
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {lesson.examTraps.map((trap, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono text-amber-600 dark:text-amber-400 shrink-0">
                      !
                    </span>
                    <span>{trap}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6">
              <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 mb-3">
                Quick Recap
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {lesson.recap.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Personal Offline Topic Note */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowNote((v) => !v)}
                className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100 cursor-pointer"
              >
                <StickyNote className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>My Personal Note</span>
              </button>
              <span className="text-xs text-slate-400">Saved offline automatically</span>
            </div>

            {showNote && (
              <textarea
                rows={3}
                value={note}
                onChange={(e) => onSaveNote(e.target.value)}
                placeholder="Jot down a summary, tough term, or question to ask later…"
                className="mt-3 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#090B10] p-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600"
              />
            )}
          </section>

          {/* Lesson Footer Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={onLogTopic}
              className="min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#11141C] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Clock className="w-4 h-4" />
              <span>Log Study Time</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setTab('quiz');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[46px] px-6 py-2.5 rounded-lg bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Take Topic Quiz ({questions.length} Questions)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : quizCompleted ? (
        /* Final Quiz Scorecard */
        <div className="space-y-4 sm:space-y-6">
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Topic Quiz Complete
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">
                  {finalScore}/{questions.length} · {finalPct}%
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">
                  {finalPct >= 80
                    ? 'Solid mastery! You clearly understand this topic.'
                    : finalPct >= 60
                    ? 'Good effort — check the explanations below to lock in the rest.'
                    : 'Worth another read! Flag this topic for Revision and try again.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {finalPct >= 70 && status !== 3 && (
                  <button
                    type="button"
                    onClick={() => onSetStatus(3)}
                    className="min-h-[42px] px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    <span>Mark Topic Completed</span>
                  </button>
                )}

                {finalPct < 60 && status !== 2 && (
                  <button
                    type="button"
                    onClick={() => onSetStatus(2)}
                    className="min-h-[42px] px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Flag for Revision</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-100 dark:border-slate-800">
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
                onClick={handleRestartQuiz}
                className="min-h-[42px] px-4 py-2 rounded-lg bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isRetryMissedMode ? 'Take Full Quiz' : 'Retake Quiz'}</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('lesson')}
                className="min-h-[42px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Back to Lesson
              </button>
            </div>
          </section>

          {/* Answer Breakdown */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6">
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Answer Review
            </h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {questions.map((q, idx) => {
                const picked = answers[idx];
                const isCorrect = picked === q.correctIndex;
                return (
                  <div key={q.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        <span className="font-mono text-xs text-slate-400 mr-2">
                          Q{idx + 1}.
                        </span>
                        {q.question}
                      </p>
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
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      ) : (
        /* Active Quiz Question Card */
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              <span>
                Question {qIndex + 1} of {questions.length}
              </span>
              <span className="font-mono">
                Score so far:{' '}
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
                  onClick={handleNextQuestion}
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
