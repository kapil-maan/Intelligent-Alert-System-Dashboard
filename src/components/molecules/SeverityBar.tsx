import { Skeleton } from '@/components/atoms/Skeleton';

// ============================================
// SEVERITY BREAKDOWN BAR
// A horizontal stacked bar showing Critical/Warning/Info ratio
// Visual representation of alert severity distribution
// ============================================

interface SeverityBarProps {
  critical: number;
  warning: number;
  info: number;
  isLoading?: boolean;
}

export function SeverityBar({ critical, warning, info, isLoading }: SeverityBarProps) {
  const total = critical + warning + info;

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <Skeleton className="h-4 w-40 mb-4" variant="text" />
        <Skeleton className="h-6 w-full mb-3" />
        <div className="flex gap-4">
          <Skeleton className="h-3 w-20" variant="text" />
          <Skeleton className="h-3 w-20" variant="text" />
          <Skeleton className="h-3 w-20" variant="text" />
        </div>
      </div>
    );
  }

  if (total === 0) return null;

  const criticalPct = (critical / total) * 100;
  const warningPct = (warning / total) * 100;
  const infoPct = (info / total) * 100;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="text-sm font-medium text-gray-500 mb-4">Severity Breakdown</h3>

      {/* Stacked Bar */}
      <div
        className="flex h-6 rounded-full overflow-hidden mb-3"
        role="img"
        aria-label={`Severity: ${critical} critical, ${warning} warning, ${info} info`}
      >
        {criticalPct > 0 && (
          <div
            className="bg-red-500 transition-all duration-500 flex items-center justify-center"
            style={{ width: `${criticalPct}%` }}
          >
            {criticalPct > 10 && (
              <span className="text-xs font-medium text-white">{Math.round(criticalPct)}%</span>
            )}
          </div>
        )}
        {warningPct > 0 && (
          <div
            className="bg-amber-500 transition-all duration-500 flex items-center justify-center"
            style={{ width: `${warningPct}%` }}
          >
            {warningPct > 10 && (
              <span className="text-xs font-medium text-white">{Math.round(warningPct)}%</span>
            )}
          </div>
        )}
        {infoPct > 0 && (
          <div
            className="bg-blue-500 transition-all duration-500 flex items-center justify-center"
            style={{ width: `${infoPct}%` }}
          >
            {infoPct > 10 && (
              <span className="text-xs font-medium text-white">{Math.round(infoPct)}%</span>
            )}
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="text-gray-600">Critical ({critical})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-amber-500" />
          <span className="text-gray-600">Warning ({warning})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-blue-500" />
          <span className="text-gray-600">Info ({info})</span>
        </div>
      </div>
    </div>
  );
}