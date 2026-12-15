import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search, X, Check } from 'lucide-react';
import {
  ALL_TOPICS,
  STATUS_META,
  SUBJECTS,
  TOPIC_MAP,
  TopicStatus,
} from '../data/syllabus';

interface TopicPickerProps {
  value: string;
  onChange: (topicId: string) => void;
  getStatus: (topicId: string) => TopicStatus;
  placeholder?: string;
}

export const TopicPicker: React.FC<TopicPickerProps> = ({
  value,
  onChange,
  getStatus,
  placeholder = 'Choose a subject & topic…',
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<number | 'all'>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(id);
    } else {
      setQuery('');
    }
  }, [open]);

  const selectedTopic = value ? TOPIC_MAP[value] : undefined;

  const groupedResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = ALL_TOPICS.filter((topic) => {
      if (subjectFilter !== 'all' && topic.subIndex !== subjectFilter) return false;
      if (!q) return true;
      const subName = SUBJECTS[topic.subIndex].name.toLowerCase();
      return (
        topic.name.toLowerCase().includes(q) ||
        subName.includes(q) ||
        `ss${topic.ssLevel}`.includes(q)
      );
    });

    const groups = new Map<number, typeof filtered>();
    for (const t of filtered) {
      const existing = groups.get(t.subIndex) ?? [];
      existing.push(t);
      groups.set(t.subIndex, existing);
    }
    return Array.from(groups.entries());
  }, [query, subjectFilter]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full min-h-[44px] flex items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-slate-700/90 bg-white dark:bg-[#0D1017] px-3.5 py-2.5 text-left text-sm transition-colors hover:border-slate-300 dark:hover:border-slate-600 focus-visible:outline-2 focus-visible:outline-indigo-600 cursor-pointer"
      >
        {selectedTopic ? (
          <span className="truncate text-slate-900 dark:text-slate-100">
            <span className="text-slate-500 dark:text-slate-400">
              {SUBJECTS[selectedTopic.subIndex].shortName} · SS{selectedTopic.ssLevel} ·{' '}
            </span>
            <span className="font-medium">{selectedTopic.name}</span>
          </span>
        ) : (
          <span className="text-slate-400 dark:text-slate-500 truncate">{placeholder}</span>
        )}
        <ChevronDown className="w-4 h-4 shrink-0 text-slate-400" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/50 backdrop-blur-xs sm:p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full sm:max-w-xl max-h-[85dvh] flex flex-col rounded-t-2xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Select Topic
                </h3>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close topic picker"
                  className="min-w-[40px] min-h-[40px] -mr-2 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search topic, subject, or SS1/SS2/SS3…"
                  className="w-full min-h-[42px] pl-9 pr-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#090B10] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
                <button
                  type="button"
                  onClick={() => setSubjectFilter('all')}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    subjectFilter === 'all'
                      ? 'bg-indigo-700 text-white'
                      : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  All Subjects
                </button>
                {SUBJECTS.map((s) => (
                  <button
                    key={s.index}
                    type="button"
                    onClick={() => setSubjectFilter(s.index)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      subjectFilter === s.index
                        ? 'bg-indigo-700 text-white'
                        : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {s.shortName}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 pb-safe">
              {groupedResults.length === 0 ? (
                <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
                  No matching topics found.
                </div>
              ) : (
                groupedResults.map(([subIdx, topics]) => (
                  <div key={subIdx} className="mb-3 last:mb-0">
                    <div className="px-3 py-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {SUBJECTS[subIdx].name}
                    </div>
                    <div className="divide-y divide-slate-100 dark:divide-slate-800/70">
                      {topics.map((topic) => {
                        const status = getStatus(topic.id);
                        const isSelected = value === topic.id;
                        return (
                          <button
                            key={topic.id}
                            type="button"
                            onClick={() => {
                              onChange(topic.id);
                              setOpen(false);
                            }}
                            className={`w-full min-h-[46px] px-3 py-2 flex items-center justify-between gap-3 rounded-lg text-left transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-indigo-50 dark:bg-indigo-500/15'
                                : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                                {topic.name}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                                SS{topic.ssLevel} · {STATUS_META[status].label}
                              </p>
                            </div>
                            {isSelected && (
                              <Check className="w-4 h-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
