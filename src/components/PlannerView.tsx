import React, { useMemo, useState } from 'react';
import { Calendar, Check, Plus, Trash2 } from 'lucide-react';
import { formatTopicLabel, TopicStatus } from '../data/syllabus';
import { getOffsetDateISO, getTodayISO, StudyPlanEntry } from '../hooks/useAppState';
import { TopicPicker } from './TopicPicker';

interface PlannerViewProps {
  plan: StudyPlanEntry[];
  getStatus: (topicId: string) => TopicStatus;
  onAddPlan: (topicId: string, date: string, time: string) => void;
  onDeletePlan: (id: number) => void;
  onCompletePlanToLog: (entry: StudyPlanEntry) => void;
}

export const PlannerView: React.FC<PlannerViewProps> = ({
  plan,
  getStatus,
  onAddPlan,
  onDeletePlan,
  onCompletePlanToLog,
}) => {
  const todayISO = getTodayISO();
  const tomorrowISO = getOffsetDateISO(1);

  const [topicId, setTopicId] = useState('');
  const [date, setDate] = useState(todayISO);
  const [time, setTime] = useState('16:00');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicId) return;
    onAddPlan(topicId, date, time);
    setTopicId('');
  };

  const { upcoming, past } = useMemo(() => {
    const up: StudyPlanEntry[] = [];
    const old: StudyPlanEntry[] = [];
    for (const item of plan) {
      if (item.d >= todayISO) up.push(item);
      else old.push(item);
    }
    return { upcoming: up, past: old };
  }, [plan, todayISO]);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="font-display text-xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          Study Planner
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 sm:mt-1">
          Schedule upcoming study blocks to stay ahead of the syllabus.
        </p>
      </div>

      {/* Add Planned Session */}
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 space-y-4 min-w-0"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
            Schedule Session
          </h2>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setDate(todayISO)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                date === todayISO
                  ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => setDate(tomorrowISO)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                date === tomorrowISO
                  ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              Tomorrow
            </button>
          </div>
        </div>

        <TopicPicker value={topicId} onChange={setTopicId} getStatus={getStatus} />

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
          <div className="min-w-0">
            <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1.5">
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full min-w-0 min-h-[42px] sm:min-h-[44px] rounded-lg border border-slate-200 dark:border-slate-700/90 bg-white dark:bg-[#0D1017] px-2.5 sm:px-3 text-xs sm:text-sm text-slate-900 dark:text-slate-100 tabular-nums focus:outline-none focus:border-indigo-600"
            />
          </div>

          <div className="min-w-0">
            <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1.5">
              Time
            </label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full min-w-0 min-h-[42px] sm:min-h-[44px] rounded-lg border border-slate-200 dark:border-slate-700/90 bg-white dark:bg-[#0D1017] px-2.5 sm:px-3 text-xs sm:text-sm text-slate-900 dark:text-slate-100 tabular-nums focus:outline-none focus:border-indigo-600"
            />
          </div>

          <div className="col-span-2 sm:col-span-1 flex items-end">
            <button
              type="submit"
              disabled={!topicId}
              className="w-full min-h-[42px] sm:min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-700 hover:bg-indigo-600 disabled:opacity-40 disabled:pointer-events-none text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add to Plan</span>
            </button>
          </div>
        </div>
      </form>

      {/* Upcoming List */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 min-w-0">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            Upcoming Schedule
          </h2>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {upcoming.length} planned
          </span>
        </div>

        {upcoming.length > 0 ? (
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {upcoming.map((entry) => (
              <div
                key={entry.id}
                className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3 min-h-[54px]"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                    {formatTopicLabel(entry.t)}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                    {entry.d === todayISO ? 'Today' : entry.d === tomorrowISO ? 'Tomorrow' : entry.d} · {entry.h}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onCompletePlanToLog(entry)}
                    className="min-h-[36px] px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-500/25 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Log</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeletePlan(entry.id)}
                    aria-label="Remove planned session"
                    className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-10 text-center">
            <Calendar className="w-6 h-6 mx-auto text-slate-300 dark:text-slate-600 mb-2" />
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              No upcoming sessions scheduled
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Select a topic and time above to build your study timetable.
            </p>
          </div>
        )}
      </section>

      {/* Past / Missed Sessions */}
      {past.length > 0 && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Past Sessions
            </h2>
            <span className="font-mono text-xs text-rose-600 dark:text-rose-400 tabular-nums">
              {past.length} overdue
            </span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {past.map((entry) => (
              <div
                key={entry.id}
                className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3 min-h-[54px]"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                    {formatTopicLabel(entry.t)}
                  </p>
                  <p className="text-xs text-rose-600 dark:text-rose-400 mt-0.5 tabular-nums">
                    {entry.d} · {entry.h} · Past due
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onCompletePlanToLog(entry)}
                    className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                  >
                    Log Now
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeletePlan(entry.id)}
                    aria-label="Delete overdue session"
                    className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
