import React, { useMemo, useState } from 'react';
import { BookOpen, Check, ChevronDown, Clock, Search, Shuffle, X } from 'lucide-react';
import {
  ALL_TOPICS,
  STATUS_META,
  SUBJECTS,
  Topic,
  TopicStatus,
} from '../data/syllabus';
import { getSubjectLessonCount, hasLesson } from '../data/lessons';
import { QuizScoreRecord } from '../hooks/useAppState';

interface SubjectsViewProps {
  selectedSubIndex: number;
  onSelectSubject: (index: number) => void;
  getStatus: (topicId: string) => TopicStatus;
  onSetStatus: (topicId: string, status: TopicStatus) => void;
  onQuickLogTopic: (topicId: string) => void;
  quizScores: Record<string, QuizScoreRecord>;
  onOpenLesson: (topicId: string) => void;
  onStartMixedQuiz: (subIndex: number) => void;
}

const ROADMAP_PHASES = [
  { phase: 'Phase 1', title: 'Lesson Reader, Quiz Engine & Biology SS1', done: true },
  { phase: 'Phase 2', title: 'Biology SS2 & SS3 Complete + Mixed Quiz & Retry Missed', done: true },
  { phase: 'Phase 3', title: 'Chemistry (SS1–SS3 Complete)', done: true },
  { phase: 'Phase 4', title: 'Physics (SS1–SS3 Complete)', done: true },
  { phase: 'Phase 5', title: 'Mathematics & English Language (SS1–SS3 Complete)', done: true },
  { phase: 'Phase 6', title: 'Economics, CRS & Civic Education (SS1–SS3 Complete)', done: true },
  { phase: 'Phase 7', title: 'Agric Science, Livestock Farming, Igbo & Digital Tech (SS1–SS3 Complete)', done: true },
];

export const SubjectsView: React.FC<SubjectsViewProps> = ({
  selectedSubIndex,
  onSelectSubject,
  getStatus,
  onSetStatus,
  onQuickLogTopic,
  quizScores,
  onOpenLesson,
  onStartMixedQuiz,
}) => {
  const [ssIndex, setSsIndex] = useState<0 | 1 | 2>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | TopicStatus>('all');
  const [showRoadmap, setShowRoadmap] = useState(false);

  const activeSubject = SUBJECTS[selectedSubIndex];

  const subjectTotals = useMemo(() => {
    const flat = activeSubject.ss.flat();
    const done = flat.filter((t) => getStatus(t.id) === 3).length;
    return {
      done,
      total: flat.length,
      pct: flat.length ? Math.round((done / flat.length) * 100) : 0,
    };
  }, [activeSubject, getStatus]);

  const isGlobalSearch = searchQuery.trim().length >= 2;

  const displayedTopics: Topic[] = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (isGlobalSearch) {
      return ALL_TOPICS.filter((topic) => {
        if (statusFilter !== 'all' && getStatus(topic.id) !== statusFilter) return false;
        return (
          topic.name.toLowerCase().includes(q) ||
          SUBJECTS[topic.subIndex].name.toLowerCase().includes(q)
        );
      });
    }
    return activeSubject.ss[ssIndex].filter((topic) => {
      if (statusFilter !== 'all' && getStatus(topic.id) !== statusFilter) return false;
      if (!q) return true;
      return topic.name.toLowerCase().includes(q);
    });
  }, [activeSubject, ssIndex, searchQuery, statusFilter, getStatus, isGlobalSearch]);

  const levelLessonCount = useMemo(
    () => activeSubject.ss[ssIndex].filter((t) => hasLesson(t.id)).length,
    [activeSubject, ssIndex]
  );

  const subjectLessonCount = useMemo(
    () => getSubjectLessonCount(activeSubject.index),
    [activeSubject.index]
  );

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="font-display text-xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            All Subjects
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 sm:mt-1">
            Track WAEC & JAMB syllabus topics across SS1, SS2, and SS3.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search all topics…"
            className="w-full min-h-[40px] sm:min-h-[42px] pl-9 pr-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Mobile & Tablet Horizontal Subject Selector */}
      <div className="lg:hidden no-scrollbar flex gap-1.5 overflow-x-auto pb-1 -mx-3.5 px-3.5">
        {SUBJECTS.map((s) => {
          const active = selectedSubIndex === s.index && !isGlobalSearch;
          const topics = s.ss.flat();
          const done = topics.filter((t) => getStatus(t.id) === 3).length;
          return (
            <button
              key={s.index}
              type="button"
              onClick={() => {
                setSearchQuery('');
                onSelectSubject(s.index);
              }}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                active
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {s.shortName}
              <span
                className={`ml-1.5 font-mono tabular-nums ${
                  active ? 'text-indigo-200' : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {done}/{topics.length}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-12 gap-4 sm:gap-6 items-start">
        {/* Desktop Subject Rail */}
        <aside className="hidden lg:block lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-2">
          <div className="space-y-0.5">
            {SUBJECTS.map((s) => {
              const active = selectedSubIndex === s.index && !isGlobalSearch;
              const topics = s.ss.flat();
              const done = topics.filter((t) => getStatus(t.id) === 3).length;
              const pct = topics.length ? Math.round((done / topics.length) * 100) : 0;

              return (
                <button
                  key={s.index}
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    onSelectSubject(s.index);
                  }}
                  className={`w-full px-3 py-2.5 rounded-lg text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    active
                      ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-800 dark:text-indigo-200'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <span className={`text-sm truncate ${active ? 'font-semibold' : 'font-medium'}`}>
                    {s.shortName}
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
                    {pct}%
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Subject Topics Workspace */}
        <section className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 min-w-0">
          {isGlobalSearch ? (
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="min-w-0">
                <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
                  Search Results
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums truncate">
                  {displayedTopics.length} {displayedTopics.length === 1 ? 'topic' : 'topics'} matching “{searchQuery.trim()}”
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Back
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {activeSubject.name}
                </h2>
                <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                  {subjectTotals.done}/{subjectTotals.total} · {subjectTotals.pct}%
                </span>
              </div>

              <div className="mt-2.5 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-[width] duration-500 ${
                    subjectTotals.pct === 100
                      ? 'bg-emerald-600 dark:bg-emerald-500'
                      : 'bg-indigo-600 dark:bg-indigo-500'
                  }`}
                  style={{ width: `${subjectTotals.pct}%` }}
                />
              </div>

              {/* SS1 / SS2 / SS3 Segmented Control */}
              <div className="mt-4 grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#090B10]">
                {([0, 1, 2] as const).map((levelIdx) => {
                  const list = activeSubject.ss[levelIdx];
                  const done = list.filter((t) => getStatus(t.id) === 3).length;
                  const active = ssIndex === levelIdx;
                  return (
                    <button
                      key={levelIdx}
                      type="button"
                      onClick={() => setSsIndex(levelIdx)}
                      className={`min-h-[36px] rounded-md text-xs sm:text-sm font-medium transition-colors flex items-center justify-center gap-1 cursor-pointer ${
                        active
                          ? 'bg-white dark:bg-[#1A1F2B] text-slate-900 dark:text-slate-100 shadow-xs'
                          : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      <span>SS{levelIdx + 1}</span>
                      <span className="font-mono text-[11px] sm:text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                        {done}/{list.length}
                      </span>
                    </button>
                  );
                })}
              </div>

              {(levelLessonCount > 0 || subjectLessonCount > 0) && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
                  <p className="text-xs text-indigo-700 dark:text-indigo-300 tabular-nums">
                    {levelLessonCount} lessons in SS{ssIndex + 1} · {subjectLessonCount} total in {activeSubject.shortName}
                  </p>
                  {subjectLessonCount >= 5 && (
                    <button
                      type="button"
                      onClick={() => onStartMixedQuiz(activeSubject.index)}
                      className="min-h-[34px] px-3 py-1 rounded-lg bg-indigo-700 hover:bg-indigo-600 text-white text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
                    >
                      <Shuffle className="w-3.5 h-3.5" />
                      <span>Mixed Quiz (10Q)</span>
                    </button>
                  )}
                </div>
              )}

              <div className="mt-2.5">
                <button
                  type="button"
                  onClick={() => setShowRoadmap((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-indigo-700 dark:hover:text-indigo-300 cursor-pointer"
                >
                  <span>All-Subjects WAEC & JAMB Lesson Roadmap</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      showRoadmap ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {showRoadmap && (
                  <div className="mt-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-3 space-y-1.5 text-xs">
                    {ROADMAP_PHASES.map((item) => (
                      <div key={item.phase} className="flex items-start justify-between gap-3">
                        <span className="text-slate-700 dark:text-slate-300">
                          <span className="font-semibold">{item.phase}:</span> {item.title}
                        </span>
                        <span
                          className={`font-mono shrink-0 ${
                            item.done
                              ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {item.done ? 'Ready' : 'Queued'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* Status Filter Tabs */}
          <div className="no-scrollbar mt-3.5 flex items-center gap-1 overflow-x-auto pb-1">
            {(
              [
                ['all', 'All'],
                [0, 'Not started'],
                [1, 'Studying'],
                [2, 'Revision'],
                [3, 'Completed'],
              ] as const
            ).map(([key, label]) => {
              const active = statusFilter === key;
              return (
                <button
                  key={String(key)}
                  type="button"
                  onClick={() => setStatusFilter(key)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Topic Rows */}
          <div className="mt-2 divide-y divide-slate-100 dark:divide-slate-800/80">
            {displayedTopics.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                No topics match this filter.
              </div>
            ) : (
              displayedTopics.map((topic) => {
                const status = getStatus(topic.id);
                const isDone = status === 3;
                const lessonReady = hasLesson(topic.id);
                const quizScore = quizScores[topic.id];

                const metaParts: string[] = [];
                if (isGlobalSearch) {
                  metaParts.push(`${SUBJECTS[topic.subIndex].shortName} · SS${topic.ssLevel}`);
                }
                if (lessonReady) {
                  metaParts.push(quizScore ? `Best quiz ${quizScore.best}/${quizScore.total}` : 'Lesson & quiz');
                }

                return (
                  <div
                    key={topic.id}
                    className="py-2.5 flex items-center justify-between gap-2 min-h-[52px]"
                  >
                    <div className="flex-1 min-w-0 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSetStatus(topic.id, isDone ? 0 : 3)}
                        aria-label={
                          isDone
                            ? `Mark ${topic.name} as not started`
                            : `Mark ${topic.name} as completed`
                        }
                        className="min-w-[40px] min-h-[40px] -ml-2 flex items-center justify-center shrink-0 cursor-pointer group"
                      >
                        <span
                          className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                            isDone
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'border-slate-300 dark:border-slate-600 group-hover:border-indigo-500'
                          }`}
                        >
                          {isDone && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                        </span>
                      </button>

                      {lessonReady ? (
                        <button
                          type="button"
                          onClick={() => onOpenLesson(topic.id)}
                          className="flex-1 min-w-0 text-left cursor-pointer group"
                        >
                          <p
                            className={`text-[13px] sm:text-sm font-medium leading-snug line-clamp-2 sm:truncate group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors ${
                              isDone
                                ? 'text-slate-400 dark:text-slate-500 line-through'
                                : 'text-slate-800 dark:text-slate-100'
                            }`}
                          >
                            {topic.name}
                          </p>
                          {metaParts.length > 0 && (
                            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums truncate">
                              {metaParts.join(' · ')}
                            </p>
                          )}
                        </button>
                      ) : (
                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-[13px] sm:text-sm font-medium leading-snug line-clamp-2 sm:truncate ${
                              isDone
                                ? 'text-slate-400 dark:text-slate-500 line-through'
                                : 'text-slate-800 dark:text-slate-100'
                            }`}
                          >
                            {topic.name}
                          </p>
                          {metaParts.length > 0 && (
                            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums truncate">
                              {metaParts.join(' · ')}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {lessonReady && (
                        <button
                          type="button"
                          onClick={() => onOpenLesson(topic.id)}
                          className="min-h-[34px] sm:min-h-[36px] px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 text-[11px] sm:text-xs font-medium inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors"
                        >
                          <BookOpen className="w-3.5 h-3.5 hidden sm:inline" />
                          <span>Study</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onQuickLogTopic(topic.id)}
                        title="Log study session"
                        aria-label={`Log study session for ${topic.name}`}
                        className="hidden sm:flex min-w-[36px] min-h-[36px] items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700/80 text-slate-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:border-indigo-300 transition-colors cursor-pointer"
                      >
                        <Clock className="w-3.5 h-3.5" />
                      </button>

                      <select
                        value={status}
                        aria-label={`Status for ${topic.name}`}
                        onChange={(e) =>
                          onSetStatus(topic.id, Number(e.target.value) as TopicStatus)
                        }
                        className={`min-h-[34px] sm:min-h-[36px] max-w-[98px] sm:max-w-none rounded-lg border px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-medium outline-none cursor-pointer transition-colors ${STATUS_META[status].selectClass}`}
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
                );
              })
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

