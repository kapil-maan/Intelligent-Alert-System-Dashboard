import { useTopOffenders } from '@/hooks/useAlerts';
import { SourceTypeBadge } from '@/components/atoms/SourceTypeBadge';
import { Skeleton } from '@/components/atoms/Skeleton';
import { EmptyState } from '@/components/atoms/EmptyState';
import { Button } from '@/components/atoms/Button';
import { AlertTriangle, Eye } from 'lucide-react';
import { useAlertStore } from '@/store/useAlertStore';

// ============================================
// TOP OFFENDERS LEADERBOARD
// Shows top 5 drivers with most open/escalated alerts
// Quick-action to filter dashboard by specific driver
// ============================================

export function TopOffenders() {
  const { data: offenders, isLoading } = useTopOffenders();
  const setFilters = useAlertStore((state) => state.setFilters);

  const handleViewAll = (driverName: string) => {
    setFilters({ search: driverName });
    // Scroll to alert table
    document.getElementById('alert-table')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <Skeleton className="h-5 w-48 mb-4" variant="text" />
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3 py-3 border-b border-gray-50">
            <Skeleton className="h-10 w-10" variant="circular" />
            <div className="flex-1">
              <Skeleton className="h-4 w-32 mb-1" variant="text" />
              <Skeleton className="h-3 w-24" variant="text" />
            </div>
            <Skeleton className="h-8 w-20" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="w-5 h-5 text-amber-500" />
        <h3 className="text-sm font-semibold text-gray-900">Top Offenders</h3>
      </div>

      {!offenders || offenders.length === 0 ? (
        <EmptyState title="No offenders" description="No drivers with active alerts" />
      ) : (
        <div className="space-y-1">
          {offenders.map((offender, index) => (
            <div
              key={offender.driverId}
              className="flex items-center gap-3 py-3 px-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {/* Rank badge */}
              <div
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0
                  ${index === 0 ? 'bg-red-100 text-red-700' :
                    index === 1 ? 'bg-amber-100 text-amber-700' :
                    'bg-gray-100 text-gray-600'
                  }
                `}
              >
                #{index + 1}
              </div>

              {/* Driver info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {offender.driverName}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-gray-500">{offender.vehicleId}</span>
                  <SourceTypeBadge sourceType={offender.mostRecentAlertType} />
                </div>
              </div>

              {/* Alert count */}
              <div className="text-center shrink-0">
                <p className="text-lg font-bold text-red-600">{offender.alertCount}</p>
                <p className="text-xs text-gray-500">alerts</p>
              </div>

              {/* Action button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleViewAll(offender.driverName)}
                leftIcon={<Eye className="w-3 h-3" />}
              >
                View
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}