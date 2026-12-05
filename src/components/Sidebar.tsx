import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Accessibility,
  BookOpen,
  History,
  Layers,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  AppSection,
  IntentMode,
  NavItem,
  UrgencyLevel,
} from '../types/webmorph';
import { IconResolver } from './IconResolver';

interface SidebarProps {
  mode: IntentMode;
  urgency: UrgencyLevel;
  navigation: NavItem[];
  activeNavId: string;
  activeSection: AppSection;
  historyCount: number;
  reducedAnimation: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectNav: (navId: string) => void;
  onSelectSection: (section: AppSection) => void;
  onOpenAccessibility: () => void;
}

const MODE_LABELS: Record<IntentMode, string> = {
  default: 'Default Workspace',
  failed_transactions: 'Failed Transaction Mode',
  sales_analysis: 'Sales Analysis Mode',
  customer_retention: 'Customer Analysis Mode',
  system_health: 'System Health Mode',
  urgent_tasks: 'Urgent Triage Mode',
};

const URGENCY_BADGE: Record<UrgencyLevel, string> = {
  low: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
  medium: 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
  high: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  critical: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300',
};

export const Sidebar: React.FC<SidebarProps> = ({
  mode,
  urgency,
  navigation,
  activeNavId,
  activeSection,
  historyCount,
  reducedAnimation,
  mobileOpen,
  onCloseMobile,
  onSelectNav,
  onSelectSection,
  onOpenAccessibility,
}) => {
  const sidebarBody = (
    <div className="flex flex-col h-full bg-white dark:bg-[#0D1017] border-r border-slate-200 dark:border-slate-800/80 w-68 lg:w-64 select-none">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-slate-200 dark:border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 flex items-center justify-center text-white shadow-md">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold tracking-tight text-slate-900 dark:text-white">
                WebMorph
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold">
                v2.0
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Intent-Adaptive UI
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Close navigation"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Active Mode Indicator */}
      <div className="px-3 pt-4 pb-2">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 p-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Morphed Navigation
            </span>
            <span
              className={`text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded-md ${URGENCY_BADGE[urgency]}`}
            >
              {urgency}
            </span>
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
            <span className="truncate">{MODE_LABELS[mode]}</span>
          </div>
        </div>
      </div>

      {/* Dynamic Task-Specific Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-5">
        <div>
          <div className="px-2 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Task Views ({navigation.length})
          </div>
          <AnimatePresence mode="wait">
            <motion.nav
              key={mode}
              initial={reducedAnimation ? false : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedAnimation ? undefined : { opacity: 0, x: 8 }}
              transition={{ duration: reducedAnimation ? 0 : 0.22 }}
              className="space-y-1"
              aria-label="Task-specific workspace navigation"
            >
              {navigation.map((item, idx) => {
                const isActive =
                  activeSection === 'workspace' && activeNavId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectSection('workspace');
                      onSelectNav(item.id);
                      onCloseMobile();
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                    }`}
                    title={item.description}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <IconResolver
                        name={item.iconName}
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-white' : 'text-slate-400'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {item.badge && (
                        <span
                          className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded-full ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                      <span
                        className={`text-[10px] font-mono ${
                          isActive ? 'text-indigo-200' : 'text-slate-400'
                        }`}
                      >
                        {idx + 1}
                      </span>
                    </div>
                  </button>
                );
              })}
            </motion.nav>
          </AnimatePresence>
        </div>

        {/* Platform Utility Navigation */}
        <div>
          <div className="px-2 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Adaptive System
          </div>
          <nav className="space-y-1" aria-label="System navigation">
            <button
              type="button"
              onClick={() => {
                onSelectSection('history');
                onCloseMobile();
              }}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                activeSection === 'history'
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <History className="w-4 h-4" />
                <span>Task History</span>
              </span>
              <span className="text-[11px] font-mono px-1.5 py-0.5 rounded-md bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {historyCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectSection('customization');
                onCloseMobile();
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                activeSection === 'customization'
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Adaptation & Weights</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onOpenAccessibility();
                onCloseMobile();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors"
            >
              <Accessibility className="w-4 h-4" />
              <span>Accessibility Profile</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectSection('about');
                onCloseMobile();
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                activeSection === 'about'
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>About WebMorph</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800/80 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
        <span>SNH-WD-02 Track 2</span>
        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Engine Ready
        </span>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0">{sidebarBody}</aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full">{sidebarBody}</div>
        </div>
      )}
    </>
  );
};
