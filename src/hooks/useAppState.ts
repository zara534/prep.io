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

export interface QuizScoreRecord {
  best: number;
  total: number;
  last: number;
  attempts: number;
}

export interface MissedQuestionRecord {
  questionId: string;
  topicId: string;
  subIndex: number;
  wrongCount: number;
  lastWrongAt: string;
}

export interface QuizOutcomeInput {
  questionId: string;
  topicId: string;
  subIndex: number;
  correct: boolean;
}

export interface CbtSubjectBreakdown {
  score: number;
  total: number;
}

export interface CbtExamRecord {
  id: number;
  date: string;
  subjectIndices: number[];
  score: number;
  total: number;
  durationSeconds: number;
  timeUsedSeconds: number;
  bySubject: Record<number, CbtSubjectBreakdown>;
}

export interface ActiveCbtSession {
  questionIds: string[];
  answers: Record<number, number>;
  flagged: Record<number, boolean>;
  currentIndex: number;
  remainingSeconds: number;
  initialDurationSeconds: number;
  subjectIndices: number[];
  savedAt: string;
  paused: boolean;
}

export type ReaderFontSize = 'sm' | 'md' | 'lg';

export interface AppState {
  theme: 'light' | 'dark';
  st: Record<string, TopicStatus>;
  log: StudyLogEntry[];
  plan: StudyPlanEntry[];
  exam: string;
  quizScores: Record<string, QuizScoreRecord>;
  notes: Record<string, string>;
  fontSize: ReaderFontSize;
  lastLessonId: string;
  missedQuestions: Record<string, MissedQuestionRecord>;
  cbtHistory: CbtExamRecord[];
  activeCbt: ActiveCbtSession | null;
  bookmarkedRefs: string[];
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
    quizScores: {},
    notes: {},
    fontSize: 'md',
    lastLessonId: '',
    missedQuestions: {},
    cbtHistory: [],
    activeCbt: null,
    bookmarkedRefs: [],
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const rawActive = parsed.activeCbt;
    const activeCbt: ActiveCbtSession | null =
      rawActive &&
      typeof rawActive === 'object' &&
      Array.isArray(rawActive.questionIds) &&
      rawActive.questionIds.length > 0 &&
      typeof rawActive.remainingSeconds === 'number' &&
      rawActive.remainingSeconds > 0
        ? {
            questionIds: rawActive.questionIds.filter((v): v is string => typeof v === 'string'),
            answers: rawActive.answers && typeof rawActive.answers === 'object' ? rawActive.answers : {},
            flagged: rawActive.flagged && typeof rawActive.flagged === 'object' ? rawActive.flagged : {},
            currentIndex: typeof rawActive.currentIndex === 'number' ? rawActive.currentIndex : 0,
            remainingSeconds: Math.max(0, Math.floor(rawActive.remainingSeconds)),
            initialDurationSeconds:
              typeof rawActive.initialDurationSeconds === 'number'
                ? Math.max(60, Math.floor(rawActive.initialDurationSeconds))
                : Math.max(60, Math.floor(rawActive.remainingSeconds)),
            subjectIndices: Array.isArray(rawActive.subjectIndices) ? rawActive.subjectIndices : [],
            savedAt: typeof rawActive.savedAt === 'string' ? rawActive.savedAt : '',
            paused: true,
          }
        : null;
    return {
      theme: parsed.theme === 'dark' || parsed.theme === 'light' ? parsed.theme : fallback.theme,
      st: parsed.st && typeof parsed.st === 'object' ? parsed.st : {},
      log: Array.isArray(parsed.log) ? parsed.log : [],
      plan: Array.isArray(parsed.plan) ? parsed.plan : [],
      exam: typeof parsed.exam === 'string' ? parsed.exam : '',
      quizScores:
        parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      fontSize:
        parsed.fontSize === 'sm' || parsed.fontSize === 'md' || parsed.fontSize === 'lg'
          ? parsed.fontSize
          : 'md',
      lastLessonId: typeof parsed.lastLessonId === 'string' ? parsed.lastLessonId : '',
      missedQuestions:
        parsed.missedQuestions && typeof parsed.missedQuestions === 'object'
          ? parsed.missedQuestions
          : {},
      cbtHistory: Array.isArray(parsed.cbtHistory) ? parsed.cbtHistory : [],
      activeCbt,
      bookmarkedRefs: Array.isArray(parsed.bookmarkedRefs)
        ? parsed.bookmarkedRefs.filter((v): v is string => typeof v === 'string')
        : [],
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

  const setLastLesson = (topicId: string) => {
    if (!topicId) return;
    setState((prev) => ({
      ...prev,
      lastLessonId: topicId,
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

  const saveQuizResult = (topicId: string, score: number, total: number) => {
    setState((prev) => {
      const existing = prev.quizScores[topicId];
      const nextBest = existing ? Math.max(existing.best, score) : score;
      const currentStatus = prev.st[topicId] ?? 0;
      const nextSt =
        currentStatus === 0 ? { ...prev.st, [topicId]: 1 as TopicStatus } : prev.st;
      return {
        ...prev,
        st: nextSt,
        quizScores: {
          ...prev.quizScores,
          [topicId]: {
            best: nextBest,
            total,
            last: score,
            attempts: (existing?.attempts ?? 0) + 1,
          },
        },
      };
    });
  };

  const recordQuizOutcomes = (outcomes: QuizOutcomeInput[]) => {
    if (outcomes.length === 0) return;
    const today = getTodayISO();
    setState((prev) => {
      const nextMissed = { ...prev.missedQuestions };
      let changed = false;
      for (const item of outcomes) {
        if (item.correct) {
          if (nextMissed[item.questionId]) {
            delete nextMissed[item.questionId];
            changed = true;
          }
        } else {
          const existing = nextMissed[item.questionId];
          nextMissed[item.questionId] = {
            questionId: item.questionId,
            topicId: item.topicId,
            subIndex: item.subIndex,
            wrongCount: (existing?.wrongCount ?? 0) + 1,
            lastWrongAt: today,
          };
          changed = true;
        }
      }
      return changed ? { ...prev, missedQuestions: nextMissed } : prev;
    });
  };

  const clearMissedQuestion = (questionId: string) => {
    setState((prev) => {
      if (!prev.missedQuestions[questionId]) return prev;
      const nextMissed = { ...prev.missedQuestions };
      delete nextMissed[questionId];
      return { ...prev, missedQuestions: nextMissed };
    });
  };

  const clearAllMissedQuestions = (subIndexFilter?: number) => {
    setState((prev) => {
      if (subIndexFilter === undefined) {
        return { ...prev, missedQuestions: {} };
      }
      const nextMissed: Record<string, MissedQuestionRecord> = {};
      for (const [key, rec] of Object.entries(prev.missedQuestions)) {
        if (rec.subIndex !== subIndexFilter) {
          nextMissed[key] = rec;
        }
      }
      return { ...prev, missedQuestions: nextMissed };
    });
  };

  const saveCbtResult = (record: Omit<CbtExamRecord, 'id' | 'date'>) => {
    const newRecord: CbtExamRecord = {
      ...record,
      id: Date.now(),
      date: getTodayISO(),
    };
    setState((prev) => ({
      ...prev,
      cbtHistory: [newRecord, ...prev.cbtHistory].slice(0, 20),
    }));
  };

  const saveActiveCbt = (session: ActiveCbtSession | null) => {
    setState((prev) => ({
      ...prev,
      activeCbt: session,
    }));
  };

  const toggleBookmarkRef = (refId: string) => {
    if (!refId) return;
    setState((prev) => {
      const exists = prev.bookmarkedRefs.includes(refId);
      return {
        ...prev,
        bookmarkedRefs: exists
          ? prev.bookmarkedRefs.filter((id) => id !== refId)
          : [refId, ...prev.bookmarkedRefs],
      };
    });
  };

  const saveTopicNote = (topicId: string, note: string) => {
    setState((prev) => {
      const nextNotes = { ...prev.notes };
      if (note.trim()) {
        nextNotes[topicId] = note;
      } else {
        delete nextNotes[topicId];
      }
      return { ...prev, notes: nextNotes };
    });
  };

  const resetAllData = () => {
    setState((prev) => ({
      theme: prev.theme,
      st: {},
      log: [],
      plan: [],
      exam: '',
      quizScores: {},
      notes: {},
      fontSize: prev.fontSize,
      lastLessonId: '',
      missedQuestions: {},
      cbtHistory: [],
      activeCbt: null,
      bookmarkedRefs: [],
    }));
  };

  const importData = (imported: Partial<AppState>) => {
    setState((prev) => ({
      theme: imported.theme === 'dark' || imported.theme === 'light' ? imported.theme : prev.theme,
      st: imported.st && typeof imported.st === 'object' ? imported.st : prev.st,
      log: Array.isArray(imported.log) ? imported.log : prev.log,
      plan: Array.isArray(imported.plan) ? imported.plan : prev.plan,
      exam: typeof imported.exam === 'string' ? imported.exam : prev.exam,
      quizScores:
        imported.quizScores && typeof imported.quizScores === 'object'
          ? imported.quizScores
          : prev.quizScores,
      notes: imported.notes && typeof imported.notes === 'object' ? imported.notes : prev.notes,
      fontSize:
        imported.fontSize === 'sm' || imported.fontSize === 'md' || imported.fontSize === 'lg'
          ? imported.fontSize
          : prev.fontSize,
      lastLessonId:
        typeof imported.lastLessonId === 'string' ? imported.lastLessonId : prev.lastLessonId,
      missedQuestions:
        imported.missedQuestions && typeof imported.missedQuestions === 'object'
          ? imported.missedQuestions
          : prev.missedQuestions,
      cbtHistory: Array.isArray(imported.cbtHistory) ? imported.cbtHistory : prev.cbtHistory,
      activeCbt: imported.activeCbt === undefined ? prev.activeCbt : imported.activeCbt,
      bookmarkedRefs: Array.isArray(imported.bookmarkedRefs)
        ? imported.bookmarkedRefs.filter((v): v is string => typeof v === 'string')
        : prev.bookmarkedRefs,
    }));
  };

  return {
    state,
    updateState,
    getStatus,
    setTopicStatus,
    setLastLesson,
    addLogEntry,
    deleteLogEntry,
    addPlanEntry,
    deletePlanEntry,
    saveQuizResult,
    recordQuizOutcomes,
    clearMissedQuestion,
    clearAllMissedQuestions,
    saveCbtResult,
    saveActiveCbt,
    toggleBookmarkRef,
    saveTopicNote,
    resetAllData,
    importData,
  };
}
