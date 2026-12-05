import React from 'react';
import {
  ArrowRight,
  Brain,
  Cpu,
  Layers,
  LayoutTemplate,
  ListChecks,
  Repeat,
  Server,
  Sparkles,
  Target,
} from 'lucide-react';

const FLOW_STEPS = [
  { label: 'User Intent', sub: 'Natural language / demo' },
  { label: 'Intent Detection', sub: 'NLP rule + optional AI' },
  { label: 'Context Analysis', sub: 'Screen, urgency, a11y' },
  { label: 'Component Prioritization', sub: 'Weighted scoring' },
  { label: 'Workflow Generation', sub: 'Actionable steps' },
  { label: 'Adaptive UI Transformation', sub: 'Layout, nav, controls' },
  { label: 'User Feedback', sub: 'Pin, hide, 👍 / 👎' },
  { label: 'Improved Adaptation', sub: 'Learned bias weights' },
];

export const AboutView: React.FC<{ onTryDemo: () => void }> = ({
  onTryDemo,
}) => {
  return (
    <div className="space-y-6 pb-8">
      {/* Hero */}
      <div className="wm-card rounded-2xl border border-indigo-500/25 bg-gradient-to-br from-indigo-600/10 via-white to-violet-600/10 dark:from-indigo-500/15 dark:via-[#111520] dark:to-fuchsia-500/10 p-6 md:p-8 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
              <Sparkles className="w-3.5 h-3.5" />
              SNH&apos;26 SpectoV National Hackathon · Challenge SNH-WD-02
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              WebMorph — Interfaces That Reconfigure Around User Intent
            </h1>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-300">
              Instead of forcing every user through a static layout, WebMorph
              treats the user interface as a living, intent-aware workspace that
              reorganizes information hierarchy, navigation, density, workflows,
              and controls in real time.
            </p>
          </div>
          <button
            type="button"
            onClick={onTryDemo}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm"
          >
            <span>Launch Live Workspace</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Visual Flow */}
      <div className="wm-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] p-6 shadow-soft">
        <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Layers className="w-4 h-4 text-indigo-500" />
          How WebMorph Works — Closed-Loop Adaptive Pipeline
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          {FLOW_STEPS.map((step, idx) => (
            <React.Fragment key={step.label}>
              <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/5 dark:bg-indigo-500/10 px-3.5 py-2.5 min-w-[140px]">
                <div className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  STAGE {idx + 1}
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                  {step.label}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {step.sub}
                </div>
              </div>
              {idx < FLOW_STEPS.length - 1 && (
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 hidden sm:block" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 7 Explanation Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="wm-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] p-5 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Target className="w-4 h-4 text-rose-500" />
            1. The Problem
          </div>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Enterprise SaaS dashboards lock every persona into a single static
            grid. Whether an engineer is triaging a payment outage at 10 AM or a
            VP is preparing a monthly revenue report, they face identical
            navigation, buried controls, and visual noise—causing slow response
            times and high cognitive load.
          </p>
        </div>

        <div className="wm-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] p-5 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            2. The Solution
          </div>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            WebMorph replaces static screens with an intent-driven workspace.
            Entering a natural-language goal immediately rewrites the dashboard
            title, sidebar navigation, widget priority, layout topology,
            contextual actions, and step-by-step execution workflow—not a
            chatbot, but a self-reconfiguring operational interface.
          </p>
        </div>

        <div className="wm-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] p-5 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Brain className="w-4 h-4 text-violet-500" />
            3. How Intent Detection Works
          </div>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Commands are processed by a dual-path Intent Engine. When an AI API
            key (Gemini or OpenAI) is configured on the Express backend, it
            performs semantic classification; otherwise, a zero-latency local
            NLP rule engine extracts domain keywords, phrase patterns,
            timeframes, entities, urgency levels, and cross-domain hybrid widget
            boosts completely offline.
          </p>
        </div>

        <div className="wm-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] p-5 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Cpu className="w-4 h-4 text-emerald-500" />
            4. How Dynamic Component Prioritization Works
          </div>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            All 12 operational and analytics widgets carry a continuous priority
            score: <code className="font-mono">Final = Base(Mode) + ContextBoost(Urgency, Keywords) + FeedbackBoost(Learned) + PinBoost</code>.
            Widgets above the viewport/accessibility capacity threshold are
            promoted into primary spans, while low-relevance widgets are
            minimized to a collapsible dock.
          </p>
        </div>

        <div className="wm-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] p-5 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <LayoutTemplate className="w-4 h-4 text-sky-500" />
            5. How the Interface Transformation Engine Works
          </div>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            The Morph Engine selects a structural layout topology (
            <em>Investigation</em>, <em>Analytical</em>, <em>Cohort</em>,{' '}
            <em>Telemetry</em>, <em>Triage</em>, or <em>Mobile-Focus</em>),
            swaps sidebar navigation routes, spawns contextual action buttons,
            generates a 4–6 step interactive workflow, and animates transitions
            via Framer Motion while respecting Reduced Animation and
            Accessibility profiles.
          </p>
        </div>

        <div className="wm-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] p-5 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Repeat className="w-4 h-4 text-amber-500" />
            6. How Feedback Improves Personalization
          </div>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Every 👍 Helpful, 👎 Not Helpful, Pin, Hide, and Move action updates
            per-intent learned widget weights persisted to MongoDB/JSON &amp;
            localStorage. Future invocations of the same intent automatically
            promote widgets you preferred and demote clutter you hid.
          </p>
        </div>

        <div className="wm-card md:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111520] p-5 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Server className="w-4 h-4 text-cyan-500" />
            7. Technology Architecture
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 p-3 border border-slate-200 dark:border-slate-800">
              <div className="font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-1.5">
                <ListChecks className="w-3.5 h-3.5 text-indigo-500" />
                Frontend Adaptive Shell
              </div>
              <p className="text-slate-600 dark:text-slate-400">
                React 18, TypeScript, Vite, Tailwind CSS, Framer Motion layout
                transitions, Recharts data visualizations, Lucide icons.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 p-3 border border-slate-200 dark:border-slate-800">
              <div className="font-bold text-slate-900 dark:text-white mb-1">
                Morph &amp; Adaptation Engines
              </div>
              <p className="text-slate-600 dark:text-slate-400">
                Client-side deterministic NLP classifier, priority scorer,
                topology allocator, workflow builder, and reinforcement weight
                updater.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 p-3 border border-slate-200 dark:border-slate-800">
              <div className="font-bold text-slate-900 dark:text-white mb-1">
                Backend &amp; Dual Persistence
              </div>
              <p className="text-slate-600 dark:text-slate-400">
                Node.js + Express REST API (`/api/intent`, `/api/history`,
                `/api/preferences`, `/api/feedback`) with MongoDB support +
                automatic JSON file &amp; localStorage fallback.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
