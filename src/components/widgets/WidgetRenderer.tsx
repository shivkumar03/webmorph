import React from 'react';
import {
  AlertItem,
  ChurnCustomer,
  FailedTransactionRecord,
  IntentMode,
  TaskItem,
  WidgetId,
} from '../../types/webmorph';
import {
  AlertsWidget,
  FailedTransactionsWidget,
  PerformanceMetricsWidget,
  RecentActivityWidget,
  RootCauseWidget,
  SystemHealthWidget,
  TaskManagerWidget,
} from './OperationalWidgets';
import {
  ConversionRateWidget,
  CustomerGrowthWidget,
  CustomerInsightsWidget,
  ReportsWidget,
  RevenueAnalyticsWidget,
} from './AnalyticsWidgets';

interface WidgetRendererProps {
  widgetId: WidgetId;
  mode: IntentMode;
  dashboardTitle: string;
  compact: boolean;
  transactions: FailedTransactionRecord[];
  alerts: AlertItem[];
  tasks: TaskItem[];
  churnCustomers: ChurnCustomer[];
  appliedFixes: string[];
  scaledNodes: string[];
  onRetryTransaction: (id: string) => void;
  onRetryAll: () => void;
  onApplyFix: (id: string, label: string) => void;
  onScaleNode: (nodeName: string) => void;
  onAcknowledgeAlert: (id: string) => void;
  onAcknowledgeAllAlerts: () => void;
  onToggleTask: (id: string) => void;
  onAddTask: (title: string, priority: TaskItem['priority']) => void;
  onSendWinback: (id: string) => void;
}

export const WidgetRenderer: React.FC<WidgetRendererProps> = (props) => {
  switch (props.widgetId) {
    case 'failed-transactions':
      return (
        <FailedTransactionsWidget
          transactions={props.transactions}
          compact={props.compact}
          onRetryTransaction={props.onRetryTransaction}
          onRetryAll={props.onRetryAll}
        />
      );
    case 'root-cause':
      return (
        <RootCauseWidget
          appliedFixes={props.appliedFixes}
          onApplyFix={props.onApplyFix}
        />
      );
    case 'performance-metrics':
      return <PerformanceMetricsWidget mode={props.mode} />;
    case 'system-health':
      return (
        <SystemHealthWidget
          scaledNodes={props.scaledNodes}
          onScaleNode={props.onScaleNode}
        />
      );
    case 'alerts':
      return (
        <AlertsWidget
          alerts={props.alerts}
          onAcknowledge={props.onAcknowledgeAlert}
          onAcknowledgeAll={props.onAcknowledgeAllAlerts}
        />
      );
    case 'task-manager':
      return (
        <TaskManagerWidget
          tasks={props.tasks}
          mode={props.mode}
          onToggleTask={props.onToggleTask}
          onAddTask={props.onAddTask}
        />
      );
    case 'recent-activity':
      return <RecentActivityWidget />;
    case 'revenue-analytics':
      return <RevenueAnalyticsWidget />;
    case 'conversion-rate':
      return <ConversionRateWidget />;
    case 'customer-growth':
      return <CustomerGrowthWidget />;
    case 'customer-insights':
      return (
        <CustomerInsightsWidget
          customers={props.churnCustomers}
          onSendWinback={props.onSendWinback}
        />
      );
    case 'reports':
      return (
        <ReportsWidget
          mode={props.mode}
          dashboardTitle={props.dashboardTitle}
        />
      );
  }
};
