import {
  AccessibilitySettings,
  ActualViewportClass,
  ContextualAction,
  DetectedIntent,
  IntentMode,
  LayoutTopology,
  MorphedConfiguration,
  NavItem,
  UserPreferences,
  WidgetId,
  WidgetPriorityInfo,
  WorkflowStep,
} from '../types/webmorph';

interface WidgetMeta {
  id: WidgetId;
  title: string;
  subtitle: string;
  defaultSpan: 'full' | 'two-thirds' | 'half' | 'third';
}

export const WIDGET_CATALOG: Record<WidgetId, WidgetMeta> = {
  'failed-transactions': {
    id: 'failed-transactions',
    title: 'Failed Transactions Overview',
    subtitle: 'Decline volume, failure rate spike, and Recent Failed Payments queue',
    defaultSpan: 'two-thirds',
  },
  'root-cause': {
    id: 'root-cause',
    title: 'Root Cause Analysis',
    subtitle: 'Automated correlation across gateways, deploys, and error codes',
    defaultSpan: 'third',
  },
  alerts: {
    id: 'alerts',
    title: 'Alerts & Related Events',
    subtitle: 'Live correlated operational alerts and severity triage',
    defaultSpan: 'half',
  },
  'revenue-analytics': {
    id: 'revenue-analytics',
    title: 'Revenue Analytics',
    subtitle: 'Monthly revenue vs target, product lines, and run-rate trend',
    defaultSpan: 'two-thirds',
  },
  'conversion-rate': {
    id: 'conversion-rate',
    title: 'Conversion Rate & Funnel',
    subtitle: 'End-to-end checkout funnel conversion and stage drop-offs',
    defaultSpan: 'third',
  },
  'customer-growth': {
    id: 'customer-growth',
    title: 'Customer Growth & Retention',
    subtitle: 'Active accounts, cohort retention, churn curve, and NRR',
    defaultSpan: 'two-thirds',
  },
  'customer-insights': {
    id: 'customer-insights',
    title: 'Customer Insights & Churn Risk',
    subtitle: 'Customers who stopped purchasing and win-back interventions',
    defaultSpan: 'third',
  },
  'system-health': {
    id: 'system-health',
    title: 'System Health & Telemetry',
    subtitle: 'Service uptime matrix, CPU/memory load, and p95 latency',
    defaultSpan: 'two-thirds',
  },
  'performance-metrics': {
    id: 'performance-metrics',
    title: 'Performance & Gateway Metrics',
    subtitle: 'Throughput RPS, failure rate timeline, and gateway SLA latency',
    defaultSpan: 'half',
  },
  'task-manager': {
    id: 'task-manager',
    title: 'Task Manager & Action Queue',
    subtitle: 'Prioritized operational tasks, SLA deadlines, and resolution actions',
    defaultSpan: 'half',
  },
  'recent-activity': {
    id: 'recent-activity',
    title: 'Recent Activity & Audit Log',
    subtitle: 'Chronological deploys, vault rotations, and billing events',
    defaultSpan: 'half',
  },
  reports: {
    id: 'reports',
    title: 'Reports & Resolution Brief',
    subtitle: 'Auto-synthesized executive brief, recommendations, and export',
    defaultSpan: 'half',
  },
};

const BASE_SCORES_BY_MODE: Record<IntentMode, Record<WidgetId, number>> = {
  default: {
    'revenue-analytics': 94,
    'customer-growth': 86,
    'failed-transactions': 80,
    'system-health': 76,
    'conversion-rate': 72,
    alerts: 68,
    'task-manager': 64,
    reports: 60,
    'recent-activity': 56,
    'performance-metrics': 52,
    'customer-insights': 48,
    'root-cause': 40,
  },
  failed_transactions: {
    'failed-transactions': 99,
    'performance-metrics': 94, // Failure Rate & Gateway Latency
    'root-cause': 92,
    alerts: 88, // Related Events
    reports: 82, // Resolution Recommendations & Report
    'task-manager': 78,
    'recent-activity': 70,
    'system-health': 58,
    'conversion-rate': 44,
    'revenue-analytics': 30,
    'customer-growth': 20,
    'customer-insights': 18,
  },
  sales_analysis: {
    'revenue-analytics': 99,
    'conversion-rate': 93,
    reports: 88,
    'customer-growth': 79,
    'recent-activity': 64,
    'task-manager': 56,
    'customer-insights': 52,
    'failed-transactions': 38,
    'performance-metrics': 34,
    alerts: 28,
    'system-health': 22,
    'root-cause': 15,
  },
  customer_retention: {
    'customer-insights': 99,
    'customer-growth': 95,
    alerts: 82,
    'conversion-rate': 76,
    reports: 74,
    'task-manager': 70,
    'revenue-analytics': 62,
    'recent-activity': 46,
    'failed-transactions': 34,
    'system-health': 20,
    'performance-metrics': 18,
    'root-cause': 14,
  },
  system_health: {
    'system-health': 99,
    'performance-metrics': 95,
    alerts: 91,
    'root-cause': 84,
    'recent-activity': 76,
    'task-manager': 71,
    'failed-transactions': 60,
    reports: 52,
    'revenue-analytics': 24,
    'conversion-rate': 22,
    'customer-growth': 16,
    'customer-insights': 14,
  },
  urgent_tasks: {
    'task-manager': 99,
    alerts: 95,
    'root-cause': 84,
    'failed-transactions': 80,
    'system-health': 74,
    'recent-activity': 68,
    reports: 62,
    'customer-insights': 58,
    'performance-metrics': 46,
    'revenue-analytics': 26,
    'conversion-rate': 22,
    'customer-growth': 18,
  },
};

const NAVIGATION_BY_MODE: Record<IntentMode, NavItem[]> = {
  default: [
    {
      id: 'overview',
      label: 'Overview',
      description: 'Balanced operational pulse across revenue, customers, and reliability',
      iconName: 'LayoutGrid',
      focusWidgets: ['revenue-analytics', 'customer-growth', 'failed-transactions', 'system-health'],
    },
    {
      id: 'analytics',
      label: 'Analytics',
      description: 'Revenue performance, funnel conversion, and KPI benchmarks',
      iconName: 'TrendingUp',
      focusWidgets: ['revenue-analytics', 'conversion-rate', 'performance-metrics'],
    },
    {
      id: 'customers',
      label: 'Customers',
      description: 'Acquisition, retention health, and churn risk cohorts',
      iconName: 'Users',
      focusWidgets: ['customer-growth', 'customer-insights'],
    },
    {
      id: 'transactions',
      label: 'Transactions',
      description: 'Payment gateway flow, declines, and operational alerts',
      iconName: 'CreditCard',
      focusWidgets: ['failed-transactions', 'alerts', 'recent-activity'],
      badge: '6',
    },
    {
      id: 'reports',
      label: 'Reports',
      description: 'Generated executive briefs, tasks, and exportable snapshots',
      iconName: 'FileText',
      focusWidgets: ['reports', 'task-manager'],
    },
  ],
  failed_transactions: [
    {
      id: 'failed-payments',
      label: 'Failed Payments',
      description: 'Live failed payment queue, failure rate spike, and gateway retries',
      iconName: 'AlertOctagon',
      focusWidgets: ['failed-transactions', 'performance-metrics'],
      badge: '236',
    },
    {
      id: 'root-cause',
      label: 'Root Cause',
      description: 'Correlated 3DS2 timeout & webhook secret failure breakdown',
      iconName: 'GitBranch',
      focusWidgets: ['root-cause', 'performance-metrics'],
    },
    {
      id: 'related-events',
      label: 'Related Events',
      description: 'Recent deploys, vault rotations, and correlated gateway alerts',
      iconName: 'Activity',
      focusWidgets: ['alerts', 'recent-activity', 'system-health'],
      badge: '2',
    },
    {
      id: 'resolution',
      label: 'Resolution',
      description: 'Actionable remediation tasks and post-incident investigation report',
      iconName: 'Wrench',
      focusWidgets: ['task-manager', 'reports'],
    },
  ],
  sales_analysis: [
    {
      id: 'revenue',
      label: 'Revenue',
      description: 'Daily MRR run-rate against monthly commercial targets',
      iconName: 'DollarSign',
      focusWidgets: ['revenue-analytics'],
    },
    {
      id: 'products',
      label: 'Products',
      description: 'Product tier contribution, gross margin, and YoY growth',
      iconName: 'Package',
      focusWidgets: ['revenue-analytics', 'recent-activity'],
    },
    {
      id: 'conversion',
      label: 'Conversion',
      description: 'Checkout funnel conversion and drop-off stage optimization',
      iconName: 'Filter',
      focusWidgets: ['conversion-rate'],
    },
    {
      id: 'forecast',
      label: 'Forecast',
      description: 'Expansion pipeline, NRR trajectory, and customer growth',
      iconName: 'TrendingUp',
      focusWidgets: ['customer-growth', 'revenue-analytics'],
    },
    {
      id: 'report',
      label: 'Report',
      description: 'Board-ready November revenue brief and CSV/Markdown export',
      iconName: 'FileSpreadsheet',
      focusWidgets: ['reports', 'task-manager'],
    },
  ],
  customer_retention: [
    {
      id: 'customer-growth',
      label: 'Customer Growth',
      description: 'Net active accounts and monthly acquisition vs attrition',
      iconName: 'Users',
      focusWidgets: ['customer-growth'],
    },
    {
      id: 'retention',
      label: 'Retention',
      description: 'Net dollar retention (NRR) trajectory and renewal stability',
      iconName: 'HeartHandshake',
      focusWidgets: ['customer-growth', 'conversion-rate'],
    },
    {
      id: 'churn',
      label: 'Churn',
      description: 'Accounts that stopped purchasing (>30 days inactive)',
      iconName: 'UserMinus',
      focusWidgets: ['customer-insights', 'alerts'],
      badge: '4',
    },
    {
      id: 'customer-segments',
      label: 'Customer Segments',
      description: 'Enterprise vs Growth vs Pro tier risk distribution',
      iconName: 'Layers',
      focusWidgets: ['customer-insights', 'revenue-analytics'],
    },
    {
      id: 'insights',
      label: 'Insights',
      description: 'Win-back recommendations, CS action queue, and retention brief',
      iconName: 'Sparkles',
      focusWidgets: ['task-manager', 'reports'],
    },
  ],
  system_health: [
    {
      id: 'live-telemetry',
      label: 'Live Telemetry',
      description: 'Real-time CPU, memory, RPS, and error rate telemetry',
      iconName: 'Cpu',
      focusWidgets: ['system-health', 'performance-metrics'],
    },
    {
      id: 'services-latency',
      label: 'Services & Latency',
      description: 'Regional node health and p95/p99 latency breakdown',
      iconName: 'Server',
      focusWidgets: ['system-health', 'root-cause'],
    },
    {
      id: 'incident-alerts',
      label: 'Incident Alerts',
      description: 'Active infrastructure threshold breaches and deploys',
      iconName: 'BellRing',
      focusWidgets: ['alerts', 'recent-activity'],
      badge: '3',
    },
    {
      id: 'diagnostics',
      label: 'Diagnostics',
      description: 'Remediation runbooks, tasks, and engineering report',
      iconName: 'Terminal',
      focusWidgets: ['task-manager', 'reports'],
    },
  ],
  urgent_tasks: [
    {
      id: 'urgent-queue',
      label: 'Urgent Queue',
      description: 'SLA-critical action items ordered by deadline',
      iconName: 'Zap',
      focusWidgets: ['task-manager'],
      badge: '3',
    },
    {
      id: 'sla-alerts',
      label: 'SLA Alerts',
      description: 'Unacknowledged critical alerts threatening SLAs',
      iconName: 'Siren',
      focusWidgets: ['alerts', 'failed-transactions'],
      badge: '4',
    },
    {
      id: 'escalations',
      label: 'Escalations',
      description: 'Root causes and degraded services blocking execution',
      iconName: 'ShieldAlert',
      focusWidgets: ['root-cause', 'system-health'],
    },
    {
      id: 'resolution-log',
      label: 'Resolution Log',
      description: 'Live audit activity and shift handoff brief',
      iconName: 'ClipboardCheck',
      focusWidgets: ['recent-activity', 'reports'],
    },
  ],
};

const WORKFLOW_TEMPLATES: Record<IntentMode, Omit<WorkflowStep, 'completed'>[]> = {
  default: [
    {
      id: 'wf-def-1',
      stepNumber: 1,
      title: 'Review executive KPI pulse',
      description: 'Scan monthly revenue run-rate and customer growth trajectory.',
      targetWidget: 'revenue-analytics',
      targetNavId: 'overview',
      actionLabel: 'Inspect Revenue',
    },
    {
      id: 'wf-def-2',
      stepNumber: 2,
      title: 'Check payment & system anomalies',
      description: 'Verify flagged failed transactions and EU node alerts.',
      targetWidget: 'failed-transactions',
      targetNavId: 'transactions',
      actionLabel: 'View Anomalies',
    },
    {
      id: 'wf-def-3',
      stepNumber: 3,
      title: 'Triage pending team tasks',
      description: 'Assign or resolve high-priority operational items.',
      targetWidget: 'task-manager',
      targetNavId: 'reports',
      actionLabel: 'Open Queue',
    },
    {
      id: 'wf-def-4',
      stepNumber: 4,
      title: 'Enter a specific intent to morph UI',
      description: 'Try a command or demo mode to specialize this workspace.',
      targetWidget: 'reports',
      targetNavId: 'reports',
    },
  ],
  failed_transactions: [
    {
      id: 'wf-ft-1',
      stepNumber: 1,
      title: 'Analyze failed transactions',
      description: 'Inspect the 236 failed payments ($48.9k impacted) and 9.7% spike.',
      targetWidget: 'failed-transactions',
      targetNavId: 'failed-payments',
      actionLabel: 'Open Queue',
    },
    {
      id: 'wf-ft-2',
      stepNumber: 2,
      title: 'Identify common failure reasons',
      description: 'Review ERR_3DS_TIMEOUT (54%) and WEBHOOK_SIG_401 (27%) clusters.',
      targetWidget: 'root-cause',
      targetNavId: 'root-cause',
      actionLabel: 'View Clusters',
    },
    {
      id: 'wf-ft-3',
      stepNumber: 3,
      title: 'Investigate affected payment gateways',
      description: 'Compare Adyen EU & Razorpay IN latency vs Stripe baseline.',
      targetWidget: 'performance-metrics',
      targetNavId: 'failed-payments',
      actionLabel: 'Check Gateways',
    },
    {
      id: 'wf-ft-4',
      stepNumber: 4,
      title: 'Review related events',
      description: 'Correlate deploy #842 (08:47 AM) & Vault key rotation #192 (09:05 AM).',
      targetWidget: 'alerts',
      targetNavId: 'related-events',
      actionLabel: 'Inspect Events',
    },
    {
      id: 'wf-ft-5',
      stepNumber: 5,
      title: 'Suggest possible resolution',
      description: 'Execute gateway failover & sync rotated HMAC secret.',
      targetWidget: 'task-manager',
      targetNavId: 'resolution',
      actionLabel: 'Apply Fix',
    },
    {
      id: 'wf-ft-6',
      stepNumber: 6,
      title: 'Generate investigation report',
      description: 'Export incident timeline and recovery brief for stakeholders.',
      targetWidget: 'reports',
      targetNavId: 'resolution',
      actionLabel: 'Export Brief',
    },
  ],
  sales_analysis: [
    {
      id: 'wf-sa-1',
      stepNumber: 1,
      title: 'Evaluate monthly revenue vs target',
      description: 'Confirm $530.3k MTD performance (+11.4% above plan).',
      targetWidget: 'revenue-analytics',
      targetNavId: 'revenue',
      actionLabel: 'Analyze MRR',
    },
    {
      id: 'wf-sa-2',
      stepNumber: 2,
      title: 'Compare top product line growth',
      description: 'Review Analytics Add-on (+31.4%) & Cloud Scale Pro momentum.',
      targetWidget: 'revenue-analytics',
      targetNavId: 'products',
      actionLabel: 'Product Mix',
    },
    {
      id: 'wf-sa-3',
      stepNumber: 3,
      title: 'Audit checkout conversion funnel',
      description: 'Identify drop-off between Checkout Start (20.4%) & Payment Submit (8.9%).',
      targetWidget: 'conversion-rate',
      targetNavId: 'conversion',
      actionLabel: 'Inspect Funnel',
    },
    {
      id: 'wf-sa-4',
      stepNumber: 4,
      title: 'Validate customer expansion forecast',
      description: 'Factor net new customer additions into Q4 run-rate model.',
      targetWidget: 'customer-growth',
      targetNavId: 'forecast',
      actionLabel: 'Check Forecast',
    },
    {
      id: 'wf-sa-5',
      stepNumber: 5,
      title: 'Prepare executive revenue report',
      description: 'Download Markdown/CSV revenue package for leadership review.',
      targetWidget: 'reports',
      targetNavId: 'report',
      actionLabel: 'Generate Report',
    },
  ],
  customer_retention: [
    {
      id: 'wf-cr-1',
      stepNumber: 1,
      title: 'Detect accounts that stopped purchasing',
      description: 'Review 4 high-MRR accounts inactive for 31–47 days.',
      targetWidget: 'customer-insights',
      targetNavId: 'churn',
      actionLabel: 'Inspect Accounts',
    },
    {
      id: 'wf-cr-2',
      stepNumber: 2,
      title: 'Analyze NRR & cohort attrition curve',
      description: 'Trace NRR dip from 108% (Jun) to 99% (Nov).',
      targetWidget: 'customer-growth',
      targetNavId: 'retention',
      actionLabel: 'View Cohorts',
    },
    {
      id: 'wf-cr-3',
      stepNumber: 3,
      title: 'Diagnose churn root drivers',
      description: 'Map seat under-utilization, unresolved tickets, and champion turnover.',
      targetWidget: 'alerts',
      targetNavId: 'customer-segments',
      actionLabel: 'Check Signals',
    },
    {
      id: 'wf-cr-4',
      stepNumber: 4,
      title: 'Trigger targeted win-back campaigns',
      description: 'Send personalized retention incentives to at-risk accounts.',
      targetWidget: 'customer-insights',
      targetNavId: 'insights',
      actionLabel: 'Launch Win-back',
    },
    {
      id: 'wf-cr-5',
      stepNumber: 5,
      title: 'Export retention action brief',
      description: 'Share $10,140 MRR save plan with Customer Success leads.',
      targetWidget: 'reports',
      targetNavId: 'insights',
      actionLabel: 'Export Brief',
    },
  ],
  system_health: [
    {
      id: 'wf-sh-1',
      stepNumber: 1,
      title: 'Inspect real-time telemetry baseline',
      description: 'Check CPU (73%), memory (74%), and p95 latency (288ms).',
      targetWidget: 'system-health',
      targetNavId: 'live-telemetry',
      actionLabel: 'Check Telemetry',
    },
    {
      id: 'wf-sh-2',
      stepNumber: 2,
      title: 'Isolate degraded regional services',
      description: 'Inspect checkout-service-eu (98.12%) and payment-webhook-worker.',
      targetWidget: 'system-health',
      targetNavId: 'services-latency',
      actionLabel: 'View Nodes',
    },
    {
      id: 'wf-sh-3',
      stepNumber: 3,
      title: 'Correlate latency with throughput spikes',
      description: 'Compare 2,680 RPS peak against gateway timeout alerts.',
      targetWidget: 'performance-metrics',
      targetNavId: 'services-latency',
      actionLabel: 'Inspect RPS',
    },
    {
      id: 'wf-sh-4',
      stepNumber: 4,
      title: 'Acknowledge & mitigate active alerts',
      description: 'Scale EU replica pool and clear alert queue.',
      targetWidget: 'alerts',
      targetNavId: 'incident-alerts',
      actionLabel: 'Triage Alerts',
    },
    {
      id: 'wf-sh-5',
      stepNumber: 5,
      title: 'Document SRE health snapshot',
      description: 'Capture diagnostics summary for post-incident review.',
      targetWidget: 'reports',
      targetNavId: 'diagnostics',
      actionLabel: 'Export Snapshot',
    },
  ],
  urgent_tasks: [
    {
      id: 'wf-ut-1',
      stepNumber: 1,
      title: 'Triage SLA-critical tasks',
      description: 'Focus on tasks due in <30 mins affecting payments and EU infra.',
      targetWidget: 'task-manager',
      targetNavId: 'urgent-queue',
      actionLabel: 'Open Urgent Queue',
    },
    {
      id: 'wf-ut-2',
      stepNumber: 2,
      title: 'Acknowledge critical operational alerts',
      description: 'Review active critical alerts linked to SLA breaches.',
      targetWidget: 'alerts',
      targetNavId: 'sla-alerts',
      actionLabel: 'Review Alerts',
    },
    {
      id: 'wf-ut-3',
      stepNumber: 3,
      title: 'Clear root-cause blockers',
      description: 'Unblock Adyen 3DS failover and Razorpay secret sync.',
      targetWidget: 'root-cause',
      targetNavId: 'escalations',
      actionLabel: 'View Blockers',
    },
    {
      id: 'wf-ut-4',
      stepNumber: 4,
      title: 'Verify recovery & log handoff',
      description: 'Confirm resolved tasks and publish shift handoff report.',
      targetWidget: 'reports',
      targetNavId: 'resolution-log',
      actionLabel: 'Publish Handoff',
    },
  ],
};

const ACTIONS_BY_MODE: Record<IntentMode, ContextualAction[]> = {
  default: [
    {
      id: 'act-export',
      label: 'Export Executive Brief',
      variant: 'primary',
      iconName: 'Download',
      actionType: 'export-report',
    },
    {
      id: 'act-task',
      label: 'New Action Task',
      variant: 'secondary',
      iconName: 'Plus',
      actionType: 'add-task',
    },
  ],
  failed_transactions: [
    {
      id: 'act-retry',
      label: 'Retry Eligible Failed Payments',
      variant: 'primary',
      iconName: 'RefreshCw',
      actionType: 'retry-failed',
    },
    {
      id: 'act-incident',
      label: 'Escalate Gateway Incident',
      variant: 'danger',
      iconName: 'ShieldAlert',
      actionType: 'create-incident',
    },
    {
      id: 'act-export-ft',
      label: 'Export Investigation Report',
      variant: 'secondary',
      iconName: 'Download',
      actionType: 'export-report',
    },
  ],
  sales_analysis: [
    {
      id: 'act-export-sales',
      label: 'Download Revenue Report',
      variant: 'primary',
      iconName: 'FileSpreadsheet',
      actionType: 'export-report',
    },
    {
      id: 'act-task-sales',
      label: 'Assign Funnel Action',
      variant: 'secondary',
      iconName: 'Plus',
      actionType: 'add-task',
    },
  ],
  customer_retention: [
    {
      id: 'act-winback',
      label: 'Launch Win-Back Campaign',
      variant: 'primary',
      iconName: 'Send',
      actionType: 'launch-winback',
    },
    {
      id: 'act-export-churn',
      label: 'Export Churn Cohort Brief',
      variant: 'secondary',
      iconName: 'Download',
      actionType: 'export-report',
    },
  ],
  system_health: [
    {
      id: 'act-diag',
      label: 'Run Node Diagnostics',
      variant: 'primary',
      iconName: 'Activity',
      actionType: 'run-diagnostics',
    },
    {
      id: 'act-ack',
      label: 'Acknowledge Alerts',
      variant: 'secondary',
      iconName: 'CheckCheck',
      actionType: 'ack-alerts',
    },
  ],
  urgent_tasks: [
    {
      id: 'act-ack-urgent',
      label: 'Acknowledge SLA Alerts',
      variant: 'danger',
      iconName: 'BellOff',
      actionType: 'ack-alerts',
    },
    {
      id: 'act-add-urgent',
      label: 'Add Urgent Task',
      variant: 'primary',
      iconName: 'Plus',
      actionType: 'add-task',
    },
  ],
};

const SUMMARY_METRICS_BY_MODE: Record<
  IntentMode,
  MorphedConfiguration['summaryMetrics']
> = {
  default: [
    { label: 'Monthly Revenue', value: '$530.3k', delta: '+11.4% vs target', trend: 'up' },
    { label: 'Active Customers', value: '4,510', delta: '+528 new this mo', trend: 'up' },
    { label: 'Failure Rate (Live)', value: '9.7%', delta: '+7.6% spike today', trend: 'down', highlight: true },
    { label: 'Platform Uptime', value: '99.42%', delta: '2 EU nodes degraded', trend: 'neutral' },
  ],
  failed_transactions: [
    { label: 'Failed Txns (Today)', value: '236', delta: '+184% vs baseline', trend: 'down', highlight: true },
    { label: 'Failure Rate', value: '9.7%', delta: 'Peak 11.4% @ 10:00', trend: 'down', highlight: true },
    { label: 'Revenue at Risk', value: '$48,920', delta: '64 webhooks queued', trend: 'down' },
    { label: 'Top Culprit', value: 'Adyen EU', delta: '54% (3DS2 timeout)', trend: 'neutral' },
  ],
  sales_analysis: [
    { label: 'MTD Revenue', value: '$530,300', delta: '+11.4% above plan', trend: 'up', highlight: true },
    { label: 'Checkout Conversion', value: '4.4%', delta: '+0.6% vs Oct', trend: 'up' },
    { label: 'Avg Order Value', value: '$148.20', delta: '+4.9% MoM', trend: 'up' },
    { label: 'Q4 Forecast', value: '$1.74M', delta: '94% confidence', trend: 'up' },
  ],
  customer_retention: [
    { label: 'Inactive Accounts', value: '4 High-MRR', delta: '31–47 days dormant', trend: 'down', highlight: true },
    { label: 'MRR at Churn Risk', value: '$10,140', delta: 'Avg risk score 84.8', trend: 'down', highlight: true },
    { label: 'Net Dollar Retention', value: '99%', delta: '-9 pts since Jun', trend: 'down' },
    { label: 'Nov Churned', value: '229', delta: '+24.4% vs Oct', trend: 'down' },
  ],
  system_health: [
    { label: 'Fleet Uptime', value: '99.14%', delta: '2 services degraded', trend: 'down', highlight: true },
    { label: 'EU p95 Latency', value: '410 ms', delta: 'SLA target <200ms', trend: 'down', highlight: true },
    { label: 'Peak Throughput', value: '2,680 RPS', delta: '+34% traffic surge', trend: 'up' },
    { label: 'Error Rate', value: '2.1%', delta: 'Down from 3.4% peak', trend: 'neutral' },
  ],
  urgent_tasks: [
    { label: 'SLA-Critical Tasks', value: '3 Open', delta: '2 due in <30 mins', trend: 'down', highlight: true },
    { label: 'Unacked Alerts', value: '5 Active', delta: '3 critical severity', trend: 'down', highlight: true },
    { label: 'Active Blockers', value: '2 Gateways', delta: 'Adyen EU + Razorpay', trend: 'neutral' },
    { label: 'Team SLA Health', value: '82%', delta: 'Immediate triage req.', trend: 'down' },
  ],
};

function getTopologyForMode(
  mode: IntentMode,
  viewport: ActualViewportClass,
  accessibility: AccessibilitySettings
): LayoutTopology {
  if (viewport === 'mobile' || accessibility.simplifiedLayout) {
    return 'mobile-focus';
  }
  switch (mode) {
    case 'failed_transactions':
      return 'investigation';
    case 'sales_analysis':
      return 'analytical';
    case 'customer_retention':
      return 'cohort';
    case 'system_health':
      return 'telemetry';
    case 'urgent_tasks':
      return 'triage';
    default:
      return 'executive';
  }
}

function getWidgetSpan(
  widgetId: WidgetId,
  rankIndex: number,
  topology: LayoutTopology,
  viewport: ActualViewportClass
): WidgetPriorityInfo['span'] {
  if (viewport === 'mobile' || topology === 'mobile-focus') {
    return 'full';
  }
  if (viewport === 'tablet') {
    return rankIndex === 0 ? 'full' : 'half';
  }
  if (topology === 'investigation') {
    if (rankIndex === 0) return 'two-thirds';
    if (rankIndex === 1) return 'third';
    if (rankIndex === 2 || rankIndex === 3) return 'half';
    return 'half';
  }
  if (topology === 'analytical') {
    if (rankIndex === 0) return 'two-thirds';
    if (rankIndex === 1) return 'third';
    return 'half';
  }
  if (topology === 'cohort') {
    if (rankIndex === 0 || rankIndex === 1) return 'half';
    return 'third';
  }
  if (topology === 'telemetry') {
    if (rankIndex === 0) return 'two-thirds';
    if (rankIndex === 1) return 'third';
    return 'half';
  }
  if (topology === 'triage') {
    if (rankIndex === 0) return 'two-thirds';
    if (rankIndex === 1) return 'third';
    return 'half';
  }
  return WIDGET_CATALOG[widgetId].defaultSpan;
}

export function generateMorphedConfiguration(params: {
  intent: DetectedIntent;
  hybridWidgetBoosts?: Partial<Record<WidgetId, number>>;
  preferences: UserPreferences;
  viewport: ActualViewportClass;
  accessibility: AccessibilitySettings;
  activeNavOverride?: string;
  previousWorkflow?: WorkflowStep[];
}): MorphedConfiguration {
  const {
    intent,
    hybridWidgetBoosts = {},
    preferences,
    viewport,
    accessibility,
    activeNavOverride,
    previousWorkflow,
  } = params;

  const mode = intent.mode;
  const topology = getTopologyForMode(mode, viewport, accessibility);
  const navigation = NAVIGATION_BY_MODE[mode];
  const activeNavId =
    activeNavOverride && navigation.some((n) => n.id === activeNavOverride)
      ? activeNavOverride
      : navigation[0].id;

  const pinnedSet = new Set(preferences.pinnedByMode[mode] || []);
  const hiddenSet = new Set(preferences.hiddenByMode[mode] || []);
  const customOrder = preferences.customOrderByMode[mode] || [];
  const learnedMap = preferences.learnedWeights[mode] || {};
  const baseScores = BASE_SCORES_BY_MODE[mode];

  // Contextual boost rules based on urgency, screen size, and hybrid query tokens
  const adaptationNotes: string[] = [];
  if (viewport === 'mobile') {
    adaptationNotes.push(
      'Mobile Focus active: reduced density, single-column action hierarchy, suppressed low-priority charts.'
    );
  } else if (viewport === 'tablet') {
    adaptationNotes.push(
      'Tablet Compact layout: 2-column grid with primary widget promoted full-width.'
    );
  }
  if (accessibility.simplifiedLayout) {
    adaptationNotes.push(
      'Simplified Accessibility Layout: displaying top 3 essential widgets only to minimize cognitive load.'
    );
  }
  if (intent.urgency === 'critical') {
    adaptationNotes.push(
      'Critical Urgency detected: elevating Alerts, Task Manager, and Root Cause controls.'
    );
  }
  if (Object.keys(learnedMap).length > 0) {
    adaptationNotes.push(
      'Personalized from your prior feedback & pinning history for this workflow.'
    );
  }

  // Max visible widgets adapts by viewport and simplified accessibility mode
  const maxVisibleCount = accessibility.simplifiedLayout
    ? 3
    : viewport === 'mobile'
    ? 4
    : viewport === 'tablet'
    ? 6
    : mode === 'default'
    ? 8
    : 6;

  const rawWidgets: WidgetPriorityInfo[] = (Object.keys(WIDGET_CATALOG) as WidgetId[]).map(
    (id) => {
      const meta = WIDGET_CATALOG[id];
      const baseScore = baseScores[id];

      let contextBoost = hybridWidgetBoosts[id] || 0;
      if (intent.urgency === 'critical' && (id === 'alerts' || id === 'task-manager')) {
        contextBoost += 10;
      }
      if (
        (viewport === 'mobile' || accessibility.simplifiedLayout) &&
        (id === 'alerts' || id === 'task-manager')
      ) {
        contextBoost += 6;
      }

      const feedbackBoost = learnedMap[id] || 0;
      const isPinned = pinnedSet.has(id);
      const isHidden = hiddenSet.has(id);

      // Pinned widgets jump above non-pinned widgets
      const finalScore = Math.max(
        1,
        Math.min(150, baseScore + contextBoost + feedbackBoost + (isPinned ? 45 : 0))
      );

      let reason = `Base relevance ${baseScore} for ${intent.category}`;
      if (isPinned) reason = `Pinned by user (+45 priority boost)`;
      else if (feedbackBoost > 0)
        reason = `Promoted by your feedback (+${feedbackBoost} learned score)`;
      else if (feedbackBoost < 0)
        reason = `Demoted from feedback (${feedbackBoost} learned score)`;
      else if (hybridWidgetBoosts[id])
        reason = `Boosted +${hybridWidgetBoosts[id]} from query keywords`;

      return {
        id,
        title: meta.title,
        subtitle: meta.subtitle,
        baseScore,
        contextBoost,
        feedbackBoost,
        finalScore,
        visible: !isHidden,
        minimized: isHidden,
        pinned: isPinned,
        span: meta.defaultSpan,
        reason,
      };
    }
  );

  // Sort by customOrder first (if user manually moved widgets), otherwise by finalScore desc
  rawWidgets.sort((a, b) => {
    const idxA = customOrder.indexOf(a.id);
    const idxB = customOrder.indexOf(b.id);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return b.finalScore - a.finalScore;
  });

  // Apply visibility cap so irrelevant widgets are genuinely minimized/hidden
  let visibleCounter = 0;
  const widgets = rawWidgets.map((w) => {
    if (w.minimized) {
      return { ...w, visible: false, minimized: true };
    }
    const shouldShow = w.pinned || visibleCounter < maxVisibleCount;
    if (shouldShow) {
      const span = getWidgetSpan(w.id, visibleCounter, topology, viewport);
      visibleCounter += 1;
      return { ...w, visible: true, minimized: false, span };
    }
    return { ...w, visible: false, minimized: true };
  });

  const workflow: WorkflowStep[] =
    previousWorkflow && previousWorkflow.length > 0
      ? previousWorkflow
      : WORKFLOW_TEMPLATES[mode].map((step) => ({ ...step, completed: false }));

  return {
    intent,
    topology,
    navigation,
    activeNavId,
    contextualActions: ACTIONS_BY_MODE[mode],
    widgets,
    workflow,
    summaryMetrics: SUMMARY_METRICS_BY_MODE[mode],
    adaptationNotes,
  };
}
