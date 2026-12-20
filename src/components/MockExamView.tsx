import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  Flag,
  LayoutGrid,
  Pause,
  Play,
  RotateCcw,
  Timer,
  Trash2,
  XCircle,
} from 'lucide-react';
import { CbtCalculator } from './CbtCalculator';
import { SUBJECTS } from '../data/syllabus';
import {
  buildCbtExamQuestions,
  getQuestionById,
  getSubjectQuestionCount,
  MixedQuizItem,
} from '../data/lessons';
import {
  ActiveCbtSession,
  CbtExamRecord,
  CbtSubjectBreakdown,
  QuizOutcomeInput,
} from '../hooks/useAppState';

interface MockExamViewProps {
  cbtHistory: CbtExamRecord[];
  activeCbt: ActiveCbtSession | null;
  onSaveActiveCbt: (session: ActiveCbtSession | null) => void;
  onSaveCbtResult: (record: Omit<CbtExamRecord, 'id' | 'date'>) => void;
  onRecordQuizOutcomes: (outcomes: QuizOutcomeInput[]) => void;
  onOpenLesson: (topicId: string) => void;
  onLogStudySession: (topicId: string, minutes: number, note: string) => void;
}

type ExamPhase = 'setup' | 'live' | 'result';
type ReviewFilter = 'all' | 'missed' | 'flagged';

const EXAM_PRESETS: { label: string; indices: number[] }[] = [
  { label: 'Science (Eng, Math, Phys, Chem)', indices: [4, 3, 2, 1] },
  { label: 'Medical (Eng, Bio, Chem, Phys)', indices: [4, 0, 1, 2] },
  { label: 'Arts & Social (Eng, Econ, CRS, Civic)', indices: [4, 5, 6, 10] },
  { label: 'Agri & Tech (Eng, Bio, Agric, Digital)', indices: [4, 0, 8, 11] },
];

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const MockExamView: React.FC<MockExamViewProps> = ({
  cbtHistory,
  activeCbt,
  onSaveActiveCbt,
  onSaveCbtResult,
  onRecordQuizOutcomes,
  onOpenLesson,
  onLogStudySession,
}) => {
  const [phase, setPhase] = useState<ExamPhase>('setup');

  // Setup configuration
  const [selectedSubjects, setSelectedSubjects] = useState<number[]>([4, 3, 2, 1]);
  const [perSubjectCount, setPerSubjectCount] = useState<number>(10);
  const [ssFilter, setSsFilter] = useState<0 | 1 | 2 | 3>(0);
  const [durationMinutes, setDurationMinutes] = useState<number>(30);

  // Live exam state
  const [questions, setQuestions] = useState<MixedQuizItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [initialDurationSeconds, setInitialDurationSeconds] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [showGridMobile, setShowGridMobile] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const [gridScope, setGridScope] = useState<'subject' | 'all'>('subject');
  const [jambScale, setJambScale] = useState(true);

  // Result state
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [timeUsedSeconds, setTimeUsedSeconds] = useState(0);
  const [loggedRun, setLoggedRun] = useState(false);
  const [autoSubmitted, setAutoSubmitted] = useState(false);

  // Always hold latest live snapshot for safe save/pause on unmount or tab hide
  const liveSnapshotRef = useRef<{
    phase: ExamPhase;
    questions: MixedQuizItem[];
    answers: Record<number, number>;
    flagged: Record<number, boolean>;
    currentIndex: number;
    remainingSeconds: number;
    initialDurationSeconds: number;
  }>({
    phase,
    questions,
    answers,
    flagged,
    currentIndex,
    remainingSeconds,
    initialDurationSeconds,
  });

  liveSnapshotRef.current = {
    phase,
    questions,
    answers,
    flagged,
    currentIndex,
    remainingSeconds,
    initialDurationSeconds,
  };

  const buildSnapshot = (paused: boolean): ActiveCbtSession | null => {
    const snap = liveSnapshotRef.current;
    if (snap.phase !== 'live' || snap.questions.length === 0 || snap.remainingSeconds <= 0) {
      return null;
    }
    return {
      questionIds: snap.questions.map((q) => q.id),
      answers: snap.answers,
      flagged: snap.flagged,
      currentIndex: snap.currentIndex,
      remainingSeconds: snap.remainingSeconds,
      initialDurationSeconds: snap.initialDurationSeconds,
      subjectIndices: Array.from(new Set(snap.questions.map((q) => q.subIndex))),
      savedAt: new Date().toISOString(),
      paused,
    };
  };

  const saveActiveCbtRef = useRef(onSaveActiveCbt);
  saveActiveCbtRef.current = onSaveActiveCbt;

  const pausedQuestionsPreview = useMemo(() => {
    if (!activeCbt || activeCbt.questionIds.length === 0 || activeCbt.remainingSeconds <= 0) {
      return null;
    }
    const restored = activeCbt.questionIds
      .map((id) => getQuestionById(id))
      .filter((q): q is MixedQuizItem => Boolean(q));
    if (restored.length === 0) return null;
    const answeredCount = Object.keys(activeCbt.answers).filter((k) => Number(k) < restored.length).length;
    const subjectIndices =
      activeCbt.subjectIndices.length > 0
        ? activeCbt.subjectIndices
        : Array.from(new Set(restored.map((q) => q.subIndex)));
    return {
      restored,
      answeredCount,
      subjectIndices,
      remainingSeconds: activeCbt.remainingSeconds,
      initialDurationSeconds: activeCbt.initialDurationSeconds,
      currentIndex: Math.min(Math.max(0, activeCbt.currentIndex), restored.length - 1),
      answers: activeCbt.answers,
      flagged: activeCbt.flagged,
    };
  }, [activeCbt]);

  const estimatedTotal = useMemo(
    () =>
      selectedSubjects.reduce(
        (sum, subIdx) => sum + Math.min(perSubjectCount, getSubjectQuestionCount(subIdx, ssFilter)),
        0
      ),
    [selectedSubjects, perSubjectCount, ssFilter]
  );

  const toggleSubject = (subIdx: number) => {
    setSelectedSubjects((prev) => {
      if (prev.includes(subIdx)) {
        return prev.length > 1 ? prev.filter((id) => id !== subIdx) : prev;
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), subIdx];
      }
      return [...prev, subIdx];
    });
  };

  const applyPreset = (indices: number[]) => {
    setSelectedSubjects(indices);
    const total = indices.reduce(
      (sum, subIdx) => sum + Math.min(perSubjectCount, getSubjectQuestionCount(subIdx, ssFilter)),
      0
    );
    const suggestedMins = Math.max(10, Math.round((total * 45) / 60 / 5) * 5);
    setDurationMinutes(suggestedMins);
  };

  const finalizeExam = (wasAutoSubmit: boolean, forcedRemaining?: number) => {
    const rem = forcedRemaining ?? remainingSeconds;
    const used = Math.max(1, initialDurationSeconds - rem);
    const bySubject: Record<number, CbtSubjectBreakdown> = {};
    let totalScore = 0;

    const outcomes: QuizOutcomeInput[] = [];
    questions.forEach((q, idx) => {
      const picked = answers[idx];
      const isCorrect = picked === q.correctIndex;
      if (isCorrect) totalScore += 1;
      const entry = bySubject[q.subIndex] ?? { score: 0, total: 0 };
      entry.total += 1;
      if (isCorrect) entry.score += 1;
      bySubject[q.subIndex] = entry;
      outcomes.push({
        questionId: q.id,
        topicId: q.topicId,
        subIndex: q.subIndex,
        correct: isCorrect,
      });
    });

    onRecordQuizOutcomes(outcomes);
    onSaveCbtResult({
      subjectIndices: Array.from(new Set(questions.map((q) => q.subIndex))),
      score: totalScore,
      total: questions.length,
      durationSeconds: initialDurationSeconds,
      timeUsedSeconds: used,
      bySubject,
    });
    onSaveActiveCbt(null);

    setTimeUsedSeconds(used);
    setAutoSubmitted(wasAutoSubmit);
    setIsPaused(false);
    setShowSubmitConfirm(false);
    setShowGridMobile(false);
    setShowCalculator(false);
    setReviewFilter('all');
    setLoggedRun(false);
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startExam = (customPool?: MixedQuizItem[], customMinutes?: number) => {
    const pool = customPool ?? buildCbtExamQuestions(selectedSubjects, perSubjectCount, ssFilter);
    if (pool.length === 0) return;
    const mins = customMinutes ?? durationMinutes;
    const secs = Math.max(60, mins * 60);
    setQuestions(pool);
    setCurrentIndex(0);
    setAnswers({});
    setFlagged({});
    setInitialDurationSeconds(secs);
    setRemainingSeconds(secs);
    setIsPaused(false);
    setShowSubmitConfirm(false);
    setShowGridMobile(false);
    setShowCalculator(false);
    setAutoSubmitted(false);
    setLoggedRun(false);
    setPhase('live');
    onSaveActiveCbt({
      questionIds: pool.map((q) => q.id),
      answers: {},
      flagged: {},
      currentIndex: 0,
      remainingSeconds: secs,
      initialDurationSeconds: secs,
      subjectIndices: Array.from(new Set(pool.map((q) => q.subIndex))),
      savedAt: new Date().toISOString(),
      paused: false,
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const resumeSavedExam = () => {
    if (!pausedQuestionsPreview) return;
    setQuestions(pausedQuestionsPreview.restored);
    setCurrentIndex(pausedQuestionsPreview.currentIndex);
    setAnswers(pausedQuestionsPreview.answers);
    setFlagged(pausedQuestionsPreview.flagged);
    setInitialDurationSeconds(pausedQuestionsPreview.initialDurationSeconds);
    setRemainingSeconds(pausedQuestionsPreview.remainingSeconds);
    setIsPaused(false);
    setShowSubmitConfirm(false);
    setShowGridMobile(false);
    setAutoSubmitted(false);
    setLoggedRun(false);
    setPhase('live');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const pauseAndExitToSetup = () => {
    const snap = buildSnapshot(true);
    if (snap) {
      onSaveActiveCbt(snap);
    }
    setIsPaused(true);
    setShowSubmitConfirm(false);
    setShowGridMobile(false);
    setShowCalculator(false);
    setPhase('setup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const togglePause = () => {
    setIsPaused((prev) => {
      const next = !prev;
      const snap = buildSnapshot(next);
      if (snap) onSaveActiveCbt(snap);
      return next;
    });
  };

  // Persist snapshot continuously while in live phase so unexpected exits keep progress
  useEffect(() => {
    if (phase !== 'live' || questions.length === 0 || remainingSeconds <= 0) return;
    saveActiveCbtRef.current({
      questionIds: questions.map((q) => q.id),
      answers,
      flagged,
      currentIndex,
      remainingSeconds,
      initialDurationSeconds,
      subjectIndices: Array.from(new Set(questions.map((q) => q.subIndex))),
      savedAt: new Date().toISOString(),
      paused: isPaused,
    });
  }, [phase, questions, answers, flagged, currentIndex, remainingSeconds, initialDurationSeconds, isPaused]);

  // Auto-pause & persist when leaving the CBT screen (unmount), switching tabs, or closing browser
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && liveSnapshotRef.current.phase === 'live') {
        const snap = buildSnapshot(true);
        if (snap) saveActiveCbtRef.current(snap);
        setIsPaused(true);
      }
    };
    const handlePageHide = () => {
      if (liveSnapshotRef.current.phase === 'live') {
        const snap = buildSnapshot(true);
        if (snap) saveActiveCbtRef.current(snap);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('beforeunload', handlePageHide);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('beforeunload', handlePageHide);
      if (liveSnapshotRef.current.phase === 'live') {
        const snap = buildSnapshot(true);
        if (snap) saveActiveCbtRef.current(snap);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Live countdown timer (halts cleanly when paused or submit modal open)
  useEffect(() => {
    if (phase !== 'live' || isPaused || showSubmitConfirm) return;
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [phase, isPaused, showSubmitConfirm]);

  // Trigger clean auto-submit at 00:00
  useEffect(() => {
    if (phase === 'live' && remainingSeconds === 0 && initialDurationSeconds > 0 && questions.length > 0) {
      finalizeExam(true, 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSeconds, phase]);

  // Keyboard shortcuts during live CBT (A-D, Left/Right, F to flag)
  useEffect(() => {
    if (phase !== 'live' || isPaused || showSubmitConfirm) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      const key = e.key.toLowerCase();
      if (key === 'a' || key === 'b' || key === 'c' || key === 'd') {
        const optIdx = key.charCodeAt(0) - 97;
        setAnswers((prev) => ({ ...prev, [currentIndex]: optIdx }));
      } else if (e.key === 'ArrowRight' || key === 'n') {
        setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft' || key === 'p') {
        setCurrentIndex((i) => Math.max(0, i - 1));
      } else if (key === 'f') {
        setFlagged((prev) => ({ ...prev, [currentIndex]: !prev[currentIndex] }));
      } else if (key === 's') {
        setShowSubmitConfirm(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, isPaused, showSubmitConfirm, currentIndex, questions.length]);

  const activeSubjectGroups = useMemo(() => {
    const groups: { subIndex: number; start: number; end: number; answered: number; total: number }[] = [];
    questions.forEach((q, idx) => {
      const last = groups[groups.length - 1];
      const isAnswered = answers[idx] !== undefined;
      if (last && last.subIndex === q.subIndex) {
        last.end = idx;
        last.total += 1;
        if (isAnswered) last.answered += 1;
      } else {
        groups.push({
          subIndex: q.subIndex,
          start: idx,
          end: idx,
          answered: isAnswered ? 1 : 0,
          total: 1,
        });
      }
    });
    return groups;
  }, [questions, answers]);

  if (phase === 'setup') {
    return (
      <div className="space-y-4 sm:space-y-6">
        <div>
          <h1 className="font-display text-xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Timed CBT Mock Exam
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 sm:mt-1">
            Simulate JAMB & WAEC computer-based testing offline. Leaving mid-exam automatically pauses your timer and saves your progress.
          </p>
        </div>

        {pausedQuestionsPreview && (
          <section className="rounded-xl border border-amber-300 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-500/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300">
                <Pause className="w-4 h-4 shrink-0" />
                <span className="font-display text-sm font-semibold">Paused Mock Exam Saved</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium truncate">
                {pausedQuestionsPreview.subjectIndices
                  .map((idx) => SUBJECTS[idx]?.shortName ?? '')
                  .filter(Boolean)
                  .join(', ')}
              </p>
              <p className="font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                {pausedQuestionsPreview.answeredCount}/{pausedQuestionsPreview.restored.length} answered ·{' '}
                {formatClock(pausedQuestionsPreview.remainingSeconds)} left · Question{' '}
                {pausedQuestionsPreview.currentIndex + 1}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={resumeSavedExam}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-indigo-700 hover:bg-indigo-600 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Continue Mock</span>
              </button>
              <button
                type="button"
                onClick={() => onSaveActiveCbt(null)}
                className="min-h-[40px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#11141C] text-slate-700 dark:text-slate-200 hover:text-rose-600 dark:hover:text-rose-400 text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Discard</span>
              </button>
            </div>
          </section>
        )}

        <div className="grid lg:grid-cols-12 gap-4 sm:gap-6 items-start">
          <section className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 space-y-5 min-w-0">
            {/* Presets */}
            <div>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
                Quick Subject Combinations
              </p>
              <div className="flex flex-wrap gap-1.5">
                {EXAM_PRESETS.map((preset) => {
                  const isMatch =
                    preset.indices.length === selectedSubjects.length &&
                    preset.indices.every((idx) => selectedSubjects.includes(idx));
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => applyPreset(preset.indices)}
                      className={`min-h-[34px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                        isMatch
                          ? 'bg-indigo-700 border-indigo-700 text-white'
                          : 'bg-slate-50 dark:bg-[#0B0E14] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subject selector */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Pick 1 to 4 Subjects
                </p>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {selectedSubjects.length}/4 selected
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SUBJECTS.map((s) => {
                  const isSelected = selectedSubjects.includes(s.index);
                  const available = getSubjectQuestionCount(s.index, ssFilter);
                  return (
                    <button
                      key={s.index}
                      type="button"
                      onClick={() => toggleSubject(s.index)}
                      className={`min-h-[46px] px-3 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-500/15 text-indigo-900 dark:text-indigo-200'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1017] text-slate-700 dark:text-slate-300 hover:border-indigo-400'
                      }`}
                    >
                      <span className="text-xs font-semibold block truncate">{s.shortName}</span>
                      <span className="font-mono text-[11px] opacity-75 tabular-nums block">
                        {available} Qs pool
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Configuration controls */}
            <div className="grid sm:grid-cols-3 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Questions / Subject
                </p>
                <div className="grid grid-cols-4 gap-1">
                  {[10, 20, 30, 40].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => {
                        setPerSubjectCount(num);
                        const est = selectedSubjects.reduce(
                          (sum, idx) => sum + Math.min(num, getSubjectQuestionCount(idx, ssFilter)),
                          0
                        );
                        setDurationMinutes(Math.max(10, Math.round((est * 45) / 60 / 5) * 5));
                      }}
                      className={`min-h-[38px] rounded-lg border text-xs font-mono font-medium tabular-nums cursor-pointer ${
                        perSubjectCount === num
                          ? 'bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-900'
                          : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Class Scope
                </p>
                <div className="grid grid-cols-4 gap-1">
                  {(
                    [
                      [0, 'All'],
                      [1, 'SS1'],
                      [2, 'SS2'],
                      [3, 'SS3'],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setSsFilter(val)}
                      className={`min-h-[38px] rounded-lg border text-xs font-medium cursor-pointer ${
                        ssFilter === val
                          ? 'bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-900'
                          : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="cbt-duration-select"
                  className="text-xs font-semibold text-slate-700 dark:text-slate-200 block mb-1.5"
                >
                  Countdown Timer
                </label>
                <select
                  id="cbt-duration-select"
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  className="w-full min-h-[38px] rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1017] px-3 text-xs sm:text-sm text-slate-900 dark:text-slate-100 outline-none focus:border-indigo-600 cursor-pointer"
                >
                  {[10, 15, 20, 30, 45, 60, 90, 120].map((m) => (
                    <option key={m} value={m}>
                      {m} minutes
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <aside className="lg:col-span-4 space-y-4 min-w-0">
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-5 space-y-4">
              <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300">
                <Timer className="w-4 h-4" />
                <h2 className="font-display text-sm font-semibold">Exam Summary</h2>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Subjects</span>
                  <span className="font-medium text-slate-900 dark:text-slate-100 text-right">
                    {selectedSubjects.map((i) => SUBJECTS[i].shortName).join(', ')}
                  </span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Total questions</span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                    {estimatedTotal} Qs
                  </span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Time allowed</span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                    {durationMinutes} min
                  </span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">Pace</span>
                  <span className="font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                    ~{estimatedTotal > 0 ? Math.round((durationMinutes * 60) / estimatedTotal) : 0}s / Q
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-slate-500 dark:text-slate-400">JAMB /100 scaling</span>
                  <button
                    type="button"
                    onClick={() => setJambScale((v) => !v)}
                    className={`min-h-[28px] px-2.5 py-0.5 rounded-md border text-[11px] font-semibold cursor-pointer transition-colors ${
                      jambScale
                        ? 'bg-indigo-700 border-indigo-700 text-white'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {jambScale ? `On (/${selectedSubjects.length * 100})` : 'Off (Raw)'}
                  </button>
                </div>
              </div>

              <button
                type="button"
                disabled={estimatedTotal === 0}
                onClick={() => startExam()}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-indigo-700 hover:bg-indigo-600 disabled:opacity-50 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Play className="w-4 h-4" />
                <span>Start CBT Exam</span>
              </button>

              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Includes an on-screen basic calculator during the exam. Keyboard: A–D select, N/→ next, P/← prev, F flag, S submit.
              </p>
            </section>

            {/* Recent CBT Attempts */}
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-5 space-y-3">
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                Recent Mock Scores
              </h2>
              {cbtHistory.length > 0 ? (
                <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {cbtHistory.slice(0, 5).map((rec) => {
                    const pct = rec.total ? Math.round((rec.score / rec.total) * 100) : 0;
                    const subEntries = Object.values(rec.bySubject);
                    const scaledMax = Math.max(1, subEntries.length) * 100;
                    const scaledScore = Math.round(
                      subEntries.reduce((sum, b) => sum + (b.total > 0 ? (b.score / b.total) * 100 : 0), 0)
                    );
                    return (
                      <div key={rec.id} className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-2 text-xs">
                        <div className="min-w-0">
                          <p className="font-medium text-slate-800 dark:text-slate-200 truncate">
                            {rec.subjectIndices.map((i) => SUBJECTS[i]?.shortName ?? '').filter(Boolean).join(', ')}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                            {rec.date} · {formatClock(rec.timeUsedSeconds)}
                          </p>
                        </div>
                        <span
                          className={`font-mono font-semibold tabular-nums shrink-0 text-right ${
                            pct >= 70
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : pct >= 50
                              ? 'text-amber-700 dark:text-amber-400'
                              : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {jambScale && subEntries.length > 0 ? (
                            <>
                              {scaledScore}/{scaledMax}
                              <span className="block text-[10px] font-normal opacity-75">
                                {rec.score}/{rec.total} ({pct}%)
                              </span>
                            </>
                          ) : (
                            <>
                              {rec.score}/{rec.total} ({pct}%)
                            </>
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Complete your first timed mock to track progress here.
                </p>
              )}
            </section>
          </aside>
        </div>
      </div>
    );
  }

  if (phase === 'live') {
    const currentQ = questions[currentIndex];
    const picked = answers[currentIndex];
    const answeredCount = Object.keys(answers).length;
    const flaggedCount = Object.values(flagged).filter(Boolean).length;
    const unansweredCount = questions.length - answeredCount;
    const isUrgent = remainingSeconds <= 60;
    const isLow = remainingSeconds <= 300;

    return (
      <div className="space-y-4">
        {/* Top live CBT control strip */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={`font-mono text-lg sm:text-xl font-bold tabular-nums inline-flex items-center gap-1.5 ${
                isUrgent
                  ? 'text-rose-600 dark:text-rose-400'
                  : isLow
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-slate-900 dark:text-slate-100'
              }`}
            >
              <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
              {formatClock(remainingSeconds)}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums hidden sm:inline">
              {answeredCount}/{questions.length} answered
              {flaggedCount > 0 ? ` · ${flaggedCount} flagged` : ''}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setShowCalculator((v) => !v)}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                showCalculator
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400'
              }`}
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Calc</span>
            </button>
            <button
              type="button"
              onClick={togglePause}
              className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-amber-400 inline-flex items-center gap-1.5 cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{isPaused ? 'Resume' : 'Pause'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowGridMobile((v) => !v)}
              className="lg:hidden min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setShowSubmitConfirm(true)}
              className="min-h-[38px] px-4 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs sm:text-sm font-semibold cursor-pointer"
            >
              Submit Exam
            </button>
          </div>
        </div>

        {/* Multi-subject JAMB tabs */}
        {activeSubjectGroups.length > 1 && (
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
            {activeSubjectGroups.map((group) => {
              const isCurrent = currentIndex >= group.start && currentIndex <= group.end;
              return (
                <button
                  key={group.subIndex}
                  type="button"
                  onClick={() => setCurrentIndex(group.start)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-indigo-700 border-indigo-700 text-white'
                      : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {SUBJECTS[group.subIndex].shortName}
                  <span className={`ml-1.5 font-mono tabular-nums ${isCurrent ? 'text-indigo-200' : 'text-slate-400'}`}>
                    {group.answered}/{group.total}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-4 items-start">
          {/* Active Question Panel */}
          <section className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 space-y-5 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {(() => {
                  const grp = activeSubjectGroups.find(
                    (g) => currentIndex >= g.start && currentIndex <= g.end
                  );
                  if (activeSubjectGroups.length > 1 && grp && gridScope === 'subject') {
                    const localNum = currentIndex - grp.start + 1;
                    const rawWeight = 100 / grp.total;
                    const weight = Number.isInteger(rawWeight)
                      ? String(rawWeight)
                      : rawWeight.toFixed(rawWeight * 10 === Math.round(rawWeight * 10) ? 1 : 2);
                    return `${SUBJECTS[currentQ.subIndex].shortName} Q${localNum} of ${grp.total} · SS${currentQ.ssLevel}${jambScale ? ` · ~${weight} mk` : ''}`;
                  }
                  return `Question ${currentIndex + 1} of ${questions.length} · ${SUBJECTS[currentQ.subIndex].shortName} · SS${currentQ.ssLevel}`;
                })()}
              </p>
              <button
                type="button"
                onClick={() =>
                  setFlagged((prev) => ({ ...prev, [currentIndex]: !prev[currentIndex] }))
                }
                className={`min-h-[32px] px-2.5 py-1 rounded-md border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  flagged[currentIndex]
                    ? 'border-amber-500 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-amber-400'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>{flagged[currentIndex] ? 'Flagged' : 'Flag'}</span>
              </button>
            </div>

            <h2 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 leading-snug">
              {currentQ.question}
            </h2>

            <div className="space-y-2.5">
              {currentQ.options.map((optText, optIdx) => {
                const isSelected = picked === optIdx;
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [currentIndex]: optIdx }))
                    }
                    className={`w-full min-h-[48px] px-4 py-3 rounded-lg border text-left text-sm flex items-start gap-3 transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-500/15 text-indigo-950 dark:text-indigo-100 font-medium'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1017] text-slate-800 dark:text-slate-200 hover:border-indigo-400'
                    }`}
                  >
                    <span className="font-mono text-xs font-semibold opacity-75 mt-0.5 shrink-0">
                      {String.fromCharCode(65 + optIdx)}.
                    </span>
                    <span>{optText}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-default"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              {picked !== undefined && (
                <button
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => {
                      const next = { ...prev };
                      delete next[currentIndex];
                      return next;
                    })
                  }
                  className="text-xs text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                >
                  Clear choice
                </button>
              )}

              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-indigo-700 hover:bg-indigo-600 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(true)}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs sm:text-sm font-medium cursor-pointer"
                >
                  Review & Submit
                </button>
              )}
            </div>
          </section>

          {/* Question Navigator Grid */}
          <aside
            className={`lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-3 ${
              showGridMobile ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Question Navigator
              </p>
              {activeSubjectGroups.length > 1 ? (
                <div className="inline-flex p-0.5 rounded-md bg-slate-100 dark:bg-[#090B10] text-[10px]">
                  <button
                    type="button"
                    onClick={() => setGridScope('subject')}
                    className={`px-2 py-0.5 rounded font-medium cursor-pointer ${
                      gridScope === 'subject'
                        ? 'bg-white dark:bg-[#1A1F2B] text-slate-900 dark:text-slate-100 shadow-xs'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    Subject
                  </button>
                  <button
                    type="button"
                    onClick={() => setGridScope('all')}
                    className={`px-2 py-0.5 rounded font-medium cursor-pointer ${
                      gridScope === 'all'
                        ? 'bg-white dark:bg-[#1A1F2B] text-slate-900 dark:text-slate-100 shadow-xs'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    All
                  </button>
                </div>
              ) : (
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {answeredCount}/{questions.length}
                </span>
              )}
            </div>

            {(() => {
              const activeGroup = activeSubjectGroups.find(
                (g) => currentIndex >= g.start && currentIndex <= g.end
              );
              const showOnlySubject = activeSubjectGroups.length > 1 && gridScope === 'subject' && activeGroup;
              const startIdx = showOnlySubject ? activeGroup.start : 0;
              const endIdx = showOnlySubject ? activeGroup.end : questions.length - 1;
              const indices: number[] = [];
              for (let i = startIdx; i <= endIdx; i++) indices.push(i);

              return (
                <>
                  {showOnlySubject && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      {SUBJECTS[activeGroup.subIndex].shortName}: {activeGroup.answered}/{activeGroup.total} answered
                    </p>
                  )}
                  <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-5 gap-1.5 max-h-[320px] overflow-y-auto pr-0.5">
                    {indices.map((idx, localIdx) => {
                      const isCurr = idx === currentIndex;
                      const isAns = answers[idx] !== undefined;
                      const isFlg = Boolean(flagged[idx]);
                      let cls =
                        'bg-slate-50 dark:bg-[#0D1017] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400';
                      if (isFlg) {
                        cls =
                          'bg-amber-100 dark:bg-amber-500/20 border-amber-500 text-amber-900 dark:text-amber-200';
                      } else if (isAns) {
                        cls = 'bg-indigo-600 border-indigo-600 text-white';
                      }
                      if (isCurr) {
                        cls += ' ring-2 ring-offset-1 ring-slate-900 dark:ring-slate-100 dark:ring-offset-[#11141C]';
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setCurrentIndex(idx);
                            setShowGridMobile(false);
                          }}
                          className={`min-h-[36px] rounded-md border text-xs font-mono font-medium tabular-nums cursor-pointer ${cls}`}
                        >
                          {showOnlySubject ? localIdx + 1 : idx + 1}
                        </button>
                      );
                    })}
                  </div>
                </>
              );
            })()}

            <div className="flex flex-wrap gap-x-3 gap-y-1 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
              <span>Answered: {answeredCount}</span>
              <span>Unanswered: {unansweredCount}</span>
              <span>Flagged: {flaggedCount}</span>
            </div>
          </aside>
        </div>

        {/* Floating On-Screen JAMB Basic Calculator */}
        {showCalculator && <CbtCalculator onClose={() => setShowCalculator(false)} />}

        {/* Paused Overlay Modal */}
        {isPaused && !showSubmitConfirm && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-5 sm:p-6 space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300">
                  <Pause className="w-5 h-5" />
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                    Exam Paused
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
                  Your timer is frozen at <strong>{formatClock(remainingSeconds)}</strong> with{' '}
                  <strong>{answeredCount}</strong> of <strong>{questions.length}</strong> answered. Everything is saved on this device.
                </p>
              </div>
              <div className="flex flex-wrap justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={pauseAndExitToSetup}
                  className="min-h-[40px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Save & Exit
                </button>
                <button
                  type="button"
                  onClick={() => setIsPaused(false)}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  <span>Resume Exam</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* In-app Submit Confirmation Modal */}
        {showSubmitConfirm && (
          <div className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-5 sm:p-6 space-y-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                  Submit CBT Mock Exam?
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 tabular-nums">
                  You have answered <strong>{answeredCount}</strong> of <strong>{questions.length}</strong> questions
                  {unansweredCount > 0 ? ` (${unansweredCount} unanswered)` : ''}
                  {flaggedCount > 0 ? ` and flagged ${flaggedCount} for review` : ''}.
                </p>
              </div>
              <div className="flex flex-wrap justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(false)}
                  className="min-h-[40px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Keep Working
                </button>
                <button
                  type="button"
                  onClick={() => finalizeExam(false)}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-semibold cursor-pointer"
                >
                  Submit & Grade
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // RESULTS & REVIEW PHASE
  const finalScore = questions.reduce(
    (sum, q, idx) => (answers[idx] === q.correctIndex ? sum + 1 : sum),
    0
  );
  const finalPct = questions.length ? Math.round((finalScore / questions.length) * 100) : 0;
  const wrongQuestions = questions.filter((q, idx) => answers[idx] !== q.correctIndex);

  const subjectStats = activeSubjectGroups.map((g) => {
    let score = 0;
    for (let i = g.start; i <= g.end; i++) {
      if (answers[i] === questions[i].correctIndex) score++;
    }
    const pct = g.total ? Math.round((score / g.total) * 100) : 0;
    return { ...g, score, pct };
  });

  const weakTopicStats = Array.from(
    wrongQuestions.reduce((map, q) => {
      const prev = map.get(q.topicId) ?? {
        topicId: q.topicId,
        topicName: q.topicName,
        subIndex: q.subIndex,
        ssLevel: q.ssLevel,
        missed: 0,
      };
      prev.missed += 1;
      map.set(q.topicId, prev);
      return map;
    }, new Map<string, { topicId: string; topicName: string; subIndex: number; ssLevel: number; missed: number }>()).values()
  ).sort((a, b) => b.missed - a.missed);

  const filteredReview = questions
    .map((q, idx) => ({ q, idx, picked: answers[idx], isCorrect: answers[idx] === q.correctIndex, isFlagged: Boolean(flagged[idx]) }))
    .filter((row) => {
      if (reviewFilter === 'missed') return !row.isCorrect;
      if (reviewFilter === 'flagged') return row.isFlagged;
      return true;
    });

  const gradeText =
    finalPct >= 80
      ? 'Distinction · Exam Ready'
      : finalPct >= 65
      ? 'Credit · Solid Progress'
      : finalPct >= 50
      ? 'Pass · Review Weak Areas'
      : 'Needs Focused Revision';

  return (
    <div className="space-y-4 sm:space-y-6">
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {autoSubmitted ? 'Time Expired — Auto-Submitted' : 'CBT Mock Exam Complete'} · {formatClock(timeUsedSeconds)} used
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">
              {jambScale && subjectStats.length > 0 ? (
                <>
                  {Math.round(subjectStats.reduce((sum, s) => sum + s.pct, 0))}/{subjectStats.length * 100}
                  <span className="text-lg sm:text-2xl font-medium text-slate-500 dark:text-slate-400 ml-2.5">
                    ({finalScore}/{questions.length} · {finalPct}%)
                  </span>
                </>
              ) : (
                <>
                  {finalScore}/{questions.length} · {finalPct}%
                </>
              )}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              {gradeText}. {wrongQuestions.length > 0
                ? `${wrongQuestions.length} missed ${wrongQuestions.length === 1 ? 'question was' : 'questions were'} saved to Weak Questions in Revision Centre.`
                : 'Perfect score — zero weak questions left behind!'}
            </p>
          </div>
        </div>

        {/* Subject breakdown bars */}
        <div className="grid sm:grid-cols-2 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          {subjectStats.map((s) => (
            <div key={s.subIndex} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {SUBJECTS[s.subIndex].shortName}
                </span>
                <span className="font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                  {jambScale ? `${s.pct}/100 (${s.score}/${s.total})` : `${s.score}/${s.total} · ${s.pct}%`}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    s.pct >= 70 ? 'bg-emerald-600' : s.pct >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                  }`}
                  style={{ width: `${s.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
          {wrongQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => startExam(wrongQuestions, Math.max(5, Math.ceil(wrongQuestions.length * 0.75)))}
              className="min-h-[42px] px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry Missed ({wrongQuestions.length})</span>
            </button>
          )}
          <button
            type="button"
            disabled={loggedRun}
            onClick={() => {
              const mins = Math.max(1, Math.round(timeUsedSeconds / 60));
              const firstTopicId = questions[0]?.topicId;
              if (firstTopicId) {
                onLogStudySession(firstTopicId, mins, `CBT Mock Exam (${finalScore}/${questions.length} · ${finalPct}%)`);
                setLoggedRun(true);
              }
            }}
            className="min-h-[42px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60 inline-flex items-center gap-2 cursor-pointer disabled:cursor-default"
          >
            <Clock className="w-4 h-4" />
            <span>{loggedRun ? 'Saved to Study Log' : 'Save to Study Log'}</span>
          </button>
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="min-h-[42px] px-4 py-2 rounded-lg bg-indigo-700 hover:bg-indigo-600 text-white text-sm font-medium cursor-pointer"
          >
            New Mock Exam
          </button>
        </div>
      </section>

      {/* Weak Topics Breakdown */}
      {weakTopicStats.length > 0 && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 mb-3">
            Weak Topics to Revise
          </h2>
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {weakTopicStats.slice(0, 6).map((item) => (
              <div key={item.topicId} className="py-2.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                    {item.topicName}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {SUBJECTS[item.subIndex].shortName} · SS{item.ssLevel} · {item.missed} missed
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLesson(item.topicId)}
                  className="min-h-[34px] px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Study</span>
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Detailed Question Review */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            Answer Review
          </h2>
          <div className="inline-flex p-1 rounded-lg bg-slate-100 dark:bg-[#090B10] gap-1">
            {(
              [
                ['all', `All (${questions.length})`],
                ['missed', `Missed (${wrongQuestions.length})`],
                ['flagged', `Flagged (${Object.values(flagged).filter(Boolean).length})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setReviewFilter(key)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                  reviewFilter === key
                    ? 'bg-white dark:bg-[#1A1F2B] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
          {filteredReview.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
              No questions match this filter.
            </p>
          ) : (
            filteredReview.map(({ q, idx, picked, isCorrect }) => (
              <div key={`${q.id}-${idx}`} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      Q{idx + 1} · {SUBJECTS[q.subIndex].shortName} · SS{q.ssLevel} · {q.topicName}
                    </p>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                      {q.question}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 inline-flex items-center gap-1 text-xs font-semibold ${
                      isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    <span>{isCorrect ? 'Correct' : picked === undefined ? 'Skipped' : 'Missed'}</span>
                  </span>
                </div>
                {!isCorrect && picked !== undefined && (
                  <p className="text-xs text-rose-700 dark:text-rose-400">
                    Your choice: {String.fromCharCode(65 + picked)}. {q.options[picked]}
                  </p>
                )}
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  Correct answer: {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {q.explanation}
                </p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
