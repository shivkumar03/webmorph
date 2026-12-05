import React, { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Check,
  Copy,
  Download,
  FileText,
  Send,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import {
  CONVERSION_FUNNEL,
  CUSTOMER_GROWTH_SERIES,
  PRODUCT_PERFORMANCE,
  REVENUE_SERIES,
} from '../../data/mockData';
import { ChurnCustomer, IntentMode } from '../../types/webmorph';

export const RevenueAnalyticsWidget: React.FC = () => {
  const [tab, setTab] = useState<'trend' | 'products'>('trend');

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              MTD Revenue
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              $530,300
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 inline-flex items-center">
                <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +11.4%
              </span>
            </div>
          </div>
        </div>
        <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5">
          <button
            type="button"
            onClick={() => setTab('trend')}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
              tab === 'trend'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500'
            }`}
          >
            Revenue vs Target
          </button>
          <button
            type="button"
            onClick={() => setTab('products')}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
              tab === 'products'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500'
            }`}
          >
            Product Lines
          </button>
        </div>
      </div>

      {tab === 'trend' ? (
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={REVENUE_SERIES}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.18} />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="#64748b" />
              <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: 12,
                  color: '#f8fafc',
                  fontSize: 12,
                }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Actual ($)"
                stroke="#10b981"
                strokeWidth={2.5}
                fill="url(#revGrad)"
              />
              <Area
                type="monotone"
                dataKey="target"
                name="Target ($)"
                stroke="#6366f1"
                strokeDasharray="4 4"
                strokeWidth={2}
                fill="transparent"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="space-y-2">
          {PRODUCT_PERFORMANCE.map((p) => (
            <div
              key={p.name}
              className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 px-3.5 py-2.5"
            >
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {p.name}
                </div>
                <div className="text-[11px] text-slate-500">
                  Gross Margin {p.margin}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs font-mono font-bold text-slate-900 dark:text-white">
                  ${p.revenue.toLocaleString()}
                </div>
                <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  {p.growth}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const ConversionRateWidget: React.FC = () => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            Net Checkout Conversion
          </div>
          <div className="text-xl font-bold text-slate-900 dark:text-white">
            4.4%{' '}
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              (+0.6% MoM)
            </span>
          </div>
        </div>
        <span className="text-[11px] px-2 py-1 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-300 font-medium">
          Drop-off @ Payment Submit
        </span>
      </div>

      <div className="h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={CONVERSION_FUNNEL} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.18} />
            <XAxis type="number" tick={{ fontSize: 11 }} stroke="#64748b" />
            <YAxis
              type="category"
              dataKey="stage"
              width={105}
              tick={{ fontSize: 11 }}
              stroke="#64748b"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                borderColor: '#334155',
                borderRadius: 12,
                color: '#f8fafc',
                fontSize: 12,
              }}
            />
            <Bar dataKey="rate" name="Conversion %" fill="#6366f1" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const CustomerGrowthWidget: React.FC = () => {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-slate-100 dark:bg-slate-800/70 p-2.5">
          <div className="text-[11px] text-slate-500">Active Accounts</div>
          <div className="text-base font-bold text-slate-900 dark:text-white">
            4,510
          </div>
        </div>
        <div className="rounded-xl bg-amber-500/10 p-2.5">
          <div className="text-[11px] text-amber-700 dark:text-amber-300">
            Nov Churned
          </div>
          <div className="text-base font-bold text-amber-800 dark:text-amber-200 inline-flex items-center gap-1">
            229 <TrendingDown className="w-3.5 h-3.5" />
          </div>
        </div>
        <div className="rounded-xl bg-indigo-500/10 p-2.5">
          <div className="text-[11px] text-indigo-600 dark:text-indigo-300">
            Net Dollar Retention
          </div>
          <div className="text-base font-bold text-indigo-700 dark:text-indigo-200">
            99%
          </div>
        </div>
      </div>

      <div className="h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={CUSTOMER_GROWTH_SERIES}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.18} />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#64748b" />
            <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                borderColor: '#334155',
                borderRadius: 12,
                color: '#f8fafc',
                fontSize: 12,
              }}
            />
            <Bar dataKey="newSignups" name="New Signups" fill="#10b981" radius={[6, 6, 0, 0]} />
            <Bar dataKey="churned" name="Churned" fill="#f43f5e" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const CustomerInsightsWidget: React.FC<{
  customers: ChurnCustomer[];
  onSendWinback: (id: string) => void;
}> = ({ customers, onSendWinback }) => {
  return (
    <div className="space-y-2.5">
      {customers.map((c) => (
        <div
          key={c.id}
          className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 bg-slate-50/70 dark:bg-slate-900/40 space-y-2"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {c.name}
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {c.plan}
                </span>
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Inactive {c.daysInactive}d · Last order {c.lastOrderDate} ·{' '}
                <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                  ${c.mrr}/mo
                </span>
              </div>
            </div>
            <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-300">
              {c.churnRisk}% risk
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200/70 dark:border-slate-800">
            <span className="text-[11px] text-slate-600 dark:text-slate-400 truncate">
              {c.primaryReason}
            </span>
            <button
              type="button"
              onClick={() => onSendWinback(c.id)}
              disabled={c.winbackSent}
              className={`shrink-0 inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                c.winbackSent
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white'
              }`}
            >
              {c.winbackSent ? (
                <>
                  <Check className="w-3 h-3" /> Sent
                </>
              ) : (
                <>
                  <Send className="w-3 h-3" /> Win-Back
                </>
              )}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export function buildReportMarkdown(mode: IntentMode, title: string): string {
  const date = new Date().toLocaleString();
  switch (mode) {
    case 'failed_transactions':
      return `# ${title}\nGenerated: ${date}\n\n## Executive Summary\n- Total Failed Transactions Today: 236 (9.7% failure rate, peak 11.4% at 10:00 AM)\n- Revenue at Risk: $48,920\n\n## Root Causes\n1. Adyen EU 3DS2 Token Timeout (54% / 128 txns) — correlated with checkout-service #842\n2. Razorpay IN Webhook Secret Mismatch (27% / 64 txns) — correlated with Vault rotation #192\n3. Soft Issuer Declines (19% / 44 txns)\n\n## Resolution Recommendations\n- Failover EU 3DS2 card traffic to Stripe EU backup.\n- Sync rotated HMAC signing secret in payment-worker env and replay 64 webhooks.\n- Enable smart dunning retry (+4h / +24h).`;
    case 'sales_analysis':
      return `# ${title}\nGenerated: ${date}\n\n## Commercial Highlights (Nov 2026)\n- Month-to-Date Revenue: $530,300 (+11.4% vs target)\n- Top Growth Product: Analytics Add-on (+31.4% YoY, 86% margin)\n- Checkout Conversion: 4.4% (+0.6% MoM)\n- Q4 Run-Rate Forecast: $1.74M (94% confidence)\n\n## Next Actions\n- Optimize Checkout Start -> Payment Submit drop-off (20.4% -> 8.9%).\n- Expand Cloud Scale Pro upsell bundle for Growth tier.`;
    case 'customer_retention':
      return `# ${title}\nGenerated: ${date}\n\n## Churn & Retention Summary\n- High-Risk Inactive Accounts (>30d): 4 accounts ($10,140 MRR at risk)\n- Net Dollar Retention: 99% (down from 108% in June)\n- Highest Risk Account: Stratos Manufacturing ($3,800/mo, 47d inactive, 94% risk)\n\n## Recommended Win-Back Plan\n- Trigger executive QBR & 20% seat-flex credit for Stratos Manufacturing.\n- Resolve 2 open billing tickets for BluePeak Commerce immediately.`;
    case 'system_health':
      return `# ${title}\nGenerated: ${date}\n\n## SRE Diagnostics Snapshot\n- Fleet Uptime: 99.14% (2 regional services degraded)\n- Peak Throughput: 2,680 RPS | Current p95 Latency: 288ms (EU peak 410ms)\n- Degraded Nodes: checkout-service-eu (98.12%), payment-webhook-worker (97.64%)\n\n## Remediation\n- Auto-scale checkout-service-eu from 6 to 12 pods.\n- Replay queued Razorpay webhooks after secret sync.`;
    default:
      return `# ${title}\nGenerated: ${date}\n\n## Workspace Operational Snapshot\n- MTD Revenue: $530,300 (+11.4%)\n- Active Customers: 4,510\n- Active Alerts: 5 (3 critical)\n- Open SLA Tasks: 3 critical tasks requiring immediate attention.`;
  }
}

export const ReportsWidget: React.FC<{
  mode: IntentMode;
  dashboardTitle: string;
}> = ({ mode, dashboardTitle }) => {
  const [copied, setCopied] = useState(false);
  const reportText = buildReportMarkdown(mode, dashboardTitle);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reportText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownload = (ext: 'md' | 'csv') => {
    const content =
      ext === 'md'
        ? reportText
        : `Section,Metric,Value\nMode,${mode},${dashboardTitle}\nGenerated,${new Date().toISOString()},WebMorph\nSummary,See Markdown Brief,Exported`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `webmorph-${mode}-report.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          <FileText className="w-4 h-4" />
          <span>Auto-Synthesized Brief</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <button
            type="button"
            onClick={() => handleDownload('md')}
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-2.5 py-1 text-[11px] font-semibold text-white"
          >
            <Download className="w-3 h-3" />
            <span>.MD</span>
          </button>
          <button
            type="button"
            onClick={() => handleDownload('csv')}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Download className="w-3 h-3" />
            <span>.CSV</span>
          </button>
        </div>
      </div>

      <pre className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-3 text-[11px] font-mono text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed max-h-56 overflow-y-auto">
        {reportText}
      </pre>
    </div>
  );
};
