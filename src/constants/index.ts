// ============================================
// APPLICATION CONSTANTS
// Centralized constants prevent magic strings/numbers
// ============================================

export const SEVERITY_CONFIG = {
  CRITICAL: { label: 'Critical', color: 'bg-red-500', textColor: 'text-red-700', bgLight: 'bg-red-50', border: 'border-red-200' },
  WARNING: { label: 'Warning', color: 'bg-amber-500', textColor: 'text-amber-700', bgLight: 'bg-amber-50', border: 'border-amber-200' },
  INFO: { label: 'Info', color: 'bg-blue-500', textColor: 'text-blue-700', bgLight: 'bg-blue-50', border: 'border-blue-200' },
} as const;

export const STATUS_CONFIG = {
  OPEN: { label: 'Open', color: 'bg-blue-500', textColor: 'text-blue-700', bgLight: 'bg-blue-50' },
  ESCALATED: { label: 'Escalated', color: 'bg-red-500', textColor: 'text-red-700', bgLight: 'bg-red-50' },
  AUTO_CLOSED: { label: 'Auto-Closed', color: 'bg-gray-500', textColor: 'text-gray-700', bgLight: 'bg-gray-50' },
  RESOLVED: { label: 'Resolved', color: 'bg-green-500', textColor: 'text-green-700', bgLight: 'bg-green-50' },
} as const;

export const SOURCE_TYPE_CONFIG = {
  OVERSPEEDING: { label: 'Overspeeding', icon: 'Gauge' },
  DOCUMENT_EXPIRY: { label: 'Document Expiry', icon: 'FileWarning' },
  NEGATIVE_FEEDBACK: { label: 'Negative Feedback', icon: 'ThumbsDown' },
} as const;

// Polling interval for live updates (in milliseconds)
// WHY 10 SECONDS? → Balance between real-time feel and server load
// In production, WebSocket would be preferred for true real-time
export const POLLING_INTERVAL = 10000;

export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
export const DEFAULT_PAGE_SIZE = 10;