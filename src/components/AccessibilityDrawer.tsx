import React from 'react';
import {
  Accessibility,
  Contrast,
  Keyboard,
  LayoutList,
  Monitor,
  Smartphone,
  Sparkles,
  Tablet,
  Type,
  X,
} from 'lucide-react';
import {
  AccessibilitySettings,
  ScreenSizeMode,
} from '../types/webmorph';

interface AccessibilityDrawerProps {
  open: boolean;
  settings: AccessibilitySettings;
  screenMode: ScreenSizeMode;
  onClose: () => void;
  onChangeSettings: (next: AccessibilitySettings) => void;
  onChangeScreenMode: (mode: ScreenSizeMode) => void;
}

export const AccessibilityDrawer: React.FC<AccessibilityDrawerProps> = ({
  open,
  settings,
  screenMode,
  onClose,
  onChangeSettings,
  onChangeScreenMode,
}) => {
  if (!open) return null;

  const toggle = (key: keyof Omit<AccessibilitySettings, 'density'>) => {
    onChangeSettings({ ...settings, [key]: !settings[key] });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <aside
        className="relative z-10 w-full max-w-md bg-white dark:bg-[#0D1017] border-l border-slate-200 dark:border-slate-800 h-full overflow-y-auto p-5 space-y-5 shadow-2xl"
        aria-label="Accessibility and Context Adaptation Settings"
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Accessibility className="w-5 h-5 text-indigo-500" />
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Accessibility &amp; Context Controls
              </h2>
              <p className="text-[11px] text-slate-500">
                Changes dynamically adapt layout density, hierarchy, and motion.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close accessibility drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Device Context Simulator */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Device &amp; Screen Space Context
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {(
              [
                { id: 'auto', label: 'Auto', icon: Sparkles },
                { id: 'desktop', label: 'Desktop', icon: Monitor },
                { id: 'tablet', label: 'Tablet', icon: Tablet },
                { id: 'mobile', label: 'Mobile', icon: Smartphone },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = screenMode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeScreenMode(item.id)}
                  className={`flex flex-col items-center gap-1 rounded-xl border py-2.5 px-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-indigo-500 bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500">
            Mobile context goes beyond CSS resizing: it switches to
            single-column <code className="font-mono">mobile-focus</code>{' '}
            topology and suppresses secondary charts.
          </p>
        </div>

        {/* Density */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Information Density
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['comfortable', 'compact'] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => onChangeSettings({ ...settings, density: d })}
                className={`rounded-xl border py-2.5 px-3 text-xs font-semibold capitalize transition-colors ${
                  settings.density === d
                    ? 'border-indigo-500 bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {d} Density
              </button>
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-2.5">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Accessibility Adaptations
          </label>

          {[
            {
              key: 'largeText' as const,
              title: 'Large Text Scaling',
              desc: 'Increases base typography and readability across cards.',
              icon: Type,
            },
            {
              key: 'highContrast' as const,
              title: 'High Contrast Mode',
              desc: 'Applies crisp high-contrast surfaces and borders.',
              icon: Contrast,
            },
            {
              key: 'reducedAnimation' as const,
              title: 'Reduced Animation',
              desc: 'Disables spring motion and layout sliding transitions.',
              icon: Sparkles,
            },
            {
              key: 'simplifiedLayout' as const,
              title: 'Simplified Layout (Cognitive Mode)',
              desc: 'Limits workspace to top 3 essential widgets in 1 column.',
              icon: LayoutList,
            },
            {
              key: 'keyboardNavigation' as const,
              title: 'Enhanced Keyboard Navigation',
              desc: 'Persistent focus rings and shortcut hints (Cmd/Ctrl+K).',
              icon: Keyboard,
            },
          ].map((item) => {
            const Icon = item.icon;
            const enabled = settings[item.key];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => toggle(item.key)}
                className={`w-full flex items-center justify-between gap-3 rounded-xl border p-3 text-left transition-colors ${
                  enabled
                    ? 'border-indigo-500 bg-indigo-500/10'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <Icon className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {item.desc}
                    </div>
                  </div>
                </div>
                <span
                  className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    enabled
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {enabled ? 'ON' : 'OFF'}
                </span>
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );
};
