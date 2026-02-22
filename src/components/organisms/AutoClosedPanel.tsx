import { useState, useCallback } from 'react';
import { format } from 'date-fns';
import { useAutoClosedAlerts } from '@/hooks/useAlerts';
import { Skeleton } from '@/components/atoms/Skeleton';
import { EmptyState } from '@/components/atoms/EmptyState';
import { Button } from '@/components/atoms/Button';
import { SourceTypeBadge } from '@/components/atoms/SourceTypeBadge';
import { Download, Clock } from 'lucide-react';
import Papa from 'papaparse';

export function AutoClosedPanel() {
  const [period, setPeriod] = useState<'24h' | '7d'>('24h');
  const { data: alerts, isLoading } = useAutoClosedAlerts(period);

  const handleExport = useCallback(() => {
    if (!alerts || alerts.length === 0) return;

    const csvData = alerts.map((alert) => ({
      'Alert ID': alert.id,
      'Source Type': alert.sourceType,
      'Severity': alert.severity,
      'Driver': alert.driverName,
      'Vehicle': alert.vehicleId,
      'Created At': format(new Date(alert.createdAt), 'yyyy-MM-dd HH:mm:ss'),
      'Closed At': format(new Date(alert.updatedAt), 'yyyy-MM-dd HH:mm:ss'),
      'Closure Reason': alert.transitions[alert.transitions.length - 1]?.reason || 'N/A',
    }));

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `auto-closed-alerts-${period}-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    link.click();
  }, [alerts, period]);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-gray-500" />
          <h3 className="text-sm font-semibold text-gray-900">Auto-Closed Alerts</h3>
        </div>

        <div className="flex items-center gap-3">
          {/* Period toggle */}
          <div className="flex rounded-lg border border-gray-200 overflow-hidden">
            <button
              onClick={() => setPeriod('24h')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                period === '24h'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              Last 24 Hours
            </button>
            <button
              onClick={() => setPeriod('7d')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                period === '7d'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              Last 7 Days
            </button>
          </div>

          {/* Export button */}
          <Button
            variant="secondary"
            size="sm"
            onClick={handleExport}
            leftIcon={<Download className="w-3 h-3" />}
            disabled={!alerts || alerts.length === 0}
          >
            Export CSV
          </Button>
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 py-2">
              <Skeleton className="h-4 w-20" variant="text" />
              <Skeleton className="h-4 w-32" variant="text" />
              <Skeleton className="h-4 w-48 flex-1" variant="text" />
            </div>
          ))}
        </div>
      ) : !alerts || alerts.length === 0 ? (
        <EmptyState
          title="No auto-closed alerts"
          description={`No alerts were auto-closed in the ${period === '24h' ? 'last 24 hours' : 'last 7 days'}.`}
        />
      ) : (
        <div className="overflow-x-auto max-h-64 overflow-y-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-white">
              <tr className="border-b border-gray-200 text-left">
                <th className="py-2 px-2 text-xs font-medium text-gray-500 uppercase">Alert ID</th>
                <th className="py-2 px-2 text-xs font-medium text-gray-500 uppercase">Source</th>
                <th className="py-2 px-2 text-xs font-medium text-gray-500 uppercase">Driver</th>
                <th className="py-2 px-2 text-xs font-medium text-gray-500 uppercase">Closed At</th>
                <th className="py-2 px-2 text-xs font-medium text-gray-500 uppercase">Reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {alerts.map((alert) => (
                <tr key={alert.id} className="hover:bg-gray-50">
                  <td className="py-2 px-2 font-mono text-gray-600">{alert.id}</td>
                  <td className="py-2 px-2">
                    <SourceTypeBadge sourceType={alert.sourceType} />
                  </td>
                  <td className="py-2 px-2 text-gray-700">{alert.driverName}</td>
                  <td className="py-2 px-2 text-gray-500">
                    {format(new Date(alert.updatedAt), 'MMM dd, HH:mm')}
                  </td>
                  <td className="py-2 px-2 text-gray-500 max-w-xs truncate">
                    {alert.transitions[alert.transitions.length - 1]?.reason || 'N/A'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Count footer */}
      {alerts && alerts.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
          {alerts.length} alert{alerts.length !== 1 ? 's' : ''} auto-closed in the{' '}
          {period === '24h' ? 'last 24 hours' : 'last 7 days'}
        </div>
      )}
    </div>
  );
}