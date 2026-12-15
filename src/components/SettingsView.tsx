import React, { useRef, useState } from 'react';
import { Download, Moon, Sun, Upload, X } from 'lucide-react';
import { AppState, getTodayISO } from '../hooks/useAppState';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsViewProps {
  state: AppState;
  onUpdate: (patch: Partial<AppState>) => void;
  onImport: (data: Partial<AppState>) => void;
  onReset: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  state,
  onUpdate,
  onImport,
  onReset,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [backupNotice, setBackupNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const todayISO = getTodayISO();
  const daysLeft = state.exam
    ? Math.ceil(
        (new Date(`${state.exam}T00:00:00`).getTime() -
          new Date(`${todayISO}T00:00:00`).getTime()) /
          86_400_000
      )
    : null;

  const showTransientNotice = (msg: string) => {
    setBackupNotice(msg);
    window.setTimeout(() => setBackupNotice(null), 3000);
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ascend-2027-backup-${todayISO}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showTransientNotice('Backup downloaded to your device.');
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<AppState>;
      onImport(parsed);
      showTransientNotice('Progress restored from backup.');
    } catch {
      showTransientNotice('Could not read backup file.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="font-display text-xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 sm:mt-1">
          Personalize your workspace, exam countdown, and offline backups.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] divide-y divide-slate-100 dark:divide-slate-800/80">
        {/* Appearance */}
        <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Appearance
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Choose between crisp light mode or deep slate dark mode.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-lg bg-slate-100 dark:bg-[#090B10] self-start sm:self-auto">
            <button
              type="button"
              onClick={() => onUpdate({ theme: 'light' })}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                state.theme === 'light'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>Light</span>
            </button>
            <button
              type="button"
              onClick={() => onUpdate({ theme: 'dark' })}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                state.theme === 'dark'
                  ? 'bg-[#1A1F2B] text-slate-100 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>Dark</span>
            </button>
          </div>
        </div>

        {/* Exam Date */}
        <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Exam Target Date
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Displays a live countdown on your dashboard.
              {daysLeft !== null && daysLeft >= 0 && (
                <span className="ml-1.5 font-mono text-indigo-700 dark:text-indigo-300 tabular-nums">
                  ({daysLeft} days left)
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input
              type="date"
              value={state.exam}
              onChange={(e) => onUpdate({ exam: e.target.value })}
              className="flex-1 min-w-0 sm:flex-none min-h-[42px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1017] px-3 text-sm font-mono tabular-nums text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-600"
            />
            {state.exam && (
              <button
                type="button"
                onClick={() => onUpdate({ exam: '' })}
                className="min-h-[42px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Offline & App Install */}
        <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Offline App & Installation
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Cached on this device so every subject, planner, and log works offline.
            </p>
          </div>

          <PWAInstallButton variant="settings" />
        </div>

        {/* Data Backup */}
        <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Backup & Restore
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Export your progress as JSON or restore from a saved file.
              {backupNotice && (
                <span className="ml-2 text-indigo-700 dark:text-indigo-300 font-medium">
                  {backupNotice}
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleExport}
              className="min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Import</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImport}
              className="hidden"
            />
          </div>
        </div>

        {/* Reset Data */}
        <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <h2 className="text-sm font-semibold text-rose-700 dark:text-rose-400">
              Reset Local Data
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Erase all topic progress, planned sessions, and study history from this device.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="min-h-[40px] px-4 py-2 rounded-lg border border-rose-300 dark:border-rose-500/40 text-xs font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 whitespace-nowrap self-start sm:self-auto cursor-pointer"
          >
            Reset Everything
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmReset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-xs p-4"
          onClick={() => setConfirmReset(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                Erase all progress?
              </h3>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                aria-label="Cancel reset"
                className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              This clears all topic statuses, study plans, and logged hours on this device. This
              cannot be undone.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[40px] px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setConfirmReset(false);
                }}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-medium cursor-pointer"
              >
                Erase All Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
