import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  Check,
  Copy,
  Lightbulb,
  Search,
  Sigma,
  X,
} from 'lucide-react';
import { SUBJECTS } from '../data/syllabus';
import {
  REFERENCE_COUNTS,
  REFERENCE_ENTRIES,
  ReferenceEntry,
  ReferenceKind,
} from '../data/referenceLibrary';

interface LibraryViewProps {
  bookmarkedRefs: string[];
  onToggleBookmark: (refId: string) => void;
  onOpenLesson: (topicId: string) => void;
}

const PAGE_SIZE = 40;

const KIND_META: Record<
  ReferenceKind,
  { label: string; shortLabel: string; textClass: string; icon: React.FC<{ className?: string }> }
> = {
  definition: {
    label: 'Definition',
    shortLabel: 'Definitions',
    textClass: 'text-indigo-700 dark:text-indigo-300',
    icon: BookOpen,
  },
  formula: {
    label: 'Formula',
    shortLabel: 'Formulas',
    textClass: 'text-sky-700 dark:text-sky-300',
    icon: Sigma,
  },
  trap: {
    label: 'Exam Trap',
    shortLabel: 'Exam Traps',
    textClass: 'text-rose-700 dark:text-rose-300',
    icon: AlertTriangle,
  },
  mnemonic: {
    label: 'Mnemonic',
    shortLabel: 'Mnemonics',
    textClass: 'text-emerald-700 dark:text-emerald-300',
    icon: Lightbulb,
  },
};

export const LibraryView: React.FC<LibraryViewProps> = ({
  bookmarkedRefs,
  onToggleBookmark,
  onOpenLesson,
}) => {
  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<'all' | ReferenceKind>('all');
  const [subFilter, setSubFilter] = useState<'all' | number>('all');
  const [ssFilter, setSsFilter] = useState<0 | 1 | 2 | 3>(0);
  const [savedOnly, setSavedOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const bookmarkSet = useMemo(() => new Set(bookmarkedRefs), [bookmarkedRefs]);

  const filtered = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return REFERENCE_ENTRIES.filter((entry) => {
      if (savedOnly && !bookmarkSet.has(entry.id)) return false;
      if (kindFilter !== 'all' && entry.kind !== kindFilter) return false;
      if (subFilter !== 'all' && entry.subIndex !== subFilter) return false;
      if (ssFilter !== 0 && entry.ssLevel !== ssFilter) return false;
      if (terms.length > 0) {
        for (const t of terms) {
          if (!entry.searchText.includes(t)) return false;
        }
      }
      return true;
    });
  }, [query, kindFilter, subFilter, ssFilter, savedOnly, bookmarkSet]);

  const displayed = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const resetPagination = () => setVisibleCount(PAGE_SIZE);

  const handleCopy = (entry: ReferenceEntry) => {
    const text =
      entry.kind === 'formula' && entry.context
        ? `${entry.title}\n${entry.body}\n${entry.context}`
        : `${entry.title}\n${entry.body}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedId(entry.id);
        window.setTimeout(() => setCopiedId((prev) => (prev === entry.id ? null : prev)), 1500);
      }).catch(() => {});
    }
  };

  const resetFilters = () => {
    setQuery('');
    setKindFilter('all');
    setSubFilter('all');
    setSsFilter(0);
    setSavedOnly(false);
    resetPagination();
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header + Search */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="font-display text-xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Reference Library
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 sm:mt-1 tabular-nums">
            {REFERENCE_COUNTS.definition} definitions · {REFERENCE_COUNTS.formula} formulas · {REFERENCE_COUNTS.trap} exam traps · {REFERENCE_COUNTS.mnemonic} mnemonics
          </p>
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              resetPagination();
            }}
            placeholder="Search formula, term, or trap…"
            className="w-full min-h-[42px] pl-9 pr-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                resetPagination();
              }}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Filters Card */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3.5 sm:p-4 space-y-3">
        {/* Type Tabs + Saved toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="no-scrollbar flex gap-1 overflow-x-auto pb-0.5">
            {(
              [
                ['all', 'All', REFERENCE_COUNTS.all],
                ['formula', 'Formulas', REFERENCE_COUNTS.formula],
                ['definition', 'Definitions', REFERENCE_COUNTS.definition],
                ['trap', 'Exam Traps', REFERENCE_COUNTS.trap],
                ['mnemonic', 'Mnemonics', REFERENCE_COUNTS.mnemonic],
              ] as const
            ).map(([key, label, count]) => {
              const active = kindFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setKindFilter(key);
                    resetPagination();
                  }}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-indigo-700 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                  }`}
                >
                  {label}
                  <span
                    className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                      active ? 'text-indigo-200' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              setSavedOnly((v) => !v);
              resetPagination();
            }}
            className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              savedOnly
                ? 'border-amber-500 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300'
                : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-amber-400'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Saved ({bookmarkedRefs.length})</span>
          </button>
        </div>

        {/* Subject + Class Row */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
          <div className="no-scrollbar flex-1 flex gap-1.5 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => {
                setSubFilter('all');
                resetPagination();
              }}
              className={`min-h-[32px] px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                subFilter === 'all'
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70'
              }`}
            >
              All Subjects
            </button>
            {SUBJECTS.map((s) => (
              <button
                key={s.index}
                type="button"
                onClick={() => {
                  setSubFilter(s.index);
                  resetPagination();
                }}
                className={`min-h-[32px] px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  subFilter === s.index
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                {s.shortName}
              </button>
            ))}
          </div>

          <div className="inline-flex p-0.5 rounded-lg bg-slate-100 dark:bg-[#090B10] shrink-0 self-start sm:self-auto">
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
                onClick={() => {
                  setSsFilter(val);
                  resetPagination();
                }}
                className={`min-h-[30px] px-2.5 rounded-md text-xs font-medium cursor-pointer ${
                  ssFilter === val
                    ? 'bg-white dark:bg-[#1A1F2B] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums px-0.5">
        <span>
          Showing {displayed.length} of {filtered.length} {filtered.length === 1 ? 'entry' : 'entries'}
        </span>
        {(query || kindFilter !== 'all' || subFilter !== 'all' || ssFilter !== 0 || savedOnly) && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-indigo-700 dark:text-indigo-300 hover:underline font-medium cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Results Grid */}
      {displayed.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] py-12 px-4 text-center">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            {savedOnly && bookmarkedRefs.length === 0
              ? 'No saved formulas or definitions yet'
              : 'No matching entries found'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {savedOnly && bookmarkedRefs.length === 0
              ? 'Tap the bookmark icon on any card to build your personal quick-revision cheat sheet.'
              : 'Try a shorter keyword or switch subject/type filters.'}
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-3 sm:gap-4">
          {displayed.map((entry) => {
            const meta = KIND_META[entry.kind];
            const KindIcon = meta.icon;
            const isSaved = bookmarkSet.has(entry.id);
            const isCopied = copiedId === entry.id;

            return (
              <article
                key={entry.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-5 flex flex-col justify-between gap-3 min-w-0"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 tabular-nums">
                        <span className={`inline-flex items-center gap-1 font-semibold ${meta.textClass}`}>
                          <KindIcon className="w-3 h-3" />
                          {meta.label}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{SUBJECTS[entry.subIndex]?.shortName}</span>
                        <span aria-hidden="true">·</span>
                        <span>SS{entry.ssLevel}</span>
                      </p>
                      <h2 className="font-display text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-slate-100 mt-1 leading-snug">
                        {entry.title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(entry)}
                        aria-label="Copy entry"
                        className="min-w-[32px] min-h-[32px] rounded-md text-slate-400 hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center justify-center cursor-pointer"
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(entry.id)}
                        aria-label={isSaved ? 'Remove bookmark' : 'Bookmark entry'}
                        className={`min-w-[32px] min-h-[32px] rounded-md flex items-center justify-center cursor-pointer transition-colors ${
                          isSaved
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-slate-400 hover:text-amber-600 dark:hover:text-amber-400'
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {entry.kind === 'formula' ? (
                    <div className="space-y-2">
                      <div className="rounded-lg bg-slate-50 dark:bg-[#0B0E14] border border-slate-200/80 dark:border-slate-800 px-3 py-2.5 font-mono text-xs sm:text-[13px] font-medium text-sky-900 dark:text-sky-200 overflow-x-auto leading-relaxed">
                        {entry.body}
                      </div>
                      {entry.context && (
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                          {entry.context}
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="text-xs sm:text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {entry.body}
                    </p>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {entry.topicName}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenLesson(entry.topicId)}
                    className="text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Open Lesson
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {hasMore && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="min-h-[42px] px-5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#11141C] text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-indigo-400 cursor-pointer"
          >
            Load more ({filtered.length - displayed.length} remaining)
          </button>
        </div>
      )}
    </div>
  );
};
