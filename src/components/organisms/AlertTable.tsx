import { memo, useCallback } from 'react';
import { format } from 'date-fns';
import { ArrowUpDown, ArrowUp, ArrowDown, Eye } from 'lucide-react';
import { Alert } from '@/types';
import { StatusBadge } from '@/components/atoms/StatusBadge';
import { SeverityBadge } from '@/components/atoms/SeverityBadge';
import { SourceTypeBadge } from '@/components/atoms/SourceTypeBadge';
import { Skeleton } from '@/components/atoms/Skeleton';
import { EmptyState } from '@/components/atoms/EmptyState';

// ============================================
// ALERT TABLE
// The main data table — highly optimized
// CONCEPT: memo() — React.memo prevents re-renders when props
// haven't changed. For a table with 100+ rows, this matters A LOT.
// ============================================

interface AlertTableProps {
  alerts: Alert[];
  isLoading: boolean;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  onSort: (column: string) => void;
  onAlertClick: (alertId: string) => void;
}

// Memoized row component — only re-renders when THIS row's data changes
const AlertRow = memo(function AlertRow({
  alert,
  onAlertClick,
}: {
  alert: Alert;
  onAlertClick: (id: string) => void;
}) {
  return (
    <tr
      className="hover:bg-gray-50 transition-colors cursor-pointer group"
      onClick={() => onAlertClick(alert.id)}
      // ACCESSIBILITY: Make row keyboard-navigable
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onAlertClick(alert.id);
        }
      }}
      role="row"
    >
      <td className="px-4 py-3 text-sm font-mono text-gray-600">{alert.id}</td>
      <td className="px-4 py-3">
        <SourceTypeBadge sourceType={alert.sourceType} />
      </td>
      <td className="px-4 py-3">
        <SeverityBadge severity={alert.severity} />
      </td>
      <td className="px-4 py-3">
        <StatusBadge status={alert.status} />
      </td>
      <td className="px-4 py-3 text-sm text-gray-600">
        {format(new Date(alert.createdAt), 'MMM dd, yyyy HH:mm')}
      </td>
      <td className="px-4 py-3">
        <div>
          <p className="text-sm font-medium text-gray-900">{alert.driverName}</p>
          <p className="text-xs text-gray-500">{alert.vehicleId}</p>
        </div>
      </td>
      <td className="px-4 py-3">
        <button
          className="opacity-0 group-hover:opacity-100 p-1.5 rounded-md hover:bg-blue-50 text-blue-600 transition-all"
          onClick={(e) => {
            e.stopPropagation();
            onAlertClick(alert.id);
          }}
          aria-label={`View details for alert ${alert.id}`}
        >
          <Eye className="w-4 h-4" />
        </button>
      </td>
    </tr>
  );
});

// Sort icon helper
function SortIcon({ column, sortBy, sortOrder }: { column: string; sortBy?: string; sortOrder?: string }) {
  if (sortBy !== column) return <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />;
  return sortOrder === 'asc' ? (
    <ArrowUp className="w-3.5 h-3.5 text-blue-600" />
  ) : (
    <ArrowDown className="w-3.5 h-3.5 text-blue-600" />
  );
}

export function AlertTable({ alerts, isLoading, sortBy, sortOrder, onSort, onAlertClick }: AlertTableProps) {
  // Memoized click handler to prevent unnecessary re-renders
  const handleAlertClick = useCallback(
    (id: string) => onAlertClick(id),
    [onAlertClick]
  );

  const columns = [
    { key: 'id', label: 'Alert ID', sortable: true },
    { key: 'sourceType', label: 'Source', sortable: true },
    { key: 'severity', label: 'Severity', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'createdAt', label: 'Timestamp', sortable: true },
    { key: 'driverName', label: 'Driver / Vehicle', sortable: true },
    { key: 'actions', label: '', sortable: false },
  ];

  // Loading state: show skeleton rows
  if (isLoading) {
    return (
      <div className="overflow-x-auto">
        <table className="w-full" role="table">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              {columns.map((col) => (
                <th key={col.key} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="border-b border-gray-100">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3">
                    <Skeleton className="h-5 w-full" variant="text" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // Empty state
  if (alerts.length === 0) {
    return (
      <EmptyState
        title="No alerts found"
        description="Try adjusting your filters or search query to find alerts."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full" role="table" aria-label="Alerts table">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`
                  px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider
                  ${col.sortable ? 'cursor-pointer hover:bg-gray-100 select-none' : ''}
                `}
                onClick={col.sortable ? () => onSort(col.key) : undefined}
                aria-sort={
                  sortBy === col.key
                    ? sortOrder === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : undefined
                }
              >
                <div className="flex items-center gap-1.5">
                  {col.label}
                  {col.sortable && <SortIcon column={col.key} sortBy={sortBy} sortOrder={sortOrder} />}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {alerts.map((alert) => (
            <AlertRow key={alert.id} alert={alert} onAlertClick={handleAlertClick} />
          ))}
        </tbody>
      </table>
    </div>
  );
}