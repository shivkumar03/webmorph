import {
  AccessibilitySettings,
  IntentMode,
  TaskHistoryEntry,
  UserPreferences,
  WidgetId,
} from '../types/webmorph';

const PREFS_KEY = 'webmorph_user_preferences_v1';
const HISTORY_KEY = 'webmorph_task_history_v1';
const A11Y_KEY = 'webmorph_accessibility_v1';

export const DEFAULT_PREFERENCES: UserPreferences = {
  pinnedByMode: {},
  hiddenByMode: {},
  customOrderByMode: {},
  learnedWeights: {},
  feedbackStats: {
    helpfulCount: 0,
    notHelpfulCount: 0,
    lastUpdated: null,
  },
};

export const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  largeText: false,
  highContrast: false,
  reducedAnimation: false,
  simplifiedLayout: false,
  keyboardNavigation: false,
  density: 'comfortable',
};

export function loadPreferences(): UserPreferences {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    return { ...DEFAULT_PREFERENCES, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(prefs: UserPreferences): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // ignore storage quota errors
  }
  fetch('/api/preferences', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(prefs),
  }).catch(() => {});
}

export function loadHistory(): TaskHistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveHistoryList(history: TaskHistoryEntry[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {
    // ignore
  }
}

export async function syncHistoryEntryToBackend(
  entry: TaskHistoryEntry
): Promise<void> {
  try {
    await fetch('/api/history', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
    });
  } catch {
    // localStorage remains source of truth offline
  }
}

export async function updateHistoryEntryOnBackend(
  entry: TaskHistoryEntry
): Promise<void> {
  try {
    await fetch(`/api/history/${encodeURIComponent(entry.id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
    });
  } catch {
    // ignore
  }
}

export function loadAccessibility(): AccessibilitySettings {
  try {
    const raw = localStorage.getItem(A11Y_KEY);
    if (!raw) return DEFAULT_ACCESSIBILITY;
    return { ...DEFAULT_ACCESSIBILITY, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_ACCESSIBILITY;
  }
}

export function saveAccessibility(settings: AccessibilitySettings): void {
  try {
    localStorage.setItem(A11Y_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

/**
 * Applies adaptive learning from user feedback and layout interactions.
 * - 👍 Helpful reinforces pinned/top widgets (+8..+12) for future invocations of this intent mode.
 * - 👎 Not Helpful demotes the lowest-ranked top widget (-12) and boosts secondary diagnostic widgets (+10).
 * - Pinning/Moving widgets also teaches WebMorph positive affinity (+10/+6).
 */
export function applyFeedbackLearning(
  prefs: UserPreferences,
  mode: IntentMode,
  feedback: 'helpful' | 'not_helpful',
  visibleWidgetIds: WidgetId[]
): { updated: UserPreferences; summary: string } {
  const nextLearned = { ...(prefs.learnedWeights || {}) };
  const modeWeights: Partial<Record<WidgetId, number>> = {
    ...(nextLearned[mode] || {}),
  };

  if (feedback === 'helpful') {
    const topTwo = visibleWidgetIds.slice(0, 2);
    for (const id of topTwo) {
      modeWeights[id] = Math.min(40, (modeWeights[id] || 0) + 10);
    }
    const rest = visibleWidgetIds.slice(2, 4);
    for (const id of rest) {
      modeWeights[id] = Math.min(40, (modeWeights[id] || 0) + 4);
    }
    nextLearned[mode] = modeWeights;

    const updated: UserPreferences = {
      ...prefs,
      learnedWeights: nextLearned,
      feedbackStats: {
        helpfulCount: prefs.feedbackStats.helpfulCount + 1,
        notHelpfulCount: prefs.feedbackStats.notHelpfulCount,
        lastUpdated: new Date().toISOString(),
      },
    };
    return {
      updated,
      summary: `Reinforced top widgets (${topTwo.join(', ')}) +10 priority for future "${mode}" sessions.`,
    };
  }

  // Not Helpful -> shift weights away from current top-3rd widget toward alternative widgets
  const demoteTarget = visibleWidgetIds[1] || visibleWidgetIds[0];
  const promoteTarget: WidgetId =
    mode === 'failed_transactions'
      ? 'recent-activity'
      : mode === 'sales_analysis'
      ? 'customer-insights'
      : mode === 'customer_retention'
      ? 'revenue-analytics'
      : 'reports';

  if (demoteTarget) {
    modeWeights[demoteTarget] = Math.max(-35, (modeWeights[demoteTarget] || 0) - 14);
  }
  modeWeights[promoteTarget] = Math.min(40, (modeWeights[promoteTarget] || 0) + 16);
  nextLearned[mode] = modeWeights;

  const updated: UserPreferences = {
    ...prefs,
    learnedWeights: nextLearned,
    feedbackStats: {
      helpfulCount: prefs.feedbackStats.helpfulCount,
      notHelpfulCount: prefs.feedbackStats.notHelpfulCount + 1,
      lastUpdated: new Date().toISOString(),
    },
  };

  return {
    updated,
    summary: `Adjusted layout weights: demoted "${demoteTarget}" (-14) and boosted "${promoteTarget}" (+16) for "${mode}".`,
  };
}
