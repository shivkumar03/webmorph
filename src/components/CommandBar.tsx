import React, { useEffect, useRef, useState } from 'react';
import {
  Command,
  RotateCcw,
  Sparkles,
  Wand2,
  Zap,
  TrendingUp,
  Users,
  Activity,
  AlertTriangle,
} from 'lucide-react';
import { IntentMode } from '../types/webmorph';

export interface DemoScenario {
  id: string;
  label: string;
  badge: string;
  prompt: string;
  mode: IntentMode;
  accentClass: string;
  icon: React.ReactNode;
}

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: 'demo-1',
    label: 'Investigate Failed Transactions',
    badge: 'DEMO 1',
    prompt: "Investigate today's failed transactions.",
    mode: 'failed_transactions',
    accentClass:
      'hover:border-rose-500/60 hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-300',
    icon: <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />,
  },
  {
    id: 'demo-2',
    label: 'Analyze Sales Performance',
    badge: 'DEMO 2',
    prompt: 'Analyze sales performance this month.',
    mode: 'sales_analysis',
    accentClass:
      'hover:border-emerald-500/60 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-300',
    icon: <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />,
  },
  {
    id: 'demo-3',
    label: 'Customer Retention Analysis',
    badge: 'DEMO 3',
    prompt: 'Find customers who stopped purchasing.',
    mode: 'customer_retention',
    accentClass:
      'hover:border-amber-500/60 hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-300',
    icon: <Users className="w-3.5 h-3.5 text-amber-500" />,
  },
  {
    id: 'demo-4',
    label: 'Monitor System Health',
    badge: 'DEMO 4',
    prompt: 'Monitor system performance.',
    mode: 'system_health',
    accentClass:
      'hover:border-cyan-500/60 hover:bg-cyan-500/10 hover:text-cyan-600 dark:hover:text-cyan-300',
    icon: <Activity className="w-3.5 h-3.5 text-cyan-500" />,
  },
  {
    id: 'demo-5',
    label: 'Urgent Tasks',
    badge: 'DEMO 5',
    prompt: 'Show urgent tasks.',
    mode: 'urgent_tasks',
    accentClass:
      'hover:border-violet-500/60 hover:bg-violet-500/10 hover:text-violet-600 dark:hover:text-violet-300',
    icon: <Zap className="w-3.5 h-3.5 text-violet-500" />,
  },
];

const SUGGESTION_PROMPTS = [
  "Investigate today's failed transactions.",
  'Analyze sales performance this month.',
  'Find customers who stopped purchasing.',
  'Monitor system performance.',
  'Prepare a report of revenue.',
  'Show urgent tasks.',
];

interface CommandBarProps {
  currentInput: string;
  activeMode: IntentMode;
  isMorphing: boolean;
  onSubmitIntent: (
    query: string,
    source?: 'rule-engine' | 'demo-preset'
  ) => void;
  onResetDefault: () => void;
}

export const CommandBar: React.FC<CommandBarProps> = ({
  currentInput,
  activeMode,
  isMorphing,
  onSubmitIntent,
  onResetDefault,
}) => {
  const [value, setValue] = useState(currentInput);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue(currentInput);
  }, [currentInput]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    onSubmitIntent(value.trim(), 'rule-engine');
    setFocused(false);
  };

  return (
    <div className="space-y-3">
      <form onSubmit={handleSubmit} className="relative">
        <div
          className={`flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 transition-all bg-white dark:bg-[#111520] ${
            focused
              ? 'border-indigo-500 ring-4 ring-indigo-500/15 shadow-glow'
              : 'border-slate-200 dark:border-slate-800 shadow-soft'
          }`}
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0">
            <Sparkles className={`w-4 h-4 ${isMorphing ? 'animate-spin' : ''}`} />
          </div>

          <input
            ref={inputRef}
            type="text"
            value={value}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 180)}
            onChange={(e) => setValue(e.target.value)}
            placeholder='Describe your intent — e.g. "Investigate today’s failed transactions" or "Prepare a report of revenue"'
            aria-label="Intent Command Bar"
            className="w-full bg-transparent text-sm md:text-base font-medium text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
          />

          <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-mono text-slate-500 dark:text-slate-400 shrink-0">
            <Command className="w-3 h-3" />
            <span>K</span>
          </div>

          <button
            type="submit"
            disabled={!value.trim() || isMorphing}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 px-4 py-2 text-xs md:text-sm font-semibold text-white transition-colors shrink-0 shadow-sm"
          >
            <Wand2 className="w-3.5 h-3.5" />
            <span>Morph UI</span>
          </button>

          {activeMode !== 'default' && (
            <button
              type="button"
              onClick={onResetDefault}
              title="Reset to Default Dashboard"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 transition-colors shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Default</span>
            </button>
          )}
        </div>

        {/* Autocomplete / Quick Intent Suggestions dropdown */}
        {focused && (
          <div className="absolute left-0 right-0 top-full mt-2 z-40 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] shadow-xl p-2">
            <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Natural-Language Intent Examples
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 mt-1">
              {SUGGESTION_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onMouseDown={() => {
                    setValue(prompt);
                    onSubmitIntent(prompt, 'rule-engine');
                    setFocused(false);
                  }}
                  className="flex items-center gap-2 text-left px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  <span className="truncate">{prompt}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </form>

      {/* Try Demo Scenarios Bar for Hackathon Judges */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
          Try Demo Scenarios:
        </span>
        {DEMO_SCENARIOS.map((demo) => {
          const isActive = activeMode === demo.mode;
          return (
            <button
              key={demo.id}
              type="button"
              onClick={() => {
                setValue(demo.prompt);
                onSubmitIntent(demo.prompt, 'demo-preset');
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition-all ${
                isActive
                  ? 'border-indigo-500 bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 shadow-sm ring-1 ring-indigo-500/30'
                  : `border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#111520]/80 text-slate-700 dark:text-slate-300 ${demo.accentClass}`
              }`}
            >
              {demo.icon}
              <span className="font-mono text-[10px] opacity-70">{demo.badge}</span>
              <span>{demo.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
