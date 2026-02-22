// ============================================
// ALERT TYPES
// These define the shape of our core data
// ============================================

export type AlertSeverity = 'CRITICAL' | 'WARNING' | 'INFO';
export type AlertStatus = 'OPEN' | 'ESCALATED' | 'AUTO_CLOSED' | 'RESOLVED';
export type AlertSourceType = 'OVERSPEEDING' | 'DOCUMENT_EXPIRY' | 'NEGATIVE_FEEDBACK';

// The main Alert interface — this is what each alert looks like
export interface Alert {
  id: string;
  sourceType: AlertSourceType;
  severity: AlertSeverity;
  status: AlertStatus;
  createdAt: string;           // ISO 8601 timestamp
  updatedAt: string;
  driverName: string;
  driverId: string;
  vehicleId: string;
  ruleTriggered: string;       // Which rule caused this alert
  metadata: AlertMetadata;     // Type-specific data
  transitions: StateTransition[]; // Lifecycle history
}

// Discriminated union — different alert types carry different metadata
// CONCEPT: This is a TypeScript pattern where the 'type' field determines
// which other fields are available. It provides type safety.
export type AlertMetadata =
  | { type: 'OVERSPEEDING'; speed: number; speedLimit: number; location: string }
  | { type: 'DOCUMENT_EXPIRY'; documentName: string; expiryDate: string; daysOverdue: number }
  | { type: 'NEGATIVE_FEEDBACK'; rating: number; comment: string; tripId: string };

// Each state change is recorded as a transition
export interface StateTransition {
  from: AlertStatus | 'CREATED';
  to: AlertStatus;
  timestamp: string;
  reason: string;
  isAutomatic: boolean;        // Was this done by the system or manually?
}

// ============================================
// RULE TYPES
// ============================================
export interface EscalationRule {
  id: string;
  name: string;
  alertType: AlertSourceType;
  condition: {
    countThreshold: number;    // e.g., 3 alerts
    timeWindowMinutes: number; // e.g., within 60 minutes
  };
  action: 'ESCALATE' | 'AUTO_CLOSE' | 'NOTIFY';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ============================================
// DASHBOARD SUMMARY TYPES
// ============================================
export interface DashboardSummary {
  totalOpen: number;
  escalatedCritical: number;
  autoClosedToday: number;
  pendingResolution: number;
  severityBreakdown: {
    critical: number;
    warning: number;
    info: number;
  };
}

// ============================================
// TOP OFFENDER TYPE
// ============================================
export interface TopOffender {
  driverId: string;
  driverName: string;
  vehicleId: string;
  alertCount: number;
  mostRecentAlertType: AlertSourceType;
}

// ============================================
// TREND DATA FOR CHARTS
// ============================================
export interface TrendDataPoint {
  date: string;
  totalAlerts: number;
  escalations: number;
  autoClosures: number;
  resolutions: number;
}

// ============================================
// API RESPONSE TYPES
// ============================================
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Filter parameters for the alert table
export interface AlertFilters {
  severity?: AlertSeverity;
  status?: AlertStatus;
  sourceType?: AlertSourceType;
  dateFrom?: string;
  dateTo?: string;
  search?: string;
  sortBy?: keyof Alert;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}
