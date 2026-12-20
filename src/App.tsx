import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Clock,
  LayoutDashboard,
  Library,
  Moon,
  RotateCcw,
  Settings,
  Sun,
  Timer,
} from 'lucide-react';
import { ALL_TOPICS, TOPIC_MAP } from './data/syllabus';
import { getLesson } from './data/lessons';
import { useAppState, StudyPlanEntry } from './hooks/useAppState';
import { DashboardView } from './components/DashboardView';
import { SubjectsView } from './components/SubjectsView';
import { RevisionView } from './components/RevisionView';
import { PlannerView } from './components/PlannerView';
import { FocusTimerState, LogView } from './components/LogView';
import { SettingsView } from './components/SettingsView';
import { LessonView } from './components/LessonView';
import { SubjectQuizView } from './components/SubjectQuizView';
import { MockExamView } from './components/MockExamView';
import { LibraryView } from './components/LibraryView';
import { PWAInstallButton } from './components/PWAInstallButton';

type ViewKey = 'dash' | 'subs' | 'cbt' | 'rev' | 'lib' | 'plan' | 'log' | 'set';

const NAV_ITEMS: { key: ViewKey; label: string; mobileLabel: string; icon: React.FC<{ className?: string }> }[] = [
  { key: 'dash', label: 'Dashboard', mobileLabel: 'Home', icon: LayoutDashboard },
  { key: 'subs', label: 'All Subjects', mobileLabel: 'Subjects', icon: BookOpen },
  { key: 'cbt', label: 'Timed CBT', mobileLabel: 'CBT', icon: Timer },
  { key: 'rev', label: 'Revision Centre', mobileLabel: 'Revise', icon: RotateCcw },
  { key: 'lib', label: 'Reference Library', mobileLabel: 'Library', icon: Library },
  { key: 'plan', label: 'Study Planner', mobileLabel: 'Planner', icon: Calendar },
  { key: 'log', label: 'Study Log', mobileLabel: 'Log', icon: Clock },
  { key: 'set', label: 'Settings', mobileLabel: 'Settings', icon: Settings },
];

export function App() {
  const {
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
  } = useAppState();

  const [view, setView] = useState<ViewKey>('dash');
  const [selectedSubIndex, setSelectedSubIndex] = useState(0);
  const [preselectedTopicId, setPreselectedTopicId] = useState('');
  const [activeLessonTopicId, setActiveLessonTopicId] = useState<string | null>(null);
  const [activeMixedQuizSubIndex, setActiveMixedQuizSubIndex] = useState<number | null>(null);
  const [timer, setTimer] = useState<FocusTimerState>({
    topicId: '',
    running: false,
    elapsedSeconds: 0,
    targetMinutes: 25,
  });

  useEffect(() => {
    if (!timer.running) return;
    const interval = window.setInterval(() => {
      setTimer((prev) => ({ ...prev, elapsedSeconds: prev.elapsedSeconds + 1 }));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timer.running]);

  const navigateTo = (nextView: ViewKey) => {
    setActiveLessonTopicId(null);
    setActiveMixedQuizSubIndex(null);
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenSubject = (subIndex: number) => {
    setSelectedSubIndex(subIndex);
    navigateTo('subs');
  };

  const handleQuickLogTopic = (topicId: string) => {
    setPreselectedTopicId(topicId);
    navigateTo('log');
  };

  const handleOpenLesson = (topicId: string) => {
    if (!getLesson(topicId)) return;
    setLastLesson(topicId);
    setActiveMixedQuizSubIndex(null);
    setActiveLessonTopicId(topicId);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleStartMixedQuiz = (subIndex: number) => {
    setActiveLessonTopicId(null);
    setActiveMixedQuizSubIndex(subIndex);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCompletePlanToLog = (entry: StudyPlanEntry) => {
    addLogEntry(entry.t, 30, 'Completed planned session');
    deletePlanEntry(entry.id);
  };

  const activeLesson = activeLessonTopicId ? getLesson(activeLessonTopicId) : undefined;
  const activeLessonTopic = activeLessonTopicId ? TOPIC_MAP[activeLessonTopicId] : undefined;

  const completedCount = ALL_TOPICS.filter((t) => getStatus(t.id) === 3).length;
  const overallPct = Math.round((completedCount / ALL_TOPICS.length) * 100);
  const weakCount = Object.keys(state.missedQuestions).length;

  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-x-clip">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0D1017] p-4 h-screen sticky top-0">
        <div className="flex items-center gap-3 px-2 py-1 mb-6">
          <div className="w-9 h-9 rounded-lg bg-indigo-700 text-white flex items-center justify-center shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 20l6-11 4 7 3-4 5 8z" />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="font-display font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-none">
              ASCEND 2027
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">WAEC & JAMB</p>
          </div>
        </div>

        <nav className="space-y-1 flex-1" aria-label="Primary navigation">
          {NAV_ITEMS.map(({ key, label, icon: Icon }) => {
            const active = view === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => navigateTo(key)}
                className={`w-full min-h-[42px] flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-800 dark:text-indigo-200 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/70 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100 font-medium'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-[18px] h-[18px] shrink-0" />
                  <span>{label}</span>
                </span>
                {key === 'rev' && weakCount > 0 && (
                  <span className="font-mono text-[11px] font-semibold text-amber-700 dark:text-amber-400 tabular-nums">
                    {weakCount}
                  </span>
                )}
                {key === 'log' && timer.running && (
                  <span className="font-mono text-[11px] text-indigo-700 dark:text-indigo-300 tabular-nums">
                    {Math.floor(timer.elapsedSeconds / 60)}:
                    {String(timer.elapsedSeconds % 60).padStart(2, '0')}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
          <div className="px-2">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
              <span>Syllabus</span>
              <span className="font-mono tabular-nums">{overallPct}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-indigo-600 dark:bg-indigo-500 transition-[width] duration-500"
                style={{ width: `${overallPct}%` }}
              />
            </div>
          </div>

          <PWAInstallButton variant="sidebar" />

          <div className="flex items-center justify-between px-2 pt-1">
            <span className="text-xs text-slate-400 dark:text-slate-500">
              {state.theme === 'dark' ? 'Dark theme' : 'Light theme'}
            </span>
            <button
              type="button"
              onClick={() => updateState({ theme: state.theme === 'dark' ? 'light' : 'dark' })}
              aria-label="Toggle color theme"
              className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
            >
              {state.theme === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Compact Top Header (respects safe-area + 15% sticky cap with bottom nav) */}
      <header className="md:hidden sticky top-0 z-30 pt-safe bg-[#F8F9FB]/90 dark:bg-[#090B10]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="h-12 px-3.5 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigateTo('dash')}
            className="font-display text-[15px] font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            ASCEND 2027
          </button>

          <div className="flex items-center gap-0.5 -mr-1.5">
            <button
              type="button"
              onClick={() => updateState({ theme: state.theme === 'dark' ? 'light' : 'dark' })}
              aria-label="Toggle color theme"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              {state.theme === 'dark' ? (
                <Sun className="w-[18px] h-[18px]" />
              ) : (
                <Moon className="w-[18px] h-[18px]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('set')}
              aria-label="Open settings"
              className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg cursor-pointer ${
                view === 'set'
                  ? 'text-indigo-700 dark:text-indigo-300'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Settings className="w-[18px] h-[18px]" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Viewport */}
      <main className="flex-1 min-w-0 px-3.5 sm:px-6 lg:px-10 py-4 sm:py-6 pb-24 md:pb-12 max-w-6xl mx-auto w-full">
        {activeLesson && activeLessonTopic ? (
          <LessonView
            key={activeLessonTopic.id}
            topic={activeLessonTopic}
            lesson={activeLesson}
            status={getStatus(activeLessonTopic.id)}
            quizScore={state.quizScores[activeLessonTopic.id]}
            note={state.notes[activeLessonTopic.id] ?? ''}
            fontSize={state.fontSize}
            onChangeFontSize={(fontSize) => updateState({ fontSize })}
            onBack={() => {
              setActiveLessonTopicId(null);
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            onSetStatus={(nextStatus) => setTopicStatus(activeLessonTopic.id, nextStatus)}
            onSaveQuizResult={(score, total) =>
              saveQuizResult(activeLessonTopic.id, score, total)
            }
            onRecordQuizOutcomes={recordQuizOutcomes}
            onSaveNote={(noteText) => saveTopicNote(activeLessonTopic.id, noteText)}
            onLogTopic={() => handleQuickLogTopic(activeLessonTopic.id)}
          />
        ) : activeMixedQuizSubIndex !== null ? (
          <SubjectQuizView
            subIndex={activeMixedQuizSubIndex}
            onBack={() => {
              setActiveMixedQuizSubIndex(null);
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            onOpenLesson={handleOpenLesson}
            onRecordQuizOutcomes={recordQuizOutcomes}
          />
        ) : (
          <>
            {view === 'dash' && (
              <DashboardView
                state={state}
                getStatus={getStatus}
                onNavigate={navigateTo}
                onOpenSubject={handleOpenSubject}
                onQuickLogTopic={handleQuickLogTopic}
                onOpenLesson={handleOpenLesson}
              />
            )}

            {view === 'subs' && (
              <SubjectsView
                selectedSubIndex={selectedSubIndex}
                onSelectSubject={setSelectedSubIndex}
                getStatus={getStatus}
                onSetStatus={setTopicStatus}
                onQuickLogTopic={handleQuickLogTopic}
                quizScores={state.quizScores}
                onOpenLesson={handleOpenLesson}
                onStartMixedQuiz={handleStartMixedQuiz}
              />
            )}

            {view === 'cbt' && (
              <MockExamView
                cbtHistory={state.cbtHistory}
                activeCbt={state.activeCbt}
                onSaveActiveCbt={saveActiveCbt}
                onSaveCbtResult={saveCbtResult}
                onRecordQuizOutcomes={recordQuizOutcomes}
                onOpenLesson={handleOpenLesson}
                onLogStudySession={(topicId, minutes, note) => addLogEntry(topicId, minutes, note)}
              />
            )}

            {view === 'rev' && (
              <RevisionView
                getStatus={getStatus}
                onSetStatus={setTopicStatus}
                onQuickLogTopic={handleQuickLogTopic}
                onBrowseSubjects={() => navigateTo('subs')}
                onOpenLesson={handleOpenLesson}
                missedQuestions={state.missedQuestions}
                onRecordQuizOutcomes={recordQuizOutcomes}
                onClearMissedQuestion={clearMissedQuestion}
                onClearAllMissed={clearAllMissedQuestions}
              />
            )}

            {view === 'lib' && (
              <LibraryView
                bookmarkedRefs={state.bookmarkedRefs}
                onToggleBookmark={toggleBookmarkRef}
                onOpenLesson={handleOpenLesson}
              />
            )}

        {view === 'plan' && (
          <PlannerView
            plan={state.plan}
            getStatus={getStatus}
            onAddPlan={addPlanEntry}
            onDeletePlan={deletePlanEntry}
            onCompletePlanToLog={handleCompletePlanToLog}
          />
        )}

        {view === 'log' && (
          <LogView
            log={state.log}
            preselectedTopicId={preselectedTopicId}
            onClearPreselected={() => setPreselectedTopicId('')}
            getStatus={getStatus}
            onAddLog={addLogEntry}
            onDeleteLog={deleteLogEntry}
            timer={timer}
            setTimer={setTimer}
          />
        )}

        {view === 'set' && (
          <SettingsView
            state={state}
            onUpdate={updateState}
            onImport={importData}
            onReset={resetAllData}
          />
        )}
          </>
        )}
      </main>

      {/* Mobile Bottom Tab Bar (5 core tabs, 60px + safe-area) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0D1017]/95 backdrop-blur-md pb-safe"
      >
        <div className="grid grid-cols-5 h-[60px]">
          {NAV_ITEMS.filter((item) => item.key !== 'set' && item.key !== 'plan' && item.key !== 'lib').map(
            ({ key, mobileLabel, icon: Icon }) => {
              const active = view === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => navigateTo(key)}
                  className={`min-h-[44px] flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-indigo-700 dark:text-indigo-300'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="leading-none">{mobileLabel}</span>
                </button>
              );
            }
          )}
        </div>
      </nav>
    </div>
  );
}

export default App;
