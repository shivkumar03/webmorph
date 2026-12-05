import React from 'react';
import {
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { WIDGET_CATALOG } from '../engine/morphEngine';
import { IntentMode, UserPreferences, WidgetId } from '../types/webmorph';

interface CustomizationViewProps {
  preferences: UserPreferences;
  activeMode: IntentMode;
  onResetAllPreferences: () => void;
  onUnhideWidget: (mode: IntentMode, id: WidgetId) => void;
}

export const CustomizationView: React.FC<CustomizationViewProps> = ({
  preferences,
  activeMode,
  onResetAllPreferences,
  onUnhideWidget,
}) => {
  const learnedEntries = Object.entries(preferences.learnedWeights || {}) as [
    IntentMode,
    Partial<Record<WidgetId, number>>,
  ][];
  const hiddenForActive = preferences.hiddenByMode[activeMode] || [];
  const pinnedForActive = preferences.pinnedByMode[activeMode] || [];

  return (
    <div className="space-y-4">
      <div className="wm-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] p-5 flex flex-wrap items-center justify-between gap-3 shadow-soft">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <SlidersHorizontal className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">
              Feedback Learning &amp; Layout Preferences
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Inspect how your 👍/👎 feedback, pins, and hidden widgets reshape
              future UI transformations.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onResetAllPreferences}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset All Learned Weights
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="wm-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] p-4">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <ThumbsUp className="w-4 h-4 text-emerald-500" /> Helpful Signals
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {preferences.feedbackStats.helpfulCount}
          </div>
        </div>
        <div className="wm-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] p-4">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <ThumbsDown className="w-4 h-4 text-rose-500" /> Adjustment Signals
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {preferences.feedbackStats.notHelpfulCount}
          </div>
        </div>
        <div className="wm-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] p-4">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-indigo-500" /> Pinned in Active
            Mode
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {pinnedForActive.length}
          </div>
        </div>
      </div>

      {/* Hidden Widgets for Active Mode */}
      <div className="wm-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] p-5 space-y-3">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">
          Manually Hidden Widgets ({activeMode})
        </h2>
        {hiddenForActive.length === 0 ? (
          <p className="text-xs text-slate-500">
            No widgets are manually hidden in this mode.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {hiddenForActive.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => onUnhideWidget(activeMode, id)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-500"
              >
                <span>Restore {WIDGET_CATALOG[id]?.title || id}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Learned Weights Matrix */}
      <div className="wm-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] p-5 space-y-3">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">
          Learned Priority Modifiers by Intent Mode
        </h2>
        {learnedEntries.length === 0 ? (
          <p className="text-xs text-slate-500">
            Click 👍 Helpful or 👎 Not Helpful on any morphed workspace to
            train WebMorph&apos;s adaptive priority weights.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {learnedEntries.map(([mode, weights]) => (
              <div
                key={mode}
                className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-2"
              >
                <div className="text-xs font-mono font-bold uppercase text-indigo-600 dark:text-indigo-400">
                  {mode}
                </div>
                <div className="space-y-1">
                  {Object.entries(weights || {}).map(([wId, score]) => (
                    <div
                      key={wId}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="text-slate-700 dark:text-slate-300">
                        {WIDGET_CATALOG[wId as WidgetId]?.title || wId}
                      </span>
                      <span
                        className={`font-mono font-bold ${
                          (score || 0) >= 0
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-500'
                        }`}
                      >
                        {(score || 0) >= 0 ? `+${score}` : score}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
