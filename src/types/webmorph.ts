export type IntentMode =
  | 'default'
  | 'failed_transactions'
  | 'sales_analysis'
  | 'customer_retention'
  | 'system_health'
  | 'urgent_tasks';

export type UrgencyLevel = 'low' | 'medium' | 'high' | 'critical';

export type LayoutTopology =
  | 'executive'
  | 'investigation'
  | 'analytical'
  | 'cohort'
  | 'telemetry'
  | 'triage'
  | 'mobile-focus';

export type WidgetId =
  | 'revenue-analytics'
  | 'failed-transactions'
  | 'customer-growth'
  | 'conversion-rate'
  | 'system-health'
  | 'recent-activity'
  | 'performance-metrics'
  | 'alerts'
  | 'task-manager'
  | 'reports'
  | 'root-cause'
  | 'customer-insights';

export type ScreenSizeMode = 'auto' | 'desktop' | 'tablet' | 'mobile';
export type ActualViewportClass = 'desktop' | 'tablet' | 'mobile';

export type DensityMode = 'comfortable' | 'compact';

export type AppSection =
  | 'workspace'
  | 'history'
  | 'customization'
  | 'about';

export interface AccessibilitySettings {
  largeText: boolean;
  highContrast: boolean;
  reducedAnimation: boolean;
  simplifiedLayout: boolean;
  keyboardNavigation: boolean;
  density: DensityMode;
}

export interface DetectedIntent {
  id: string;
  rawInput: string;
  mode: IntentMode;
  category: string;
  dashboardTitle: string;
  dashboardSubtitle: string;
  urgency: UrgencyLevel;
  confidence: number;
  keywords: string[];
  timeframe: string;
  entities: string[];
  detectionSource: 'rule-engine' | 'ai-api' | 'demo-preset' | 'restored';
  reasoning: string;
  timestamp: string;
}

export interface NavItem {
  id: string;
  label: string;
  description: string;
  iconName: string;
  focusWidgets: WidgetId[];
  badge?: string;
}

export interface ContextualAction {
  id: string;
  label: string;
  variant: 'primary' | 'secondary' | 'danger';
  iconName: string;
  actionType:
    | 'retry-failed'
    | 'export-report'
    | 'create-incident'
    | 'launch-winback'
    | 'ack-alerts'
    | 'add-task'
    | 'run-diagnostics'
    | 'reset-layout';
}

export interface WorkflowStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  targetWidget: WidgetId;
  targetNavId: string;
  actionLabel?: string;
  completed: boolean;
}

export interface WidgetPriorityInfo {
  id: WidgetId;
  title: string;
  subtitle: string;
  baseScore: number;
  contextBoost: number;
  feedbackBoost: number;
  finalScore: number;
  visible: boolean;
  minimized: boolean;
  pinned: boolean;
  span: 'full' | 'two-thirds' | 'half' | 'third';
  reason: string;
}

export interface MorphedConfiguration {
  intent: DetectedIntent;
  topology: LayoutTopology;
  navigation: NavItem[];
  activeNavId: string;
  contextualActions: ContextualAction[];
  widgets: WidgetPriorityInfo[];
  workflow: WorkflowStep[];
  summaryMetrics: {
    label: string;
    value: string;
    delta: string;
    trend: 'up' | 'down' | 'neutral';
    highlight?: boolean;
  }[];
  adaptationNotes: string[];
}

export interface UserPreferences {
  pinnedByMode: Partial<Record<IntentMode, WidgetId[]>>;
  hiddenByMode: Partial<Record<IntentMode, WidgetId[]>>;
  customOrderByMode: Partial<Record<IntentMode, WidgetId[]>>;
  /** Learned score deltas per mode -> widgetId */
  learnedWeights: Partial<Record<IntentMode, Partial<Record<WidgetId, number>>>>;
  feedbackStats: {
    helpfulCount: number;
    notHelpfulCount: number;
    lastUpdated: string | null;
  };
}

export interface TaskHistoryEntry {
  id: string;
  intent: DetectedIntent;
  activeNavId: string;
  workflow: WorkflowStep[];
  feedback: 'helpful' | 'not_helpful' | null;
  pinnedWidgets: WidgetId[];
  hiddenWidgets: WidgetId[];
  widgetOrder: WidgetId[];
  createdAt: string;
}

export interface FailedTransactionRecord {
  id: string;
  customer: string;
  email: string;
  amount: number;
  currency: string;
  gateway: 'Stripe US-East' | 'Adyen EU' | 'Razorpay IN' | 'PayPal Express';
  errorCode: string;
  reason: string;
  timestamp: string;
  retried: boolean;
  status: 'failed' | 'retrying' | 'recovered';
}

export interface TaskItem {
  id: string;
  title: string;
  owner: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  due: string;
  category: string;
  completed: boolean;
  slaRisk: boolean;
}

export interface AlertItem {
  id: string;
  title: string;
  source: string;
  severity: 'critical' | 'warning' | 'info';
  timestamp: string;
  acknowledged: boolean;
  relatedMode: IntentMode;
}

export interface ChurnCustomer {
  id: string;
  name: string;
  plan: 'Enterprise' | 'Growth' | 'Pro';
  mrr: number;
  daysInactive: number;
  lastOrderDate: string;
  churnRisk: number;
  primaryReason: string;
  winbackSent: boolean;
}
