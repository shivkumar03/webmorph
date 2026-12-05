import React, { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Cpu,
  Plus,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  FAILURE_TIMELINE,
  RECENT_ACTIVITY_FEED,
  ROOT_CAUSES,
  SERVICE_NODES,
  SYSTEM_TELEMETRY_SERIES,
} from '../../data/mockData';
import {
  AlertItem,
  FailedTransactionRecord,
  IntentMode,
  TaskItem,
} from '../../types/webmorph';

interface FailedTransactionsWidgetProps {
  transactions: FailedTransactionRecord[];
  compact: boolean;
  onRetryTransaction: (id: string) => void;
  onRetryAll: () => void;
}

export const FailedTransactionsWidget: React.FC<FailedTransactionsWidgetProps> = ({
  transactions,
  compact,
  onRetryTransaction,
  onRetryAll,
}) => {
  const [gatewayFilter, setGatewayFilter] = useState<string>('ALL');
  const gateways = ['ALL', 'Adyen EU', 'Razorpay IN', 'Stripe US-East'];

  const filtered =
    gatewayFilter === 'ALL'
      ? transactions
      : transactions.filter((t) => t.gateway === gatewayFilter);

  const recoveredCount = transactions.filter((t) => t.status === 'recovered').length;
  const openFailedCount = 236 - recoveredCount;
  const atRiskTotal = transactions
    .filter((t) => t.status === 'failed')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="rounded-xl bg-rose-500/10 border border-rose-500/20 p-3">
          <div className="text-[11px] font-medium text-rose-600 dark:text-rose-300">
            Failed Today
          </div>
          <div className="text-xl font-bold text-rose-700 dark:text-rose-200 mt-0.5">
            {openFailedCount}
          </div>
        </div>
        <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 p-3">
          <div className="text-[11px] font-medium text-amber-700 dark:text-amber-300">
            Failure Rate
          </div>
          <div className="text-xl font-bold text-amber-800 dark:text-amber-200 mt-0.5">
            {Math.max(4.2, 9.7 - recoveredCount * 0.6).toFixed(1)}%
          </div>
        </div>
        <div className="rounded-xl bg-slate-100 dark:bg-slate-800/80 p-3">
          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Sampled At Risk
          </div>
          <div className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
            ${atRiskTotal.toLocaleString()}
          </div>
        </div>
        <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3">
          <div className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
            Recovered Now
          </div>
          <div className="text-xl font-bold text-emerald-700 dark:text-emerald-200 mt-0.5">
            {recoveredCount}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {gateways.map((gw) => (
            <button
              key={gw}
              type="button"
              onClick={() => setGatewayFilter(gw)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                gatewayFilter === gw
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {gw}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={onRetryAll}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Retry All Eligible</span>
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left border-collapse text-xs">
          <thead className="bg-slate-50 dark:bg-slate-900/70 text-slate-500 dark:text-slate-400">
            <tr>
              <th className="py-2.5 px-3 font-semibold">Transaction</th>
              <th className="py-2.5 px-3 font-semibold">Gateway</th>
              {!compact && <th className="py-2.5 px-3 font-semibold">Error Code</th>}
              <th className="py-2.5 px-3 font-semibold">Amount</th>
              <th className="py-2.5 px-3 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {filtered.map((txn) => (
              <tr
                key={txn.id}
                className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
              >
                <td className="py-2.5 px-3">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {txn.customer}
                  </div>
                  <div className="font-mono text-[10px] text-slate-500">
                    {txn.id} · {txn.timestamp}
                  </div>
                </td>
                <td className="py-2.5 px-3 font-medium text-slate-700 dark:text-slate-300">
                  {txn.gateway}
                </td>
                {!compact && (
                  <td className="py-2.5 px-3">
                    <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-600 dark:text-rose-400">
                      {txn.errorCode}
                    </span>
                    <div className="text-[11px] text-slate-500 mt-0.5 truncate max-w-[200px]">
                      {txn.reason}
                    </div>
                  </td>
                )}
                <td className="py-2.5 px-3 font-mono font-semibold text-slate-900 dark:text-white">
                  ${txn.amount.toLocaleString()}
                </td>
                <td className="py-2.5 px-3 text-right">
                  {txn.status === 'recovered' ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Recovered
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onRetryTransaction(txn.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-indigo-500/40 bg-indigo-500/10 hover:bg-indigo-600 hover:text-white text-indigo-600 dark:text-indigo-300 px-2.5 py-1 font-semibold transition-colors"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Retry
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const RootCauseWidget: React.FC<{
  appliedFixes: string[];
  onApplyFix: (causeId: string, label: string) => void;
}> = ({ appliedFixes, onApplyFix }) => {
  return (
    <div className="space-y-3">
      {ROOT_CAUSES.map((rc) => {
        const applied = appliedFixes.includes(rc.id);
        return (
          <div
            key={rc.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 bg-slate-50/70 dark:bg-slate-900/40 space-y-2"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                      rc.severity === 'critical'
                        ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                        : rc.severity === 'high'
                        ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                        : 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                    }`}
                  >
                    {rc.impactPct}% share
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">
                    {rc.affectedCount} txns
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white mt-1">
                  {rc.cause}
                </h4>
              </div>
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  rc.severity === 'critical'
                    ? 'bg-rose-500'
                    : rc.severity === 'high'
                    ? 'bg-amber-500'
                    : 'bg-sky-500'
                }`}
                style={{ width: `${rc.impactPct}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Correlation:
              </span>{' '}
              {rc.correlatedDeploy}
            </p>
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-medium">
                {rc.recommendation}
              </span>
              <button
                type="button"
                onClick={() => onApplyFix(rc.id, rc.cause)}
                disabled={applied}
                className={`shrink-0 inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  applied
                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                    : 'bg-slate-900 dark:bg-indigo-600 text-white hover:opacity-90'
                }`}
              >
                {applied ? (
                  <>
                    <ShieldCheck className="w-3 h-3" /> Mitigated
                  </>
                ) : (
                  <>
                    <Wrench className="w-3 h-3" /> Apply Fix
                  </>
                )}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const PerformanceMetricsWidget: React.FC<{ mode: IntentMode }> = ({
  mode,
}) => {
  const [metricView, setMetricView] = useState<'failure' | 'throughput'>(
    mode === 'system_health' ? 'throughput' : 'failure'
  );

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {metricView === 'failure'
            ? 'Hourly Failure Rate (%) & Gateway Latency (ms)'
            : 'API Throughput (RPS) & p95 Response Latency'}
        </span>
        <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5">
          <button
            type="button"
            onClick={() => setMetricView('failure')}
            className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors ${
              metricView === 'failure'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500'
            }`}
          >
            Failure Rate
          </button>
          <button
            type="button"
            onClick={() => setMetricView('throughput')}
            className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors ${
              metricView === 'throughput'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500'
            }`}
          >
            Throughput RPS
          </button>
        </div>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {metricView === 'failure' ? (
            <AreaChart data={FAILURE_TIMELINE}>
              <defs>
                <linearGradient id="failGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.18} />
              <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="#64748b" />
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
                dataKey="rate"
                name="Failure Rate %"
                stroke="#f43f5e"
                strokeWidth={2.5}
                fill="url(#failGrad)"
              />
            </AreaChart>
          ) : (
            <LineChart data={SYSTEM_TELEMETRY_SERIES}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.18} />
              <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="#64748b" />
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
              <Line
                type="monotone"
                dataKey="rps"
                name="Requests / sec"
                stroke="#06b6d4"
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="p95Latency"
                name="p95 Latency (ms)"
                stroke="#f59e0b"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const SystemHealthWidget: React.FC<{
  scaledNodes: string[];
  onScaleNode: (nodeName: string) => void;
}> = ({ scaledNodes, onScaleNode }) => {
  return (
    <div className="space-y-4">
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={SYSTEM_TELEMETRY_SERIES}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.18} />
            <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="#64748b" />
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
            <Line
              type="monotone"
              dataKey="cpu"
              name="CPU %"
              stroke="#6366f1"
              strokeWidth={2.5}
            />
            <Line
              type="monotone"
              dataKey="memory"
              name="Memory %"
              stroke="#10b981"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {SERVICE_NODES.map((node) => {
          const isScaled = scaledNodes.includes(node.name);
          const effectiveStatus = isScaled ? 'healthy' : node.status;
          return (
            <div
              key={node.name}
              className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 bg-slate-50/60 dark:bg-slate-900/40"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <Server className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                    {node.name}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {node.region} · {isScaled ? '99.96%' : node.uptime} · p95{' '}
                  {isScaled ? '118ms' : node.p95}
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span
                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    effectiveStatus === 'healthy'
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                  }`}
                >
                  {effectiveStatus}
                </span>
                {effectiveStatus === 'degraded' && (
                  <button
                    type="button"
                    onClick={() => onScaleNode(node.name)}
                    className="rounded-lg bg-indigo-600 hover:bg-indigo-500 px-2 py-1 text-[10px] font-semibold text-white"
                  >
                    Auto-Scale
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const AlertsWidget: React.FC<{
  alerts: AlertItem[];
  onAcknowledge: (id: string) => void;
  onAcknowledgeAll: () => void;
}> = ({ alerts, onAcknowledge, onAcknowledgeAll }) => {
  const [filter, setFilter] = useState<'all' | 'critical' | 'warning'>('all');
  const filtered =
    filter === 'all' ? alerts : alerts.filter((a) => a.severity === filter);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {(['all', 'critical', 'warning'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setFilter(lvl)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium capitalize ${
                filter === lvl
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={onAcknowledgeAll}
          className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          Acknowledge All
        </button>
      </div>

      <div className="space-y-2">
        {filtered.map((alert) => (
          <div
            key={alert.id}
            className={`flex items-start justify-between gap-3 rounded-xl border p-3 transition-opacity ${
              alert.acknowledged
                ? 'border-slate-200 dark:border-slate-800 opacity-55'
                : alert.severity === 'critical'
                ? 'border-rose-500/35 bg-rose-500/5'
                : 'border-amber-500/35 bg-amber-500/5'
            }`}
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle
                className={`w-4 h-4 mt-0.5 shrink-0 ${
                  alert.severity === 'critical' ? 'text-rose-500' : 'text-amber-500'
                }`}
              />
              <div>
                <p className="text-xs font-semibold text-slate-900 dark:text-white">
                  {alert.title}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {alert.source} · {alert.timestamp}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onAcknowledge(alert.id)}
              disabled={alert.acknowledged}
              className="shrink-0 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50"
            >
              {alert.acknowledged ? 'Acked' : 'Acknowledge'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export const TaskManagerWidget: React.FC<{
  tasks: TaskItem[];
  mode: IntentMode;
  onToggleTask: (id: string) => void;
  onAddTask: (title: string, priority: TaskItem['priority']) => void;
}> = ({ tasks, mode, onToggleTask, onAddTask }) => {
  const [filter, setFilter] = useState<'all' | 'urgent'>(
    mode === 'urgent_tasks' ? 'urgent' : 'all'
  );
  const [newTitle, setNewTitle] = useState('');

  const displayed =
    filter === 'urgent'
      ? tasks.filter((t) => t.priority === 'critical' || t.slaRisk)
      : tasks;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddTask(newTitle.trim(), mode === 'urgent_tasks' ? 'critical' : 'high');
    setNewTitle('');
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
              filter === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            All ({tasks.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('urgent')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
              filter === 'urgent'
                ? 'bg-rose-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            SLA Critical
          </button>
        </div>
      </div>

      <form onSubmit={handleCreate} className="flex items-center gap-2">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Add operational action task..."
          className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white"
        >
          <Plus className="w-3.5 h-3.5" /> Add
        </button>
      </form>

      <div className="space-y-2">
        {displayed.map((task) => (
          <div
            key={task.id}
            className={`flex items-center justify-between gap-2 rounded-xl border p-2.5 ${
              task.completed
                ? 'border-slate-200 dark:border-slate-800 opacity-55'
                : task.priority === 'critical'
                ? 'border-rose-500/30 bg-rose-500/5'
                : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40'
            }`}
          >
            <label className="flex items-start gap-2.5 cursor-pointer min-w-0 flex-1">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
                className="mt-0.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <div className="min-w-0">
                <p
                  className={`text-xs font-semibold ${
                    task.completed
                      ? 'line-through text-slate-500'
                      : 'text-slate-900 dark:text-white'
                  }`}
                >
                  {task.title}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                  <span>{task.owner}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {task.due}
                  </span>
                </div>
              </div>
            </label>
            <span
              className={`shrink-0 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                task.priority === 'critical'
                  ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                  : task.priority === 'high'
                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {task.priority}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const RecentActivityWidget: React.FC = () => {
  const [search, setSearch] = useState('');
  const filtered = RECENT_ACTIVITY_FEED.filter(
    (item) =>
      item.event.toLowerCase().includes(search.toLowerCase()) ||
      item.tag.toLowerCase().includes(search.toLowerCase()) ||
      item.actor.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter audit events, deploys, security..."
          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 pl-8 pr-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
        />
      </div>
      <div className="space-y-2">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between gap-2 rounded-xl border border-slate-200/80 dark:border-slate-800 px-3 py-2"
          >
            <div className="flex items-start gap-2.5">
              <Cpu className="w-3.5 h-3.5 text-indigo-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-slate-900 dark:text-slate-100">
                  {item.event}
                </p>
                <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                  {item.actor} · {item.time}
                </p>
              </div>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
              {item.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
