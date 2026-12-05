import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Cpu,
  Clock,
  Eye,
  RotateCcw,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import {
  ActualViewportClass,
  MorphedConfiguration,
} from '../types/webmorph';

interface IntentTelemetryBannerProps {
  config: MorphedConfiguration;
  viewport: ActualViewportClass;
  currentFeedback: 'helpful' | 'not_helpful' | null;
  feedbackMessage: string | null;
  onFeedback: (type: 'helpful' | 'not_helpful') => void;
  onResetLayout: () => void;
}

const URGENCY_STYLES = {
  low: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
  medium:
    'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
  high: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  critical:
    'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
};

export const IntentTelemetryBanner: React.FC<IntentTelemetryBannerProps> = ({
  config,
  viewport,
  currentFeedback,
  feedbackMessage,
  onFeedback,
  onResetLayout,
}) => {
  const [showInspector, setShowInspector] = useState(false);
  const { intent, topology, widgets, adaptationNotes } = config;
  const visibleCount = widgets.filter((w) => w.visible).length;
  const hiddenCount = widgets.filter((w) => w.minimized).length;

  return (
    <div className="wm-card rounded-2xl border border-indigo-500/25 bg-gradient-to-r from-indigo-500/5 via-white to-violet-500/5 dark:from-indigo-500/10 dark:via-[#111520] dark:to-violet-500/10 p-4 shadow-soft">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2 py-0.5 text-[11px] font-semibold text-white">
              <Sparkles className="w-3 h-3" />
              Detected Intent: {intent.category}
            </span>
            <span
              className={`inline-flex items-center rounded-lg border px-2 py-0.5 text-[11px] font-semibold uppercase ${
                URGENCY_STYLES[intent.urgency]
              }`}
            >
              Urgency: {intent.urgency}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2 py-0.5 text-[11px] font-mono text-slate-600 dark:text-slate-300">
              <Cpu className="w-3 h-3 text-indigo-500" />
              Topology: {topology} ({viewport})
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2 py-0.5 text-[11px] font-mono text-slate-600 dark:text-slate-300">
              <Clock className="w-3 h-3 text-emerald-500" />
              {intent.timeframe}
            </span>
            <span className="text-[11px] font-mono font-semibold text-emerald-600 dark:text-emerald-400">
              {intent.confidence}% match
            </span>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300">
            {intent.reasoning}
          </p>

          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            <span className="text-[11px] font-semibold text-slate-400">
              Keywords:
            </span>
            {intent.keywords.map((kw) => (
              <span
                key={kw}
                className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              >
                #{kw}
              </span>
            ))}
          </div>
        </div>

        {/* Feedback & Morph Inspector Controls */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1">
            <span className="px-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Layout helpful?
            </span>
            <button
              type="button"
              onClick={() => onFeedback('helpful')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                currentFeedback === 'helpful'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-emerald-500/10 hover:text-emerald-600'
              }`}
              title="Mark this morphed layout as helpful (reinforces top widgets)"
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>Helpful</span>
            </button>
            <button
              type="button"
              onClick={() => onFeedback('not_helpful')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                currentFeedback === 'not_helpful'
                  ? 'bg-rose-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-rose-500/10 hover:text-rose-600'
              }`}
              title="Mark as not helpful (adapts weights for future sessions)"
            >
              <ThumbsDown className="w-3.5 h-3.5" />
              <span>Not Helpful</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowInspector((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-indigo-500" />
            <span>
              Morph Inspector ({visibleCount} shown / {hiddenCount} hidden)
            </span>
            {showInspector ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onResetLayout}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 transition-colors"
            title="Reset pinned/hidden/custom order for this mode"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Layout</span>
          </button>
        </div>
      </div>

      {feedbackMessage && (
        <div className="mt-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
          Adaptive Learning Applied: {feedbackMessage}
        </div>
      )}

      {adaptationNotes.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {adaptationNotes.map((note) => (
            <span
              key={note}
              className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20"
            >
              {note}
            </span>
          ))}
        </div>
      )}

      {showInspector && (
        <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Real-Time Component Priority Scores (Sorted Highest → Lowest)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {widgets.map((w, i) => (
              <div
                key={w.id}
                className={`rounded-xl border px-3 py-2 text-xs ${
                  w.visible
                    ? 'border-indigo-500/30 bg-white dark:bg-slate-900/70'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/30 opacity-65'
                }`}
              >
                <div className="flex items-center justify-between font-semibold">
                  <span className="truncate">
                    #{i + 1} {w.title}
                  </span>
                  <span className="font-mono text-indigo-600 dark:text-indigo-400 ml-2">
                    {w.finalScore}
                  </span>
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 flex items-center justify-between">
                  <span className="truncate">{w.reason}</span>
                  <span className="ml-1 font-mono uppercase">
                    {w.visible ? 'Shown' : 'Hidden'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
