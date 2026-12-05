import React from 'react';
import {
  CheckCircle2,
  Clock,
  History,
  RotateCcw,
  ThumbsDown,
  ThumbsUp,
  Trash2,
} from 'lucide-react';
import { TaskHistoryEntry } from '../types/webmorph';

interface HistoryViewProps {
  history: TaskHistoryEntry[];
  onRestore: (entry: TaskHistoryEntry) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  history,
  onRestore,
  onDelete,
  onClearAll,
}) => {
  return (
    <div className="space-y-4">
      <div className="wm-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] p-5 flex flex-wrap items-center justify-between gap-3 shadow-soft">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">
              Task &amp; Interaction History
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Restore any prior morphed workspace along with its completed
              workflow steps and layout state.
            </p>
          </div>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 hover:bg-rose-600 hover:text-white text-rose-600 dark:text-rose-300 px-3 py-1.5 text-xs font-semibold transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear History
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="wm-card rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            No saved intent sessions yet.
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Submit an intent command or click a Demo Scenario to record a
            restorable workspace snapshot.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {history.map((entry) => {
            const doneSteps = entry.workflow.filter((w) => w.completed).length;
            const totalSteps = entry.workflow.length;
            const pct = totalSteps
              ? Math.round((doneSteps / totalSteps) * 100)
              : 0;
            return (
              <div
                key={entry.id}
                className="wm-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] p-4 shadow-soft flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                      {entry.intent.category}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(entry.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      &ldquo;{entry.intent.rawInput}&rdquo;
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Workspace: {entry.intent.dashboardTitle} · Urgency:{' '}
                      <span className="uppercase font-semibold">
                        {entry.intent.urgency}
                      </span>
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        Workflow Progress: {doneSteps}/{totalSteps} steps ({pct}%)
                      </span>
                      {entry.feedback === 'helpful' && (
                        <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
                          <ThumbsUp className="w-3 h-3" /> Helpful
                        </span>
                      )}
                      {entry.feedback === 'not_helpful' && (
                        <span className="inline-flex items-center gap-1 text-rose-500 font-semibold">
                          <ThumbsDown className="w-3 h-3" /> Not Helpful
                        </span>
                      )}
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-emerald-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onRestore(entry)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Restore Workspace
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(entry.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                    aria-label="Delete history entry"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
