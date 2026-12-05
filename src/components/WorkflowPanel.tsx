import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  ListChecks,
  Sparkles,
} from 'lucide-react';
import { WorkflowStep } from '../types/webmorph';

interface WorkflowPanelProps {
  steps: WorkflowStep[];
  intentTitle: string;
  activeStepIndex: number;
  reducedAnimation: boolean;
  compact: boolean;
  onToggleStep: (stepId: string) => void;
  onSelectStep: (step: WorkflowStep, index: number) => void;
  onAdvanceNext: () => void;
}

export const WorkflowPanel: React.FC<WorkflowPanelProps> = ({
  steps,
  intentTitle,
  activeStepIndex,
  reducedAnimation,
  compact,
  onToggleStep,
  onSelectStep,
  onAdvanceNext,
}) => {
  const completedCount = steps.filter((s) => s.completed).length;
  const pct = steps.length ? Math.round((completedCount / steps.length) * 100) : 0;

  return (
    <div className="wm-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] shadow-soft overflow-hidden">
      <div
        className={`border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 ${
          compact ? 'px-4 py-3' : 'px-5 py-4'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <ListChecks className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Generated Action Workflow
              </h2>
              <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                {completedCount}/{steps.length} done ({pct}%)
              </span>
            </div>
            <p className="wm-muted text-xs text-slate-500 dark:text-slate-400">
              Auto-sequenced for: <span className="font-medium">{intentTitle}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-28 sm:w-36 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500"
              initial={false}
              animate={{ width: `${pct}%` }}
              transition={{ duration: reducedAnimation ? 0 : 0.35 }}
            />
          </div>
          {completedCount < steps.length && (
            <button
              type="button"
              onClick={onAdvanceNext}
              className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
            >
              <span>Complete Step & Next</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div
        className={`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5 ${
          compact ? 'p-3' : 'p-4'
        }`}
      >
        {steps.map((step, index) => {
          const isCurrent = index === activeStepIndex && !step.completed;
          return (
            <div
              key={step.id}
              className={`group rounded-xl border p-3 transition-all flex flex-col justify-between gap-2 ${
                step.completed
                  ? 'border-emerald-500/40 bg-emerald-500/5 dark:bg-emerald-500/10'
                  : isCurrent
                  ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-500/10 ring-1 ring-indigo-500/30'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <button
                  type="button"
                  onClick={() => onToggleStep(step.id)}
                  aria-label={`Mark step ${step.stepNumber} ${step.completed ? 'incomplete' : 'complete'}`}
                  className="mt-0.5 shrink-0 text-slate-400 hover:text-indigo-500 transition-colors"
                >
                  {step.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  ) : (
                    <Circle
                      className={`w-5 h-5 ${
                        isCurrent ? 'text-indigo-500' : 'text-slate-400'
                      }`}
                    />
                  )}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase text-indigo-600 dark:text-indigo-400">
                      Step {step.stepNumber}
                    </span>
                    {isCurrent && (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.2 rounded bg-indigo-600 text-white">
                        <Sparkles className="w-2.5 h-2.5" /> Active
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-xs font-semibold mt-0.5 ${
                      step.completed
                        ? 'line-through text-slate-500 dark:text-slate-400'
                        : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {step.title}
                  </p>
                  <p className="wm-muted text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                    {step.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-slate-200/70 dark:border-slate-800/70">
                <button
                  type="button"
                  onClick={() => onSelectStep(step, index)}
                  className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>{step.actionLabel || 'Focus Widget'}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleStep(step.id)}
                  className="text-[11px] font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  {step.completed ? 'Undo' : 'Done'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
