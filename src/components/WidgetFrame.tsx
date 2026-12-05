import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  EyeOff,
  Pin,
  PinOff,
  Sparkles,
} from 'lucide-react';
import { WidgetId, WidgetPriorityInfo } from '../types/webmorph';

interface WidgetFrameProps {
  info: WidgetPriorityInfo;
  rank: number;
  isHighlighted: boolean;
  compact: boolean;
  reducedAnimation: boolean;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onPinToggle: (id: WidgetId) => void;
  onHide: (id: WidgetId) => void;
  onMove: (id: WidgetId, direction: 'up' | 'down') => void;
  children: React.ReactNode;
}

const SPAN_CLASSES: Record<WidgetPriorityInfo['span'], string> = {
  full: 'col-span-12',
  'two-thirds': 'col-span-12 xl:col-span-8',
  half: 'col-span-12 lg:col-span-6',
  third: 'col-span-12 xl:col-span-4',
};

export const WidgetFrame: React.FC<WidgetFrameProps> = ({
  info,
  rank,
  isHighlighted,
  compact,
  reducedAnimation,
  canMoveUp,
  canMoveDown,
  onPinToggle,
  onHide,
  onMove,
  children,
}) => {
  return (
    <motion.section
      id={`widget-${info.id}`}
      layout={!reducedAnimation}
      initial={reducedAnimation ? false : { opacity: 0, y: 14, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reducedAnimation ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{
        duration: reducedAnimation ? 0 : 0.28,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`${SPAN_CLASSES[info.span]} wm-card rounded-2xl border bg-white dark:bg-[#111520] shadow-soft flex flex-col overflow-hidden transition-shadow ${
        isHighlighted
          ? 'border-indigo-500 ring-2 ring-indigo-500/35 shadow-glow'
          : info.pinned
          ? 'border-amber-400/70 dark:border-amber-500/50'
          : 'border-slate-200 dark:border-slate-800'
      }`}
    >
      {/* Header */}
      <div
        className={`flex items-start justify-between gap-2 border-b border-slate-100 dark:border-slate-800/80 ${
          compact ? 'px-3.5 py-2.5' : 'px-5 py-3.5'
        }`}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-mono font-bold text-slate-600 dark:text-slate-300">
              {rank}
            </span>
            <h3 className="text-sm md:text-[15px] font-bold text-slate-900 dark:text-white truncate">
              {info.title}
            </h3>
            <span
              className="inline-flex items-center gap-1 rounded-md bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-mono font-semibold text-indigo-600 dark:text-indigo-400"
              title={info.reason}
            >
              Score {info.finalScore}
            </span>
            {info.feedbackBoost !== 0 && (
              <span className="inline-flex items-center gap-0.5 rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                <Sparkles className="w-2.5 h-2.5" />
                {info.feedbackBoost > 0
                  ? `+${info.feedbackBoost} learned`
                  : `${info.feedbackBoost} learned`}
              </span>
            )}
            {info.pinned && (
              <span className="inline-flex items-center gap-0.5 rounded-md bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                Pinned
              </span>
            )}
          </div>
          {!compact && (
            <p className="wm-muted text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
              {info.subtitle}
            </p>
          )}
        </div>

        {/* Widget Adaptation Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onMove(info.id, 'up')}
            disabled={!canMoveUp}
            title="Move widget higher"
            aria-label={`Move ${info.title} up`}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onMove(info.id, 'down')}
            disabled={!canMoveDown}
            title="Move widget lower"
            aria-label={`Move ${info.title} down`}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onPinToggle(info.id)}
            title={info.pinned ? 'Unpin widget' : 'Pin widget to top'}
            aria-label={info.pinned ? `Unpin ${info.title}` : `Pin ${info.title}`}
            className={`p-1.5 rounded-lg transition-colors ${
              info.pinned
                ? 'text-amber-600 bg-amber-500/15 dark:text-amber-400'
                : 'text-slate-400 hover:text-amber-600 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {info.pinned ? (
              <PinOff className="w-3.5 h-3.5" />
            ) : (
              <Pin className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => onHide(info.id)}
            title="Hide widget"
            aria-label={`Hide ${info.title}`}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-500/10 transition-colors"
          >
            <EyeOff className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className={`flex-1 ${compact ? 'p-3.5' : 'p-5'}`}>{children}</div>
    </motion.section>
  );
};
