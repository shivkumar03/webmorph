import {
  DetectedIntent,
  IntentMode,
  UrgencyLevel,
  WidgetId,
} from '../types/webmorph';

interface ModeRule {
  mode: IntentMode;
  category: string;
  title: string;
  subtitle: string;
  keywords: Record<string, number>;
  defaultUrgency: UrgencyLevel;
}

const MODE_RULES: ModeRule[] = [
  {
    mode: 'failed_transactions',
    category: 'Payments & Incident Forensics',
    title: 'Failed Transaction Investigation',
    subtitle:
      'Prioritizing payment declines, gateway failure rates, root causes, and correlated deploy events.',
    defaultUrgency: 'high',
    keywords: {
      fail: 5,
      failed: 6,
      failure: 6,
      failures: 6,
      transaction: 5,
      transactions: 5,
      payment: 5,
      payments: 5,
      declined: 5,
      decline: 5,
      checkout: 4,
      gateway: 4,
      stripe: 4,
      adyen: 4,
      razorpay: 4,
      webhook: 4,
      investigate: 3,
      refund: 3,
      chargeback: 3,
      timeout: 3,
      '3ds': 4,
      root: 2,
      cause: 2,
    },
  },
  {
    mode: 'sales_analysis',
    category: 'Revenue & Commercial Analytics',
    title: 'Sales & Revenue Intelligence',
    subtitle:
      'Elevating MRR trajectory, product performance, checkout conversion funnel, and executive reporting.',
    defaultUrgency: 'medium',
    keywords: {
      sales: 6,
      revenue: 6,
      mrr: 5,
      arr: 5,
      income: 4,
      profit: 4,
      forecast: 5,
      conversion: 4,
      funnel: 4,
      product: 4,
      products: 4,
      orders: 3,
      monthly: 3,
      month: 2,
      performance: 2,
      analyze: 3,
      report: 4,
      prepare: 2,
      growth: 2,
      target: 3,
      board: 3,
    },
  },
  {
    mode: 'customer_retention',
    category: 'Customer Lifecycle & Churn Prevention',
    title: 'Customer Retention & Churn Analysis',
    subtitle:
      'Surfacing inactive accounts, cohort retention curves, NRR contraction, and win-back actions.',
    defaultUrgency: 'high',
    keywords: {
      customer: 5,
      customers: 5,
      stopped: 6,
      purchasing: 5,
      churn: 6,
      churned: 6,
      retention: 6,
      inactive: 5,
      lapsed: 5,
      cohort: 5,
      segments: 4,
      segment: 4,
      attrition: 5,
      renewal: 4,
      winback: 4,
      'win-back': 4,
      dropped: 3,
      buying: 4,
      account: 2,
      accounts: 3,
      nrr: 4,
    },
  },
  {
    mode: 'system_health',
    category: 'Infrastructure & Observability',
    title: 'System Health & Live Telemetry',
    subtitle:
      'Focusing on service uptime, p95/p99 latency spikes, CPU/memory load, and infrastructure alerts.',
    defaultUrgency: 'high',
    keywords: {
      system: 6,
      health: 6,
      monitor: 5,
      monitoring: 5,
      latency: 5,
      cpu: 5,
      memory: 5,
      uptime: 5,
      server: 5,
      api: 4,
      node: 3,
      nodes: 3,
      service: 4,
      services: 4,
      telemetry: 5,
      throughput: 4,
      rps: 4,
      error: 3,
      errors: 3,
      degraded: 5,
      infrastructure: 5,
      performance: 3,
      slow: 4,
      outage: 6,
    },
  },
  {
    mode: 'urgent_tasks',
    category: 'Operations & SLA Triage',
    title: 'Urgent Tasks & SLA Escalations',
    subtitle:
      'Filtering workspace down to SLA-critical action items, active blockers, and immediate escalations.',
    defaultUrgency: 'critical',
    keywords: {
      task: 5,
      tasks: 5,
      urgent: 6,
      urgently: 6,
      critical: 5,
      asap: 6,
      immediately: 5,
      sla: 5,
      blocker: 5,
      blockers: 5,
      overdue: 5,
      escalate: 4,
      escalation: 4,
      priority: 4,
      todo: 4,
      action: 3,
      actions: 3,
      incident: 4,
      now: 3,
      fix: 3,
    },
  },
];

const URGENCY_BOOST_WORDS: Record<string, UrgencyLevel> = {
  critical: 'critical',
  outage: 'critical',
  down: 'critical',
  emergency: 'critical',
  asap: 'critical',
  immediately: 'critical',
  urgent: 'critical',
  urgently: 'critical',
  spike: 'high',
  investigate: 'high',
  failed: 'high',
  broken: 'high',
  stopped: 'high',
  today: 'high',
  sla: 'high',
  drop: 'high',
  prepare: 'medium',
  report: 'medium',
  month: 'low',
  overview: 'low',
};

const TIMEFRAME_PATTERNS: { pattern: RegExp; label: string }[] = [
  { pattern: /\b(today|now|right now|live|real[- ]?time)\b/i, label: 'Today (Live)' },
  { pattern: /\b(this week|last 7 days|weekly)\b/i, label: 'Last 7 Days' },
  { pattern: /\b(this month|monthly|november|30 days)\b/i, label: 'This Month (Nov 2026)' },
  { pattern: /\b(quarter|q4|q3|90 days)\b/i, label: 'Current Quarter (Q4)' },
  { pattern: /\b(yesterday|24h|24 hours)\b/i, label: 'Last 24 Hours' },
];

const ENTITY_DICTIONARY = [
  'failed transactions',
  'payment gateways',
  'Adyen EU',
  'Razorpay IN',
  'Stripe',
  'revenue',
  'conversion funnel',
  'churned customers',
  'retention cohorts',
  'system latency',
  'checkout-service',
  'SLA tasks',
  'executive report',
];

export interface IntentDetectionResult {
  intent: DetectedIntent;
  hybridWidgetBoosts: Partial<Record<WidgetId, number>>;
}

export function detectIntentLocally(
  rawInput: string,
  source: DetectedIntent['detectionSource'] = 'rule-engine'
): IntentDetectionResult {
  const trimmed = rawInput.trim();
  const normalized = trimmed.toLowerCase();

  if (
    !trimmed ||
    /^(default|reset|home|overview|executive dashboard)$/i.test(normalized)
  ) {
    return {
      intent: {
        id: `int-${Date.now()}`,
        rawInput: trimmed || 'Executive Overview',
        mode: 'default',
        category: 'Executive Overview',
        dashboardTitle: 'Executive Operations Command',
        dashboardSubtitle:
          'Balanced cross-functional overview across revenue, customers, transactions, and platform health.',
        urgency: 'low',
        confidence: 96,
        keywords: ['overview', 'executive', 'balanced'],
        timeframe: 'This Month (Nov 2026)',
        entities: ['Revenue', 'Customers', 'Transactions', 'System Health'],
        detectionSource: source,
        reasoning:
          'Default balanced layout active — enter any natural-language intent or pick a demo scenario to morph the UI.',
        timestamp: new Date().toISOString(),
      },
      hybridWidgetBoosts: {},
    };
  }

  const tokens = normalized
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const scores: Record<IntentMode, number> = {
    default: 0,
    failed_transactions: 0,
    sales_analysis: 0,
    customer_retention: 0,
    system_health: 0,
    urgent_tasks: 0,
  };

  const matchedKeywordsByMode: Record<IntentMode, string[]> = {
    default: [],
    failed_transactions: [],
    sales_analysis: [],
    customer_retention: [],
    system_health: [],
    urgent_tasks: [],
  };

  for (const rule of MODE_RULES) {
    for (const token of tokens) {
      if (rule.keywords[token]) {
        scores[rule.mode] += rule.keywords[token];
        if (!matchedKeywordsByMode[rule.mode].includes(token)) {
          matchedKeywordsByMode[rule.mode].push(token);
        }
      }
    }
    // Phrase boosts for high accuracy
    if (rule.mode === 'failed_transactions' && /failed\s+(transaction|payment)/i.test(normalized)) {
      scores[rule.mode] += 10;
    }
    if (rule.mode === 'customer_retention' && /(stopped\s+purchasing|customer\s+churn|lost\s+customer)/i.test(normalized)) {
      scores[rule.mode] += 10;
    }
    if (rule.mode === 'sales_analysis' && /(sales\s+performance|report\s+of\s+revenue|revenue\s+report)/i.test(normalized)) {
      scores[rule.mode] += 10;
    }
    if (rule.mode === 'system_health' && /(system\s+(health|performance)|monitor\s+system)/i.test(normalized)) {
      scores[rule.mode] += 10;
    }
    if (rule.mode === 'urgent_tasks' && /(urgent\s+task|critical\s+task|show\s+urgent)/i.test(normalized)) {
      scores[rule.mode] += 10;
    }
  }

  // Determine top mode
  let bestMode: IntentMode = 'default';
  let bestScore = 0;
  for (const rule of MODE_RULES) {
    if (scores[rule.mode] > bestScore) {
      bestScore = scores[rule.mode];
      bestMode = rule.mode;
    }
  }

  // Fallback if user enters an unfamiliar phrase with zero keyword hits
  if (bestScore === 0) {
    if (tokens.some((t) => ['money', 'billing', 'invoice', 'charge'].includes(t))) {
      bestMode = 'failed_transactions';
      bestScore = 5;
    } else if (tokens.some((t) => ['user', 'users', 'client', 'clients', 'buyer'].includes(t))) {
      bestMode = 'customer_retention';
      bestScore = 5;
    } else if (tokens.some((t) => ['chart', 'growth', 'kpi', 'metric', 'summary'].includes(t))) {
      bestMode = 'sales_analysis';
      bestScore = 5;
    } else {
      bestMode = 'default';
    }
  }

  const matchedRule = MODE_RULES.find((r) => r.mode === bestMode);

  // Urgency inference
  let urgency: UrgencyLevel = matchedRule?.defaultUrgency ?? 'medium';
  const urgencyRank: Record<UrgencyLevel, number> = {
    low: 1,
    medium: 2,
    high: 3,
    critical: 4,
  };
  for (const token of tokens) {
    const tokenUrgency = URGENCY_BOOST_WORDS[token];
    if (tokenUrgency && urgencyRank[tokenUrgency] > urgencyRank[urgency]) {
      urgency = tokenUrgency;
    }
  }
  if (/!/g.test(trimmed)) {
    urgency = urgency === 'low' ? 'medium' : 'critical';
  }

  // Timeframe extraction
  let timeframe = 'Today (Live)';
  for (const tf of TIMEFRAME_PATTERNS) {
    if (tf.pattern.test(normalized)) {
      timeframe = tf.label;
      break;
    }
  }

  // Hybrid boosts for cross-domain queries (e.g., "Prepare a report of revenue" boosts Reports widget)
  const hybridWidgetBoosts: Partial<Record<WidgetId, number>> = {};
  if (/\b(report|brief|summary|export|pdf|board)\b/i.test(normalized)) {
    hybridWidgetBoosts['reports'] = 28;
  }
  if (/\b(alert|alerts|incident|events|anomaly)\b/i.test(normalized)) {
    hybridWidgetBoosts['alerts'] = 22;
  }
  if (/\b(task|tasks|todo|action|fix|assign)\b/i.test(normalized)) {
    hybridWidgetBoosts['task-manager'] = 24;
  }
  if (/\b(root cause|why|reason|debug|diagnose)\b/i.test(normalized)) {
    hybridWidgetBoosts['root-cause'] = 24;
  }
  if (/\b(conversion|funnel|checkout|drop-?off)\b/i.test(normalized)) {
    hybridWidgetBoosts['conversion-rate'] = 22;
  }

  // Extract keywords & entities
  const allMatched = Array.from(
    new Set([
      ...(matchedKeywordsByMode[bestMode] || []),
      ...tokens.filter((t) => t.length > 3 && !['this', 'that', 'with', 'from', 'show', 'find', 'what'].includes(t)),
    ])
  ).slice(0, 6);

  const entities = ENTITY_DICTIONARY.filter((e) => {
    const firstWord = e.toLowerCase().split(' ')[0];
    return normalized.includes(firstWord) || (bestMode === 'failed_transactions' && ['Adyen EU', 'Razorpay IN', 'payment gateways'].includes(e));
  }).slice(0, 4);

  const confidence = Math.min(99, Math.max(72, 68 + bestScore * 2));

  // Special title refinement if user explicitly asks for a revenue report
  let dashboardTitle = matchedRule?.title ?? 'Executive Operations Command';
  let dashboardSubtitle =
    matchedRule?.subtitle ??
    'Cross-functional operational command center.';
  if (bestMode === 'sales_analysis' && /\breport\b/i.test(normalized)) {
    dashboardTitle = 'Executive Revenue Report Builder';
    dashboardSubtitle =
      'Surfacing monthly revenue performance, product contribution, variance commentary, and export-ready reporting.';
  }

  const reasoning = `Classified as "${matchedRule?.category ?? 'Overview'}" (${confidence}% confidence) with ${urgency.toUpperCase()} urgency using ${
    allMatched.length ? `signals [${allMatched.join(', ')}]` : 'semantic fallback'
  }${Object.keys(hybridWidgetBoosts).length ? ` + hybrid widget boost (${Object.keys(hybridWidgetBoosts).join(', ')})` : ''}.`;

  return {
    intent: {
      id: `int-${Date.now()}`,
      rawInput: trimmed,
      mode: bestMode,
      category: matchedRule?.category ?? 'Executive Overview',
      dashboardTitle,
      dashboardSubtitle,
      urgency,
      confidence,
      keywords: allMatched,
      timeframe,
      entities: entities.length ? entities : [matchedRule?.category ?? 'Workspace'],
      detectionSource: source,
      reasoning,
      timestamp: new Date().toISOString(),
    },
    hybridWidgetBoosts,
  };
}

export async function detectIntent(
  rawInput: string,
  source: DetectedIntent['detectionSource'] = 'rule-engine'
): Promise<IntentDetectionResult> {
  const localResult = detectIntentLocally(rawInput, source);

  // Attempt optional backend / AI-assisted enrichment if server is reachable,
  // while never failing or blocking if offline.
  if (source === 'restored') {
    return localResult;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1400);
    const res = await fetch('/api/intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: rawInput, source }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      if (data?.intent?.mode) {
        return {
          intent: {
            ...localResult.intent,
            ...data.intent,
            detectionSource:
              source === 'demo-preset' ? 'demo-preset' : data.intent.detectionSource || source,
          },
          hybridWidgetBoosts: {
            ...localResult.hybridWidgetBoosts,
            ...(data.hybridWidgetBoosts || {}),
          },
        };
      }
    }
  } catch {
    // Graceful local rule-based fallback
  }

  return localResult;
}
