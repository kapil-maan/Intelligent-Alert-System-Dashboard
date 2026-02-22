import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { useTrendData } from '@/hooks/useAlerts';
import { Skeleton } from '@/components/atoms/Skeleton';
import { format, parseISO, startOfWeek } from 'date-fns';
import { TrendDataPoint } from '@/types';

// ============================================
// TREND OVER TIME CHART
// Line chart showing daily/weekly alert trends
// CONCEPT: ResponsiveContainer from Recharts automatically
// resizes the chart to fit its parent container
// ============================================

export function TrendChart() {
  const { data: trendData, isLoading } = useTrendData();
  const [view, setView] = useState<'daily' | 'weekly'>('daily');

  // Aggregate data by week if weekly view is selected
  const chartData = useMemo(() => {
    if (!trendData) return [];

    if (view === 'daily') return trendData;

    // Aggregate by week
    const weekMap = new Map<string, TrendDataPoint>();
    trendData.forEach((point) => {
      const weekStart = format(startOfWeek(parseISO(point.date)), 'yyyy-MM-dd');
      const existing = weekMap.get(weekStart);
      if (existing) {
        existing.totalAlerts += point.totalAlerts;
        existing.escalations += point.escalations;
        existing.autoClosures += point.autoClosures;
        existing.resolutions += point.resolutions;
      } else {
        weekMap.set(weekStart, { ...point, date: weekStart });
      }
    });

    return Array.from(weekMap.values());
  }, [trendData, view]);

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <Skeleton className="h-5 w-48 mb-4" variant="text" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-900">Alert Trends</h3>
        <div className="flex rounded-lg border border-gray-200 overflow-hidden">
          <button
            onClick={() => setView('daily')}
            className={`px-3 py-1.5 text-xs font-medium transition-colors ${
              view === 'daily'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Daily
          </button>
          <button
            onClick={() => setView('weekly')}
            className={`px-3 py-1.5 text-xs font-medium transition-colors ${
              view === 'weekly'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Weekly
          </button>
        </div>
      </div>

      <div className="h-64" role="img" aria-label="Alert trend chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="date"
              tickFormatter={(date) => format(parseISO(date), 'MMM dd')}
              tick={{ fontSize: 12, fill: '#6B7280' }}
            />
            <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} />
            <Tooltip
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #e5e7eb',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
              labelFormatter={(date) => format(parseISO(date as string), 'MMMM dd, yyyy')}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="totalAlerts"
              stroke="#3B82F6"
              strokeWidth={2}
              name="Total Alerts"
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="escalations"
              stroke="#EF4444"
              strokeWidth={2}
              name="Escalations"
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="autoClosures"
              stroke="#6B7280"
              strokeWidth={2}
              name="Auto-Closures"
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="resolutions"
              stroke="#10B981"
              strokeWidth={2}
              name="Resolutions"
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}