import { useEffect, useState } from 'react';
import { TopicStatus } from '../data/syllabus';

export interface StudyLogEntry {
  id: number;
  t: string; // topicId
  m: number; // minutes
  d: string; // YYYY-MM-DD
  note?: string;
}

export interface StudyPlanEntry {
  id: number;
  t: string; // topicId
  d: string; // YYYY-MM-DD
  h: string; // HH:mm
}

export interface AppState {
  theme: 'light' | 'dark';
  st: Record<string, TopicStatus>;
  log: StudyLogEntry[];
  plan: StudyPlanEntry[];
  exam: string;
}

const STORAGE_KEY = 'ascend27';

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getOffsetDateISO(daysOffset: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getInitialState(): AppState {
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;

  const fallback: AppState = {
    theme: prefersDark ? 'dark' : 'light',
    st: {},
    log: [],
    plan: [],
    exam: '',
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      theme: parsed.theme === 'dark' || parsed.theme === 'light' ? parsed.theme : fallback.theme,
      st: parsed.st && typeof parsed.st === 'object' ? parsed.st : {},
      log: Array.isArray(parsed.log) ? parsed.log : [],
      plan: Array.isArray(parsed.plan) ? parsed.plan : [],
      exam: typeof parsed.exam === 'string' ? parsed.exam : '',
    };
  } catch {
    return fallback;
  }
}

export function useAppState() {
  const [state, setState] = useState<AppState>(getInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage quota or private mode fallback
    }
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state]);

  const updateState = (patch: Partial<AppState>) => {
    setState((prev) => ({ ...prev, ...patch }));
  };

  const getStatus = (topicId: string): TopicStatus => state.st[topicId] ?? 0;

  const setTopicStatus = (topicId: string, status: TopicStatus) => {
    setState((prev) => ({
      ...prev,
      st: { ...prev.st, [topicId]: status },
    }));
  };

  const addLogEntry = (topicId: string, minutes: number, note = '', date = getTodayISO()) => {
    if (!topicId) return;
    setState((prev) => {
      const currentStatus = prev.st[topicId] ?? 0;
      const nextSt =
        currentStatus === 0 ? { ...prev.st, [topicId]: 1 as TopicStatus } : prev.st;
      return {
        ...prev,
        st: nextSt,
        log: [
          {
            id: Date.now(),
            t: topicId,
            m: Math.max(1, Math.round(minutes)),
            d: date,
            note: note.trim(),
          },
          ...prev.log,
        ],
      };
    });
  };

  const deleteLogEntry = (id: number) => {
    setState((prev) => ({
      ...prev,
      log: prev.log.filter((entry) => entry.id !== id),
    }));
  };

  const addPlanEntry = (topicId: string, date: string, time: string) => {
    if (!topicId || !date || !time) return;
    setState((prev) => ({
      ...prev,
      plan: [...prev.plan, { id: Date.now(), t: topicId, d: date, h: time }].sort(
        (a, b) => (a.d + a.h).localeCompare(b.d + b.h)
      ),
    }));
  };

  const deletePlanEntry = (id: number) => {
    setState((prev) => ({
      ...prev,
      plan: prev.plan.filter((entry) => entry.id !== id),
    }));
  };

  const resetAllData = () => {
    setState((prev) => ({
      theme: prev.theme,
      st: {},
      log: [],
      plan: [],
      exam: '',
    }));
  };

  const importData = (imported: Partial<AppState>) => {
    setState((prev) => ({
      theme: imported.theme === 'dark' || imported.theme === 'light' ? imported.theme : prev.theme,
      st: imported.st && typeof imported.st === 'object' ? imported.st : prev.st,
      log: Array.isArray(imported.log) ? imported.log : prev.log,
      plan: Array.isArray(imported.plan) ? imported.plan : prev.plan,
      exam: typeof imported.exam === 'string' ? imported.exam : prev.exam,
    }));
  };

  return {
    state,
    updateState,
    getStatus,
    setTopicStatus,
    addLogEntry,
    deleteLogEntry,
    addPlanEntry,
    deletePlanEntry,
    resetAllData,
    importData,
  };
}
