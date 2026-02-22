import { AlertSeverity, AlertSourceType, AlertStatus } from '@/types';
import { Filter, RotateCcw } from 'lucide-react';
import { Button } from '@/components/atoms/Button';

// ============================================
// FILTER BAR
// Provides dropdowns for filtering the alert table
// These are "controlled components" — their values come from props
// ============================================

interface FilterBarProps {
  severity?: AlertSeverity;
  status?: AlertStatus;
  sourceType?: AlertSourceType;
  dateFrom?: string;
  dateTo?: string;
  onFilterChange: (key: string, value: string) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

export function FilterBar({
  severity,
  status,
  sourceType,
  dateFrom,
  dateTo,
  onFilterChange,
  onReset,
  hasActiveFilters,
}: FilterBarProps) {
  const selectClasses = `
    text-sm rounded-lg border border-gray-300 px-3 py-2.5 bg-white
    text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500
    focus:border-transparent cursor-pointer
  `;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Filter className="w-4 h-4" />
        <span className="font-medium">Filters:</span>
      </div>

      {/* Severity Filter */}
      <select
        value={severity || ''}
        onChange={(e) => onFilterChange('severity', e.target.value)}
        className={selectClasses}
        aria-label="Filter by severity"
      >
        <option value="">All Severity</option>
        <option value="CRITICAL">Critical</option>
        <option value="WARNING">Warning</option>
        <option value="INFO">Info</option>
      </select>

      {/* Status Filter */}
      <select
        value={status || ''}
        onChange={(e) => onFilterChange('status', e.target.value)}
        className={selectClasses}
        aria-label="Filter by status"
      >
        <option value="">All Status</option>
        <option value="OPEN">Open</option>
        <option value="ESCALATED">Escalated</option>
        <option value="AUTO_CLOSED">Auto-Closed</option>
        <option value="RESOLVED">Resolved</option>
      </select>

      {/* Source Type Filter */}
      <select
        value={sourceType || ''}
        onChange={(e) => onFilterChange('sourceType', e.target.value)}
        className={selectClasses}
        aria-label="Filter by source type"
      >
        <option value="">All Sources</option>
        <option value="OVERSPEEDING">Overspeeding</option>
        <option value="DOCUMENT_EXPIRY">Document Expiry</option>
        <option value="NEGATIVE_FEEDBACK">Negative Feedback</option>
      </select>

      {/* Date From */}
      <input
        type="date"
        value={dateFrom || ''}
        onChange={(e) => onFilterChange('dateFrom', e.target.value)}
        className={selectClasses}
        aria-label="Filter from date"
      />

      {/* Date To */}
      <input
        type="date"
        value={dateTo || ''}
        onChange={(e) => onFilterChange('dateTo', e.target.value)}
        className={selectClasses}
        aria-label="Filter to date"
      />

      {/* Reset button — only visible when filters are active */}
      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={onReset} leftIcon={<RotateCcw className="w-3 h-3" />}>
          Reset
        </Button>
      )}
    </div>
  );
}