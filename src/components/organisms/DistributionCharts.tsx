import { useMemo } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { useAlerts, useDashboardSummary } from '@/hooks/useAlerts';
// import { useDashboardSummary } from '@/hooks/useAlerts';
import { Skeleton } from '@/components/atoms/Skeleton';

// ============================================
// DISTRIBUTION CHARTS
// Donut chart for severity + Bar chart for source module
// These update when dashboard-level filters change
// ============================================

const SEVERITY_COLORS = ['#EF4444', '#F59E0B', '#3B82F6'];
const SOURCE_COLORS = ['#8B5CF6', '#EC4899', '#14B8A6'];

export function DistributionCharts() {
  const { data: summary, isLoading: summaryLoading } = useDashboardSummary();
  const { data: alertsData, isLoading: alertsLoading } = useAlerts();

  const isLoading = summaryLoading || alertsLoading;

  // Severity donut data
  const severityData = useMemo(() => {
    if (!summary) return [];
    return [
      { name: 'Critical', value: summary.severityBreakdown.critical },
      { name: 'Warning', value: summary.severityBreakdown.warning },
      { name: 'Info', value: summary.severityBreakdown.info },
    ];
  }, [summary]);

  // Source module bar data
  const sourceData = useMemo(() => {
    if (!alertsData?.data) return [];
    const counts = { OVERSPEEDING: 0, DOCUMENT_EXPIRY: 0, NEGATIVE_FEEDBACK: 0 };
    alertsData.data.forEach((alert) => {
      counts[alert.sourceType]++;
    });
    return [
      { name: 'Overspeeding', count: counts.OVERSPEEDING },
      { name: 'Doc Expiry', count: counts.DOCUMENT_EXPIRY },
      { name: 'Neg. Feedback', count: counts.NEGATIVE_FEEDBACK },
    ];
  }, [alertsData]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <Skeleton className="h-5 w-40 mb-4" variant="text" />
          <Skeleton className="h-48 w-48 mx-auto" variant="circular" />
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <Skeleton className="h-5 w-40 mb-4" variant="text" />
          <Skeleton className="h-48 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Donut Chart: Severity */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Alerts by Severity</h3>
        <div className="h-48" role="img" aria-label="Severity distribution chart">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={severityData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                dataKey="value"
                label={({ name, percent }) => `${name} ${( percent ?? 0 * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {severityData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={SEVERITY_COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        {/* Legend */}
        <div className="flex justify-center gap-4 mt-2">
          {severityData.map((entry, index) => (
            <div key={entry.name} className="flex items-center gap-1.5">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: SEVERITY_COLORS[index] }}
              />
              <span className="text-xs text-gray-600">
                {entry.name} ({entry.value})
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bar Chart: Source Module */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Alerts by Source</h3>
        <div className="h-48" role="img" aria-label="Source distribution chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={sourceData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" tick={{ fontSize: 12, fill: '#6B7280' }} />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 12, fill: '#6B7280' }}
                width={100}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                }}
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {sourceData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={SOURCE_COLORS[index]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}