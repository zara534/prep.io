import React from 'react';
import { Check, Clock, RotateCcw } from 'lucide-react';
import {
  ALL_TOPICS,
  SUBJECTS,
  TopicStatus,
} from '../data/syllabus';

interface RevisionViewProps {
  getStatus: (topicId: string) => TopicStatus;
  onSetStatus: (topicId: string, status: TopicStatus) => void;
  onQuickLogTopic: (topicId: string) => void;
  onBrowseSubjects: () => void;
}

export const RevisionView: React.FC<RevisionViewProps> = ({
  getStatus,
  onSetStatus,
  onQuickLogTopic,
  onBrowseSubjects,
}) => {
  const revisionGroups = SUBJECTS.map((subject) => ({
    subject,
    topics: subject.ss.flat().filter((t) => getStatus(t.id) === 2),
  })).filter((group) => group.topics.length > 0);

  const studyingTopics = ALL_TOPICS.filter((t) => getStatus(t.id) === 1);
  const revisionCount = revisionGroups.reduce((sum, g) => sum + g.topics.length, 0);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="font-display text-xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          Revision Centre
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 sm:mt-1 tabular-nums">
          {revisionCount} {revisionCount === 1 ? 'topic' : 'topics'} queued for revision ·{' '}
          {studyingTopics.length} currently studying
        </p>
      </div>

      {/* Flagged for Revision */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 min-w-0">
        <div className="mb-4">
          <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
            Needs Revision
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Topics you flagged to review before exam day.
          </p>
        </div>

        {revisionGroups.length > 0 ? (
          <div className="space-y-5">
            {revisionGroups.map(({ subject, topics }) => (
              <div key={subject.index}>
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  {subject.name} · {topics.length}
                </h3>
                <div className="divide-y divide-slate-100 dark:divide-slate-800/80 border-t border-slate-100 dark:border-slate-800/80">
                  {topics.map((topic) => (
                    <div
                      key={topic.id}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-[13px] sm:text-sm font-medium text-slate-900 dark:text-slate-100 leading-snug">
                          {topic.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                          SS{topic.ssLevel}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onQuickLogTopic(topic.id)}
                          className="min-h-[34px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                        >
                          <Clock className="w-3.5 h-3.5" />
                          <span>Log</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onSetStatus(topic.id, 3)}
                          className="min-h-[34px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-500/25 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Mark Done</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 sm:py-10 text-center">
            <RotateCcw className="w-6 h-6 mx-auto text-slate-300 dark:text-slate-600 mb-2" />
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Revision queue is clear
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Set any topic’s status to Revision in All Subjects to collect it here.
            </p>
            <button
              type="button"
              onClick={onBrowseSubjects}
              className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              Browse Subjects
            </button>
          </div>
        )}
      </section>

      {/* Currently Studying */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 sm:p-6 min-w-0">
        <div className="mb-4">
          <h2 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
            Currently Studying
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Active topics you are working through right now.
          </p>
        </div>

        {studyingTopics.length > 0 ? (
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {studyingTopics.map((topic) => (
              <div
                key={topic.id}
                className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3"
              >
                <div className="min-w-0">
                  <p className="text-[13px] sm:text-sm font-medium text-slate-900 dark:text-slate-100 leading-snug">
                    {topic.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                    {SUBJECTS[topic.subIndex].shortName} · SS{topic.ssLevel}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSetStatus(topic.id, 2)}
                    className="min-h-[34px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-500/25 text-xs font-medium whitespace-nowrap cursor-pointer"
                  >
                    Revise
                  </button>
                  <button
                    type="button"
                    onClick={() => onSetStatus(topic.id, 3)}
                    className="min-h-[34px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-500/25 text-xs font-medium whitespace-nowrap cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              No active topics
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Mark a topic as Studying or log a study session to track it here.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
