import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import {
  ALL_TOPICS,
  SUBJECTS,
  TopicStatus,
} from '../data/syllabus';
import { getQuestionById, hasLesson, MixedQuizItem } from '../data/lessons';
import { MissedQuestionRecord, QuizOutcomeInput } from '../hooks/useAppState';

interface RevisionViewProps {
  getStatus: (topicId: string) => TopicStatus;
  onSetStatus: (topicId: string, status: TopicStatus) => void;
  onQuickLogTopic: (topicId: string) => void;
  onBrowseSubjects: () => void;
  onOpenLesson: (topicId: string) => void;
  missedQuestions: Record<string, MissedQuestionRecord>;
  onRecordQuizOutcomes: (outcomes: QuizOutcomeInput[]) => void;
  onClearMissedQuestion: (questionId: string) => void;
  onClearAllMissed: (subIndexFilter?: number) => void;
}

export const RevisionView: React.FC<RevisionViewProps> = ({
  getStatus,
  onSetStatus,
  onQuickLogTopic,
  onBrowseSubjects,
  onOpenLesson,
  missedQuestions,
  onRecordQuizOutcomes,
  onClearMissedQuestion,
  onClearAllMissed,
}) => {
  const [weakFilter, setWeakFilter] = useState<'all' | number>('all');
  const [drillItems, setDrillItems] = useState<MixedQuizItem[] | null>(null);
  const [drillIndex, setDrillIndex] = useState(0);
  const [drillAnswers, setDrillAnswers] = useState<Record<number, number>>({});
  const [drillDone, setDrillDone] = useState(false);

  const enrichedMissed = useMemo(() => {
    const list: { record: MissedQuestionRecord; item: MixedQuizItem }[] = [];
    for (const rec of Object.values(missedQuestions)) {
      const item = getQuestionById(rec.questionId);
      if (!item) continue;
      list.push({ record: rec, item });
    }
    return list.sort((a, b) => b.record.wrongCount - a.record.wrongCount || b.record.lastWrongAt.localeCompare(a.record.lastWrongAt));
  }, [missedQuestions]);

  const weakSubjectCounts = useMemo(() => {
    const map = new Map<number, number>();
    for (const entry of enrichedMissed) {
      map.set(entry.item.subIndex, (map.get(entry.item.subIndex) ?? 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [enrichedMissed]);

  const filteredWeak = useMemo(() => {
    if (weakFilter === 'all') return enrichedMissed;
    return enrichedMissed.filter((e) => e.item.subIndex === weakFilter);
  }, [enrichedMissed, weakFilter]);

  const revisionGroups = SUBJECTS.map((subject) => ({
    subject,
    topics: subject.ss.flat().filter((t) => getStatus(t.id) === 2),
  })).filter((group) => group.topics.length > 0);

  const studyingTopics = ALL_TOPICS.filter((t) => getStatus(t.id) === 1);
  const revisionCount = revisionGroups.reduce((sum, g) => sum + g.topics.length, 0);

  const startWeakDrill = (source: { item: MixedQuizItem }[]) => {
    const pool = source.map((s) => s.item).slice(0, 20);
    if (pool.length === 0) return;
    setDrillItems(pool);
    setDrillIndex(0);
    setDrillAnswers({});
    setDrillDone(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (drillItems && drillItems.length > 0) {
    const currentQ = drillItems[drillIndex];
    const picked = drillAnswers[drillIndex];
    const hasAnswered = picked !== undefined;
    const finalScore = drillItems.reduce(
      (sum, q, idx) => (drillAnswers[idx] === q.correctIndex ? sum + 1 : sum),
      0
    );

    const handleSelectDrillOption = (optIdx: number) => {
      if (hasAnswered) return;
      setDrillAnswers((prev) => ({ ...prev, [drillIndex]: optIdx }));
      const isRight = optIdx === currentQ.correctIndex;
      onRecordQuizOutcomes([
        {
          questionId: currentQ.id,
          topicId: currentQ.topicId,
          subIndex: currentQ.subIndex,
          correct: isRight,
        },
      ]);
    };

    const handleDrillNext = () => {
      if (drillIndex < drillItems.length - 1) {
        setDrillIndex((i) => i + 1);
      } else {
        setDrillDone(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    return (
      <div className="space-y-4 sm:space-y-6">
        <button
          type="button"
          onClick={() => setDrillItems(null)}
          className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-700 dark:hover:text-indigo-300 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Revision Centre</span>
        </button>

        {drillDone ? (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-5 sm:p-6 space-y-4">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Weak Questions Drill Complete
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">
                {finalScore}/{drillItems.length} mastered
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">
                Every question you answered correctly was cleared from your Weak Questions Bank.
                {drillItems.length - finalScore > 0
                  ? ` ${drillItems.length - finalScore} remaining to revisit.`
                  : ' You cleared every question in this batch!'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setDrillItems(null)}
                className="min-h-[42px] px-4 py-2 rounded-lg bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-medium cursor-pointer"
              >
                Done
              </button>
              {enrichedMissed.length > 0 && (
                <button
                  type="button"
                  onClick={() => startWeakDrill(filteredWeak.length > 0 ? filteredWeak : enrichedMissed)}
                  className="min-h-[42px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Drill Again ({enrichedMissed.length} left)
                </button>
              )}
            </div>
          </section>
        ) : (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                <span>
                  Weak Q {drillIndex + 1} of {drillItems.length} · {SUBJECTS[currentQ.subIndex].shortName} · SS{currentQ.ssLevel} {currentQ.topicName}
                </span>
                <span className="font-mono shrink-0">Cleared: {finalScore}</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-amber-500 transition-[width] duration-300"
                  style={{ width: `${((drillIndex + 1) / drillItems.length) * 100}%` }}
                />
              </div>
            </div>

            <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 leading-snug">
              {currentQ.question}
            </h2>

            <div className="space-y-2.5">
              {currentQ.options.map((optText, optIdx) => {
                const isPicked = picked === optIdx;
                const isRight = optIdx === currentQ.correctIndex;
                let cls =
                  'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1017] text-slate-800 dark:text-slate-200 hover:border-indigo-400';
                if (hasAnswered) {
                  if (isRight) {
                    cls =
                      'border-emerald-600 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                  } else if (isPicked) {
                    cls =
                      'border-rose-500 bg-rose-50 dark:bg-rose-500/15 text-rose-900 dark:text-rose-200';
                  } else {
                    cls =
                      'border-slate-200 dark:border-slate-800/70 bg-slate-50/50 dark:bg-[#0D1017]/50 text-slate-400 dark:text-slate-500';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => handleSelectDrillOption(optIdx)}
                    className={`w-full min-h-[48px] px-4 py-3 rounded-lg border text-left text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span className="flex items-start gap-3">
                      <span className="font-mono text-xs font-semibold opacity-75 mt-0.5">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span>{optText}</span>
                    </span>
                    {hasAnswered && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-300 shrink-0" />}
                    {hasAnswered && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-700 dark:text-rose-300 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B0E14] p-4 space-y-3">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {picked === currentQ.correctIndex
                    ? 'Cleared from Weak Questions!'
                    : 'Still saved in Weak Questions — review why:'}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {currentQ.explanation}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenLesson(currentQ.topicId)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Open {currentQ.topicName}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDrillNext}
                    className="min-h-[40px] px-4 py-2 rounded-lg bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{drillIndex < drillItems.length - 1 ? 'Next Weak Question' : 'See Summary'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="font-display text-xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          Revision Centre
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 sm:mt-1 tabular-nums">
          {enrichedMissed.length} weak {enrichedMissed.length === 1 ? 'question' : 'questions'} ·{' '}
          {revisionCount} {revisionCount === 1 ? 'topic' : 'topics'} for revision ·{' '}
          {studyingTopics.length} studying
        </p>
      </div>

      {/* Weak Questions Bank */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 min-w-0 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
              Weak Questions Bank
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Missed questions from lessons, mixed quizzes, and CBT mocks collect here automatically until you answer them right.
            </p>
          </div>
          {filteredWeak.length > 0 && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => startWeakDrill(filteredWeak)}
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Drill ({Math.min(20, filteredWeak.length)})</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onClearAllMissed(weakFilter === 'all' ? undefined : weakFilter)
                }
                aria-label="Clear filtered weak questions"
                className="min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            </div>
          )}
        </div>

        {enrichedMissed.length > 0 ? (
          <>
            {weakSubjectCounts.length > 1 && (
              <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
                <button
                  type="button"
                  onClick={() => setWeakFilter('all')}
                  className={`min-h-[34px] px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    weakFilter === 'all'
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                  }`}
                >
                  All · {enrichedMissed.length}
                </button>
                {weakSubjectCounts.map(([subIdx, count]) => (
                  <button
                    key={subIdx}
                    type="button"
                    onClick={() => setWeakFilter(subIdx)}
                    className={`min-h-[34px] px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                      weakFilter === subIdx
                        ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    {SUBJECTS[subIdx].shortName} · {count}
                  </button>
                ))}
              </div>
            )}

            <div className="divide-y divide-slate-100 dark:divide-slate-800/80 border-t border-slate-100 dark:border-slate-800/80">
              {filteredWeak.slice(0, 12).map(({ record, item }) => (
                <div
                  key={record.questionId}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 line-clamp-2 leading-snug">
                      {item.question}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                      {SUBJECTS[item.subIndex].shortName} · SS{item.ssLevel} · {item.topicName} · Missed {record.wrongCount}×
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(item.topicId)}
                      className="min-h-[34px] px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-xs font-medium inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Lesson</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onClearMissedQuestion(record.questionId)}
                      aria-label="Remove from weak questions"
                      className="min-w-[34px] min-h-[34px] rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {filteredWeak.length > 12 && (
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Showing top 12 most-missed of {filteredWeak.length}. Tap Drill to clear them up to 20 at a time.
              </p>
            )}
          </>
        ) : (
          <div className="py-6 text-center">
            <CheckCircle2 className="w-6 h-6 mx-auto text-emerald-500/70 mb-2" />
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              No weak questions right now
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Take any lesson quiz, mixed quiz, or timed CBT mock — anything you miss appears here automatically.
            </p>
          </div>
        )}
      </section>

      {/* Flagged for Revision */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 min-w-0">
        <div className="mb-4">
          <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
            Needs Revision
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Topics you flagged to review before exam day.
          </p>
        </div>

        {revisionGroups.length > 0 ? (
          <div className="space-y-5">
            {revisionGroups.map(({ subject, topics }) => (
              <div key={subject.index}>
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  {subject.name} · {topics.length}
                </h3>
                <div className="divide-y divide-slate-100 dark:divide-slate-800/80 border-t border-slate-100 dark:border-slate-800/80">
                  {topics.map((topic) => {
                    const lessonReady = hasLesson(topic.id);
                    return (
                      <div
                        key={topic.id}
                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3"
                      >
                        <div className="min-w-0">
                          {lessonReady ? (
                            <button
                              type="button"
                              onClick={() => onOpenLesson(topic.id)}
                              className="text-left text-[13px] sm:text-sm font-medium text-slate-900 dark:text-slate-100 hover:text-indigo-700 dark:hover:text-indigo-300 leading-snug cursor-pointer"
                            >
                              {topic.name}
                            </button>
                          ) : (
                            <p className="text-[13px] sm:text-sm font-medium text-slate-900 dark:text-slate-100 leading-snug">
                              {topic.name}
                            </p>
                          )}
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                            SS{topic.ssLevel}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {lessonReady && (
                            <button
                              type="button"
                              onClick={() => onOpenLesson(topic.id)}
                              className="min-h-[34px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Study</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onQuickLogTopic(topic.id)}
                            className="min-h-[34px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                          >
                            <Clock className="w-3.5 h-3.5" />
                            <span>Log</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onSetStatus(topic.id, 3)}
                            className="min-h-[34px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-500/25 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Mark Done</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 sm:py-10 text-center">
            <RotateCcw className="w-6 h-6 mx-auto text-slate-300 dark:text-slate-600 mb-2" />
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Revision queue is clear
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Set any topic’s status to Revision in All Subjects to collect it here.
            </p>
            <button
              type="button"
              onClick={onBrowseSubjects}
              className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              Browse Subjects
            </button>
          </div>
        )}
      </section>

      {/* Currently Studying */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 min-w-0">
        <div className="mb-4">
          <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
            Currently Studying
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Active topics you are working through right now.
          </p>
        </div>

        {studyingTopics.length > 0 ? (
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {studyingTopics.map((topic) => {
              const lessonReady = hasLesson(topic.id);
              return (
                <div
                  key={topic.id}
                  className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3"
                >
                  <div className="min-w-0">
                    {lessonReady ? (
                      <button
                        type="button"
                        onClick={() => onOpenLesson(topic.id)}
                        className="text-left text-[13px] sm:text-sm font-medium text-slate-900 dark:text-slate-100 hover:text-indigo-700 dark:hover:text-indigo-300 leading-snug cursor-pointer"
                      >
                        {topic.name}
                      </button>
                    ) : (
                      <p className="text-[13px] sm:text-sm font-medium text-slate-900 dark:text-slate-100 leading-snug">
                        {topic.name}
                      </p>
                    )}
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                      {SUBJECTS[topic.subIndex].shortName} · SS{topic.ssLevel}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {lessonReady && (
                      <button
                        type="button"
                        onClick={() => onOpenLesson(topic.id)}
                        className="min-h-[34px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Study</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onSetStatus(topic.id, 2)}
                      className="min-h-[34px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-500/25 text-xs font-medium whitespace-nowrap cursor-pointer"
                    >
                      Revise
                    </button>
                    <button
                      type="button"
                      onClick={() => onSetStatus(topic.id, 3)}
                      className="min-h-[34px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-500/25 text-xs font-medium whitespace-nowrap cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-8 text-center">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              No active topics
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Mark a topic as Studying or log a study session to track it here.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

