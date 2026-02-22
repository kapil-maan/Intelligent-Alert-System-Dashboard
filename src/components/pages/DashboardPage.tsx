import { useCallback } from 'react';
import { AlertCircle, ShieldAlert, CheckCircle2, Clock } from 'lucide-react';
import { useAlerts, useDashboardSummary } from '@/hooks/useAlerts';
import { useAlertStore } from '@/store/useAlertStore';
import { AlertFilters } from '@/types';
import { StatCard } from '@/components/molecules/StatCard';
import { SeverityBar } from '@/components/molecules/SeverityBar';
import { SearchBar } from '@/components/molecules/SearchBar';
import { FilterBar } from '@/components/molecules/FilterBar';
import { Pagination } from '@/components/molecules/Pagination';
import { AlertTable } from '@/components/organisms/AlertTable';
import { AlertDetail } from '@/components/organisms/AlertDetail';
import { TopOffenders } from '@/components/organisms/TopOffenders';
import { TrendChart } from '@/components/organisms/TrendChart';
import { DistributionCharts } from '@/components/organisms/DistributionCharts';
import { AutoClosedPanel } from '@/components/organisms/AutoClosedPanel';

// ============================================
// DASHBOARD PAGE
// The main landing view — Command Center
// CONCEPT: This is a "Page" component in atomic design.
// It composes organisms and molecules together.
// It handles page-level state coordination.
// ============================================

export function DashboardPage() {
  const { data: summary, isLoading: summaryLoading } = useDashboardSummary();
  const { data: alertsData, isLoading: alertsLoading } = useAlerts();
  const {
    filters,
    setFilters,
    resetFilters,
    selectedAlertId,
    setSelectedAlertId,
    isDetailOpen,
    setDetailOpen,
  } = useAlertStore();

  // Determine if any filters are active
  const hasActiveFilters = !!(
    filters.severity ||
    filters.status ||
    filters.sourceType ||
    filters.dateFrom ||
    filters.dateTo ||
    filters.search
  );

  // Handle filter changes
  const handleFilterChange = useCallback(
    (key: string, value: string) => {
      setFilters({ [key]: value || undefined });
    },
    [setFilters]
  );

  // Handle search
  const handleSearch = useCallback(
    (search: string) => {
      setFilters({ search: search || undefined });
    },
    [setFilters]
  );

  // Handle sort
  const handleSort = useCallback(
    (column: string) => {
      const isSameColumn = filters.sortBy === column;
      setFilters({
        sortBy: column as AlertFilters['sortBy'],
        sortOrder: isSameColumn && filters.sortOrder === 'asc' ? 'desc' : 'asc',
        page: filters.page, // preserve page on sort
      });
    },
    [filters.sortBy, filters.sortOrder, filters.page, setFilters]
  );

  // Handle alert click — open detail modal
  const handleAlertClick = useCallback(
    (alertId: string) => {
      setSelectedAlertId(alertId);
      setDetailOpen(true);
    },
    [setSelectedAlertId, setDetailOpen]
  );

  // Handle detail close
  const handleDetailClose = useCallback(() => {
    setDetailOpen(false);
    setSelectedAlertId(null);
  }, [setDetailOpen, setSelectedAlertId]);

  return (
    <div className="space-y-6">
      {/* ======== SECTION A: Command Center Overview ======== */}
      <section aria-label="Command Center Overview">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Command Center</h2>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard
            title="Total Open"
            value={summary?.totalOpen ?? 0}
            icon={<AlertCircle className="w-5 h-5" />}
            color="blue"
            isLoading={summaryLoading}
          />
          <StatCard
            title="Escalated (Critical)"
            value={summary?.escalatedCritical ?? 0}
            icon={<ShieldAlert className="w-5 h-5" />}
            color="red"
            isLoading={summaryLoading}
          />
          <StatCard
            title="Auto-Closed (Today)"
            value={summary?.autoClosedToday ?? 0}
            icon={<CheckCircle2 className="w-5 h-5" />}
            color="gray"
            isLoading={summaryLoading}
          />
          <StatCard
            title="Pending Resolution"
            value={summary?.pendingResolution ?? 0}
            icon={<Clock className="w-5 h-5" />}
            color="amber"
            isLoading={summaryLoading}
          />
        </div>

        {/* Severity Breakdown Bar */}
        <SeverityBar
          critical={summary?.severityBreakdown.critical ?? 0}
          warning={summary?.severityBreakdown.warning ?? 0}
          info={summary?.severityBreakdown.info ?? 0}
          isLoading={summaryLoading}
        />
      </section>

      {/* ======== SECTION B: Top Offenders + Trend Chart ======== */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6" aria-label="Insights">
        <div className="lg:col-span-1">
          <TopOffenders />
        </div>
        <div className="lg:col-span-2">
          <TrendChart />
        </div>
      </section>

      {/* ======== SECTION: Distribution Charts ======== */}
      <section aria-label="Alert Distribution">
        <DistributionCharts />
      </section>

      {/* ======== SECTION C: Alert Table / Feed ======== */}
      <section id="alert-table" aria-label="Alert Feed">
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {/* Table Header */}
          <div className="p-4 border-b border-gray-100 space-y-4">
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              <h2 className="text-lg font-semibold text-gray-900">Alert Feed</h2>
              <div className="w-full sm:w-80">
                <SearchBar
                  value={filters.search || ''}
                  onChange={handleSearch}
                />
              </div>
            </div>

            <FilterBar
              severity={filters.severity}
              status={filters.status}
              sourceType={filters.sourceType}
              dateFrom={filters.dateFrom}
              dateTo={filters.dateTo}
              onFilterChange={handleFilterChange}
              onReset={resetFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </div>

          {/* Table Body */}
          <AlertTable
            alerts={alertsData?.data ?? []}
            isLoading={alertsLoading}
            sortBy={filters.sortBy as string}
            sortOrder={filters.sortOrder}
            onSort={handleSort}
            onAlertClick={handleAlertClick}
          />

          {/* Pagination */}
          {alertsData && (
            <div className="border-t border-gray-100">
              <Pagination
                page={alertsData.page}
                totalPages={alertsData.totalPages}
                pageSize={alertsData.pageSize}
                total={alertsData.total}
                onPageChange={(page) => setFilters({ page })}
                onPageSizeChange={(pageSize) => setFilters({ pageSize, page: 1 })}
              />
            </div>
          )}
        </div>
      </section>

      {/* ======== SECTION: Auto-Closed Transparency Panel ======== */}
      <section aria-label="Auto-Closed Alerts">
        <AutoClosedPanel />
      </section>

      {/* ======== ALERT DETAIL MODAL ======== */}
      <AlertDetail
        alertId={selectedAlertId}
        isOpen={isDetailOpen}
        onClose={handleDetailClose}
      />
    </div>
  );
}