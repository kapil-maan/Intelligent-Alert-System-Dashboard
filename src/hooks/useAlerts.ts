import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { alertService } from '@/services/alertService';
import { useAlertStore } from '@/store/useAlertStore';
import { POLLING_INTERVAL } from '@/constants';
import toast from 'react-hot-toast';

// ============================================
// CUSTOM HOOKS FOR ALERT DATA
// These wrap TanStack Query to provide clean APIs to components
// ============================================

// Hook: Fetch paginated alerts based on current filters
export function useAlerts() {
  const filters = useAlertStore((state) => state.filters);

  return useQuery({
    // queryKey is like a cache key — when filters change, data refetches
    queryKey: ['alerts', filters],
    queryFn: () => alertService.getAlerts(filters),
    // Keep previous data while new data loads (smoother UX)
    placeholderData: (previousData) => previousData,
  });
}

// Hook: Fetch single alert detail
export function useAlertDetail(id: string | null) {
  return useQuery({
    queryKey: ['alert', id],
    queryFn: () => alertService.getAlertById(id!),
    enabled: !!id, // Only fetch when id is provided
  });
}

// Hook: Dashboard summary with polling
export function useDashboardSummary() {
  return useQuery({
    queryKey: ['dashboard-summary'],
    queryFn: alertService.getDashboardSummary,
    refetchInterval: POLLING_INTERVAL, // Live updates via polling!
    // WHY POLLING OVER WEBSOCKET?
    // 1. Simpler to implement (no server needed for demo)
    // 2. More reliable (no connection management)
    // 3. Good enough for 10-second update intervals
    // 4. In production, WebSocket would be better for sub-second updates
  });
}

// Hook: Top offenders with polling
export function useTopOffenders() {
  return useQuery({
    queryKey: ['top-offenders'],
    queryFn: alertService.getTopOffenders,
    refetchInterval: POLLING_INTERVAL,
  });
}

// Hook: Trend data
export function useTrendData() {
  return useQuery({
    queryKey: ['trend-data'],
    queryFn: alertService.getTrendData,
  });
}

// Hook: Auto-closed alerts
export function useAutoClosedAlerts(period: '24h' | '7d') {
  return useQuery({
    queryKey: ['auto-closed', period],
    queryFn: () => alertService.getAutoClosedAlerts(period),
  });
}

// Hook: Resolve alert mutation
export function useResolveAlert() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: alertService.resolveAlert,
    onSuccess: () => {
      // Invalidate all queries that might be affected
      // This triggers automatic refetch — dashboard stays up to date
      queryClient.invalidateQueries({ queryKey: ['alerts'] });
      queryClient.invalidateQueries({ queryKey: ['alert'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-summary'] });
      queryClient.invalidateQueries({ queryKey: ['top-offenders'] });
      toast.success('Alert resolved successfully');
    },
    onError: () => {
      toast.error('Failed to resolve alert. Please try again.');
    },
  });
}