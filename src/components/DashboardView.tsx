import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Calendar, Clock, Library, Plus, RotateCcw, Timer } from 'lucide-react';
import {
  ALL_TOPICS,
  SUBJECTS,
  TOPIC_MAP,
  TopicStatus,
} from '../data/syllabus';
import { hasLesson } from '../data/lessons';
import { AppState, getOffsetDateISO, getTodayISO } from '../hooks/useAppState';

interface DashboardViewProps {
  state: AppState;
  getStatus: (id: string) => TopicStatus;
  onNavigate: (view: 'dash' | 'subs' | 'cbt' | 'rev' | 'lib' | 'plan' | 'log' | 'set') => void;
  onOpenSubject: (subIndex: number) => void;
  onQuickLogTopic: (topicId: string) => void;
  onOpenLesson: (topicId: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  state,
  getStatus,
  onNavigate,
  onOpenSubject,
  onQuickLogTopic,
  onOpenLesson,
}) => {
  const todayISO = getTodayISO();

  const stats = useMemo(() => {
    let completed = 0;
    let studying = 0;
    let revision = 0;
    for (const t of ALL_TOPICS) {
      const s = getStatus(t.id);
      if (s === 3) completed++;
      else if (s === 1) studying++;
      else if (s === 2) revision++;
    }
    const total = ALL_TOPICS.length;
    const pct = total ? Math.round((completed / total) * 100) : 0;
    return {
      total,
      completed,
      studying,
      revision,
      remaining: total - completed,
      pct,
    };
  }, [state.st]);

  const last7Days = useMemo(() => {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return Array.from({ length: 7 }, (_, idx) => {
      const dateStr = getOffsetDateISO(-(6 - idx));
      const dObj = new Date(`${dateStr}T12:00:00`);
      const mins = state.log
        .filter((item) => item.d === dateStr)
        .reduce((sum, item) => sum + item.m, 0);
      return {
        date: dateStr,
        shortLabel: dayNames[dObj.getDay()].slice(0, 1),
        fullLabel: dayNames[dObj.getDay()],
        minutes: mins,
      };
    });
  }, [state.log]);

  const [hoveredDay, setHoveredDay] = useState<string | null>(null);
  const activeDay =
    last7Days.find((d) => d.date === hoveredDay) ?? last7Days[last7Days.length - 1];
  const maxDayMinutes = Math.max(60, ...last7Days.map((d) => d.minutes));
  const weekTotalMinutes = last7Days.reduce((acc, d) => acc + d.minutes, 0);

  const upcomingSessions = useMemo(
    () => state.plan.filter((p) => p.d >= todayISO).slice(0, 4),
    [state.plan, todayISO]
  );

  const daysRemaining = useMemo(() => {
    if (!state.exam) return null;
    const diff = new Date(`${state.exam}T00:00:00`).getTime() - new Date(`${todayISO}T00:00:00`).getTime();
    return Math.ceil(diff / 86_400_000);
  }, [state.exam, todayISO]);

  const allLessonTopics = useMemo(() => ALL_TOPICS.filter((t) => hasLesson(t.id)), []);
  const totalQuizzedCount = useMemo(
    () => allLessonTopics.filter((t) => Boolean(state.quizScores[t.id])).length,
    [allLessonTopics, state.quizScores]
  );
  const lastLessonTopic =
    state.lastLessonId && hasLesson(state.lastLessonId) ? TOPIC_MAP[state.lastLessonId] : undefined;
  const resumeLesson =
    lastLessonTopic ??
    allLessonTopics.find((t) => getStatus(t.id) === 1) ??
    allLessonTopics.find((t) => getStatus(t.id) !== 3) ??
    allLessonTopics[0];
  const isResumingRecent = Boolean(lastLessonTopic);
  const weakQuestionCount = Object.keys(state.missedQuestions).length;
  const savedRefCount = state.bookmarkedRefs.length;
  const latestCbt = state.cbtHistory[0];

  const ringRadius = 46;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (stats.pct / 100) * ringCircumference;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div className="min-w-0">
          <h1 className="font-display text-xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
            Study Overview
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 sm:mt-1 flex flex-wrap items-center gap-x-2">
            <span>Every topic brings you closer</span>
            {daysRemaining !== null && daysRemaining >= 0 ? (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate('set')}
                  className="font-mono text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:underline tabular-nums cursor-pointer"
                >
                  {daysRemaining} {daysRemaining === 1 ? 'day' : 'days'} to exam
                </button>
              </>
            ) : (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate('set')}
                  className="text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
                >
                  Set exam target date
                </button>
              </>
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('log')}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[42px] sm:min-h-[44px] px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Log Session</span>
        </button>
      </div>

      {/* Primary Hero Split: Syllabus Readiness + Weekly Consistency */}
      <div className="grid lg:grid-cols-12 gap-4 items-stretch">
        <section className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 flex flex-col justify-between min-w-0">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="relative w-20 h-20 sm:w-28 sm:h-28 shrink-0 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 112 112" aria-hidden="true">
                <circle
                  cx="56"
                  cy="56"
                  r={ringRadius}
                  fill="none"
                  strokeWidth="8"
                  className="stroke-slate-100 dark:stroke-slate-800"
                />
                <circle
                  cx="56"
                  cy="56"
                  r={ringRadius}
                  fill="none"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="stroke-indigo-600 dark:stroke-indigo-500 transition-[stroke-dashoffset] duration-500"
                />
              </svg>
              <span className="absolute font-mono text-base sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 tabular-nums">
                {stats.pct}%
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400">
                WAEC & JAMB Syllabus Mastery
              </p>
              <h2 className="font-display text-base sm:text-xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5 sm:mt-1 tabular-nums leading-snug">
                {stats.completed} of {stats.total} topics completed
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 sm:mt-2">
                {stats.remaining} remaining across 12 subjects
                {stats.revision > 0 && ` · ${stats.revision} revision`}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">Total Topics</p>
              <p className="font-mono text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5 tabular-nums">
                {stats.total}
              </p>
            </div>
            <div>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">Completed</p>
              <p className="font-mono text-lg sm:text-xl font-semibold text-emerald-700 dark:text-emerald-400 mt-0.5 tabular-nums">
                {stats.completed}
              </p>
            </div>
            <div>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">Studying</p>
              <p className="font-mono text-lg sm:text-xl font-semibold text-sky-700 dark:text-sky-400 mt-0.5 tabular-nums">
                {stats.studying}
              </p>
            </div>
            <div>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">Revision</p>
              <p className="font-mono text-lg sm:text-xl font-semibold text-amber-700 dark:text-amber-400 mt-0.5 tabular-nums">
                {stats.revision}
              </p>
            </div>
          </div>

          {resumeLesson && (
            <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    {isResumingRecent ? 'Continue reading' : 'Next lesson'} · All 12 subjects ({totalQuizzedCount}/{allLessonTopics.length} quizzed)
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 truncate mt-0.5">
                    {SUBJECTS[resumeLesson.subIndex].shortName} · SS{resumeLesson.ssLevel} · {resumeLesson.name}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLesson(resumeLesson.id)}
                  className="min-h-[36px] px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{isResumingRecent ? 'Resume' : 'Study'}</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('cbt')}
                  className="min-h-[38px] px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] hover:border-indigo-400 text-left flex items-center justify-between gap-1.5 transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-800 dark:text-slate-200 truncate">
                    <Timer className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span className="truncate">CBT</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums shrink-0 hidden sm:inline">
                    {latestCbt ? `${Math.round((latestCbt.score / Math.max(1, latestCbt.total)) * 100)}%` : 'Go'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('rev')}
                  className="min-h-[38px] px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] hover:border-amber-400 text-left flex items-center justify-between gap-1.5 transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-800 dark:text-slate-200 truncate">
                    <RotateCcw className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                    <span className="truncate">Weak</span>
                  </span>
                  <span
                    className={`font-mono text-[11px] tabular-nums shrink-0 ${
                      weakQuestionCount > 0
                        ? 'text-amber-700 dark:text-amber-400 font-semibold'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {weakQuestionCount}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('lib')}
                  className="min-h-[38px] px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] hover:border-sky-400 text-left flex items-center justify-between gap-1.5 transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-800 dark:text-slate-200 truncate">
                    <Library className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
                    <span className="truncate">Library</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums shrink-0 hidden sm:inline">
                    {savedRefCount > 0 ? savedRefCount : 'Ref'}
                  </span>
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 flex flex-col justify-between min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                7-Day Study Activity
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                {Math.floor(weekTotalMinutes / 60)}h {weekTotalMinutes % 60}m logged this week
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-mono text-sm font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">
                {activeDay.minutes}m
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{activeDay.fullLabel}</p>
            </div>
          </div>

          <div className="mt-5 flex items-end gap-2 h-24 sm:h-32">
            {last7Days.map((day) => {
              const heightPct = day.minutes > 0 ? Math.max(10, (day.minutes / maxDayMinutes) * 100) : 6;
              const isSelected = activeDay.date === day.date;
              return (
                <button
                  key={day.date}
                  type="button"
                  onMouseEnter={() => setHoveredDay(day.date)}
                  onFocus={() => setHoveredDay(day.date)}
                  onClick={() => setHoveredDay(day.date)}
                  aria-label={`${day.fullLabel}: ${day.minutes} minutes`}
                  className="flex-1 h-full flex flex-col items-center justify-end gap-1.5 group cursor-pointer"
                >
                  <div className="w-full flex-1 flex items-end">
                    <div
                      className={`w-full rounded-md transition-colors ${
                        day.minutes > 0
                          ? isSelected
                            ? 'bg-indigo-700 dark:bg-indigo-400'
                            : 'bg-indigo-500/80 dark:bg-indigo-500/70 group-hover:bg-indigo-600'
                          : 'bg-slate-100 dark:bg-slate-800/80'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span
                    className={`text-[11px] font-mono tabular-nums ${
                      isSelected
                        ? 'text-slate-900 dark:text-slate-100 font-semibold'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {day.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Subject Mastery Grid */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 min-w-0">
        <div className="flex items-center justify-between gap-4 mb-4 sm:mb-5">
          <div className="min-w-0">
            <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
              Subjects Progress
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Tap any subject to review SS1–SS3 topics
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('subs')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open all</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5 sm:gap-y-4">
          {SUBJECTS.map((subject) => {
            const topics = subject.ss.flat();
            const doneCount = topics.filter((t) => getStatus(t.id) === 3).length;
            const subjectPct = topics.length ? Math.round((doneCount / topics.length) * 100) : 0;

            return (
              <button
                key={subject.index}
                type="button"
                onClick={() => onOpenSubject(subject.index)}
                className="group text-left py-2 sm:px-3 sm:-mx-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
              >
                <div className="flex items-baseline justify-between gap-2 mb-1.5">
                  <span className="text-[13px] sm:text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 truncate transition-colors">
                    {subject.shortName}
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
                    {doneCount}/{topics.length} · {subjectPct}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-[width] duration-500 ${
                      subjectPct === 100
                        ? 'bg-emerald-600 dark:bg-emerald-500'
                        : 'bg-indigo-600 dark:bg-indigo-500'
                    }`}
                    style={{ width: `${subjectPct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recent Activity & Upcoming Plan */}
      <div className="grid md:grid-cols-2 gap-4">
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 min-w-0">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Recently Studied
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('log')}
              className="text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:underline whitespace-nowrap cursor-pointer"
            >
              View log
            </button>
          </div>

          {state.log.length > 0 ? (
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {state.log.slice(0, 4).map((entry) => {
                const topic = TOPIC_MAP[entry.t];
                return (
                  <div
                    key={entry.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                        {topic?.name ?? 'Topic'}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                        {topic ? SUBJECTS[topic.subIndex].shortName : 'Subject'} · {entry.d}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-xs font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                        {entry.m}m
                      </span>
                      {topic && (
                        <button
                          type="button"
                          onClick={() => onQuickLogTopic(topic.id)}
                          aria-label={`Log another session for ${topic.name}`}
                          className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-indigo-700 dark:hover:text-indigo-300 hover:border-indigo-300 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-8 text-center">
              <Clock className="w-6 h-6 mx-auto text-slate-300 dark:text-slate-600 mb-2" />
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                No sessions logged yet
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Record your first study session to build momentum.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('log')}
                className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Log First Session
              </button>
            </div>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 min-w-0">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Upcoming Sessions
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('plan')}
              className="text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:underline whitespace-nowrap cursor-pointer"
            >
              Open planner
            </button>
          </div>

          {upcomingSessions.length > 0 ? (
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {upcomingSessions.map((item) => {
                const topic = TOPIC_MAP[item.t];
                return (
                  <div
                    key={item.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                        {topic?.name ?? 'Topic'}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                        {topic ? SUBJECTS[topic.subIndex].shortName : 'Subject'} · {item.d} · {item.h}
                      </p>
                    </div>
                    {topic && (
                      <button
                        type="button"
                        onClick={() => onQuickLogTopic(topic.id)}
                        className="px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-700 dark:hover:text-indigo-300 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Start
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-8 text-center">
              <Calendar className="w-6 h-6 mx-auto text-slate-300 dark:text-slate-600 mb-2" />
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                No upcoming sessions
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Schedule topics ahead so you stay consistent each day.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('plan')}
                className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Plan a Session
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
