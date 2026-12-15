import React, { useMemo, useState } from 'react';
import { Clock, Pause, Play, Plus, RotateCcw, Square, Trash2 } from 'lucide-react';
import { formatTopicLabel, TopicStatus } from '../data/syllabus';
import { getOffsetDateISO, getTodayISO, StudyLogEntry } from '../hooks/useAppState';
import { TopicPicker } from './TopicPicker';

export interface FocusTimerState {
  topicId: string;
  running: boolean;
  elapsedSeconds: number;
  targetMinutes: number; // 0 = stopwatch
}

interface LogViewProps {
  log: StudyLogEntry[];
  preselectedTopicId: string;
  onClearPreselected: () => void;
  getStatus: (topicId: string) => TopicStatus;
  onAddLog: (topicId: string, minutes: number, note?: string) => void;
  onDeleteLog: (id: number) => void;
  timer: FocusTimerState;
  setTimer: React.Dispatch<React.SetStateAction<FocusTimerState>>;
}

function formatDuration(totalMinutes: number): string {
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return `${hrs}h ${mins}m`;
}

function formatClock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const LogView: React.FC<LogViewProps> = ({
  log,
  preselectedTopicId,
  onClearPreselected,
  getStatus,
  onAddLog,
  onDeleteLog,
  timer,
  setTimer,
}) => {
  const [mode, setMode] = useState<'manual' | 'timer'>(
    timer.running || timer.elapsedSeconds > 0 ? 'timer' : 'manual'
  );
  const [topicId, setTopicId] = useState(preselectedTopicId || timer.topicId || '');
  const [minutes, setMinutes] = useState<number>(30);
  const [note, setNote] = useState('');

  React.useEffect(() => {
    if (preselectedTopicId) {
      setTopicId(preselectedTopicId);
      setTimer((prev) => ({ ...prev, topicId: preselectedTopicId }));
      onClearPreselected();
    }
  }, [preselectedTopicId, onClearPreselected, setTimer]);

  const todayISO = getTodayISO();
  const weekCutoff = getOffsetDateISO(-6);

  const summary = useMemo(() => {
    const totalMins = log.reduce((sum, item) => sum + item.m, 0);
    const todayMins = log
      .filter((item) => item.d === todayISO)
      .reduce((sum, item) => sum + item.m, 0);
    const weekMins = log
      .filter((item) => item.d >= weekCutoff)
      .reduce((sum, item) => sum + item.m, 0);
    return { totalMins, todayMins, weekMins, count: log.length };
  }, [log, todayISO, weekCutoff]);

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicId) return;
    onAddLog(topicId, minutes || 15, note);
    setNote('');
  };

  const handleFinishTimer = () => {
    const activeTopic = timer.topicId || topicId;
    if (!activeTopic) return;
    const mins = Math.max(1, Math.round(timer.elapsedSeconds / 60));
    onAddLog(activeTopic, mins, note || 'Focus session');
    setTimer((prev) => ({ ...prev, running: false, elapsedSeconds: 0 }));
    setNote('');
  };

  const displaySeconds =
    timer.targetMinutes > 0
      ? Math.max(0, timer.targetMinutes * 60 - timer.elapsedSeconds)
      : timer.elapsedSeconds;

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="font-display text-xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          Study Log
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 sm:mt-1">
          Record your study hours or run a live focus session.
        </p>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3.5 sm:p-4">
          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">Total Time</p>
          <p className="font-mono text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5 sm:mt-1 tabular-nums">
            {formatDuration(summary.totalMins)}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3.5 sm:p-4">
          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">This Week</p>
          <p className="font-mono text-lg sm:text-xl font-semibold text-indigo-700 dark:text-indigo-300 mt-0.5 sm:mt-1 tabular-nums">
            {formatDuration(summary.weekMins)}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3.5 sm:p-4">
          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">Today</p>
          <p className="font-mono text-lg sm:text-xl font-semibold text-emerald-700 dark:text-emerald-400 mt-0.5 sm:mt-1 tabular-nums">
            {formatDuration(summary.todayMins)}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3.5 sm:p-4">
          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">Sessions</p>
          <p className="font-mono text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5 sm:mt-1 tabular-nums">
            {summary.count}
          </p>
        </div>
      </div>

      {/* Log / Focus Timer Panel */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 space-y-4 sm:space-y-5 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
            {mode === 'manual' ? 'Record Session' : 'Focus Timer'}
          </h2>

          <div className="inline-flex p-1 rounded-lg bg-slate-100 dark:bg-[#090B10]">
            <button
              type="button"
              onClick={() => setMode('manual')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                mode === 'manual'
                  ? 'bg-white dark:bg-[#1A1F2B] text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Quick Log
            </button>
            <button
              type="button"
              onClick={() => setMode('timer')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                mode === 'timer'
                  ? 'bg-white dark:bg-[#1A1F2B] text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Focus Timer
            </button>
          </div>
        </div>

        <TopicPicker
          value={topicId}
          onChange={(id) => {
            setTopicId(id);
            setTimer((prev) => ({ ...prev, topicId: id }));
          }}
          getStatus={getStatus}
        />

        {mode === 'manual' ? (
          <form onSubmit={handleManualSubmit} className="space-y-3.5 sm:space-y-4">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {[15, 30, 45, 60, 90].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setMinutes(preset)}
                  className={`min-h-[34px] sm:min-h-[36px] px-3 py-1 rounded-lg text-xs font-mono font-medium border transition-colors cursor-pointer ${
                    minutes === preset
                      ? 'bg-indigo-700 border-indigo-700 text-white'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {preset}m
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                  Minutes
                </label>
                <input
                  type="number"
                  min={1}
                  max={600}
                  value={minutes}
                  onChange={(e) => setMinutes(Math.max(1, Number(e.target.value) || 0))}
                  className="w-full min-h-[42px] sm:min-h-[44px] rounded-lg border border-slate-200 dark:border-slate-700/90 bg-white dark:bg-[#0D1017] px-3 text-sm font-mono tabular-nums text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                  Notes (optional)
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Solved 20 WAEC past questions"
                  className="w-full min-h-[42px] sm:min-h-[44px] rounded-lg border border-slate-200 dark:border-slate-700/90 bg-white dark:bg-[#0D1017] px-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={!topicId}
                  className="w-full min-h-[42px] sm:min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-700 hover:bg-indigo-600 disabled:opacity-40 disabled:pointer-events-none text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Save Log</span>
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="pt-1 space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-3xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 tabular-nums">
                  {formatClock(displaySeconds)}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                  {timer.targetMinutes > 0
                    ? `${timer.targetMinutes} min countdown`
                    : 'Stopwatch mode'}
                  {timer.elapsedSeconds > 0 && ` · ${Math.floor(timer.elapsedSeconds / 60)}m elapsed`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {[25, 45, 60, 0].map((target) => (
                  <button
                    key={target}
                    type="button"
                    disabled={timer.running}
                    onClick={() =>
                      setTimer((prev) => ({
                        ...prev,
                        targetMinutes: target,
                        elapsedSeconds: 0,
                      }))
                    }
                    className={`min-h-[34px] px-2.5 py-1 rounded-md text-xs font-medium border transition-colors disabled:opacity-50 cursor-pointer ${
                      timer.targetMinutes === target
                        ? 'bg-slate-900 text-white border-slate-900 dark:bg-slate-100 dark:text-slate-900 dark:border-slate-100'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {target === 0 ? 'Stopwatch' : `${target}m`}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() =>
                  setTimer((prev) => ({
                    ...prev,
                    topicId: prev.topicId || topicId,
                    running: !prev.running,
                  }))
                }
                className="min-h-[42px] sm:min-h-[44px] px-5 py-2.5 rounded-lg bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                {timer.running ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>{timer.elapsedSeconds > 0 ? 'Resume' : 'Start Focus'}</span>
                  </>
                )}
              </button>

              {timer.elapsedSeconds >= 10 && (
                <button
                  type="button"
                  disabled={!topicId && !timer.topicId}
                  onClick={handleFinishTimer}
                  className="min-h-[42px] sm:min-h-[44px] px-4 py-2.5 rounded-lg border border-emerald-600/40 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-500/25 disabled:opacity-40 text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>Finish & Save</span>
                </button>
              )}

              {timer.elapsedSeconds > 0 && !timer.running && (
                <button
                  type="button"
                  onClick={() => setTimer((prev) => ({ ...prev, elapsedSeconds: 0 }))}
                  aria-label="Reset timer"
                  className="min-w-[42px] min-h-[42px] sm:min-w-[44px] sm:min-h-[44px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Session History */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 min-w-0">
        <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Session History
        </h2>

        {log.length > 0 ? (
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {log.map((entry) => (
              <div
                key={entry.id}
                className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3 min-h-[54px]"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                    {formatTopicLabel(entry.t)}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums truncate">
                    {entry.d} · {entry.m} min{entry.note ? ` · ${entry.note}` : ''}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onDeleteLog(entry.id)}
                  aria-label="Delete log entry"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-10 text-center">
            <Clock className="w-6 h-6 mx-auto text-slate-300 dark:text-slate-600 mb-2" />
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Your study log is empty
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Every recorded session updates your weekly activity chart automatically.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
