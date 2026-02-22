import { Alert, AlertFilters, DashboardSummary, PaginatedResponse, TopOffender, TrendDataPoint } from '@/types';

// ============================================
// ALERT API SERVICE
// Pure functions that make HTTP calls
// No React code here — just fetch calls
// ============================================

const BASE_URL = '/api';

// Helper to build query string from filter object
function buildQueryString(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value));
    }
  });
  return searchParams.toString();
}

export const alertService = {
  // Fetch paginated alerts with filters
  async getAlerts(filters: AlertFilters): Promise<PaginatedResponse<Alert>> {
    const query = buildQueryString(filters as Record<string, unknown>);
    const response = await fetch(`${BASE_URL}/alerts?${query}`);
    if (!response.ok) throw new Error('Failed to fetch alerts');
    return response.json();
  },

  // Fetch single alert by ID
  async getAlertById(id: string): Promise<Alert> {
    const response = await fetch(`${BASE_URL}/alerts/${id}`);
    if (!response.ok) throw new Error('Failed to fetch alert details');
    return response.json();
  },

  // Resolve an alert manually
  async resolveAlert(id: string): Promise<Alert> {
    const response = await fetch(`${BASE_URL}/alerts/${id}/resolve`, {
      method: 'PATCH',
    });
    if (!response.ok) throw new Error('Failed to resolve alert');
    return response.json();
  },

  // Dashboard summary
  async getDashboardSummary(): Promise<DashboardSummary> {
    const response = await fetch(`${BASE_URL}/dashboard/summary`);
    if (!response.ok) throw new Error('Failed to fetch summary');
    return response.json();
  },

  // Top offenders
  async getTopOffenders(): Promise<TopOffender[]> {
    const response = await fetch(`${BASE_URL}/dashboard/top-offenders`);
    if (!response.ok) throw new Error('Failed to fetch top offenders');
    return response.json();
  },

  // Trend data
  async getTrendData(): Promise<TrendDataPoint[]> {
    const response = await fetch(`${BASE_URL}/dashboard/trends`);
    if (!response.ok) throw new Error('Failed to fetch trends');
    return response.json();
  },

  // Auto-closed alerts
  async getAutoClosedAlerts(period: '24h' | '7d'): Promise<Alert[]> {
    const response = await fetch(`${BASE_URL}/alerts/auto-closed?period=${period}`);
    if (!response.ok) throw new Error('Failed to fetch auto-closed alerts');
    return response.json();
  },
};