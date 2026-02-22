import { AlertStatus } from '@/types';
import { STATUS_CONFIG } from '@/constants';

// ============================================
// STATUS BADGE
// A tiny, reusable component that shows alert status
// CONCEPT: "Presentational Component" — it only renders UI
// It has NO business logic, NO API calls, NO state management
// It receives props and renders them. That's it.
// ============================================

interface StatusBadgeProps {
  status: AlertStatus;
  size?: 'sm' | 'md';
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
  };

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 rounded-full font-medium
        ${config.bgLight} ${config.textColor}
        ${sizeClasses[size]}
      `}
      // ACCESSIBILITY: role and aria-label for screen readers
      role="status"
      aria-label={`Status: ${config.label}`}
    >
      {/* Colored dot indicator */}
      <span
        className={`inline-block w-2 h-2 rounded-full ${config.color}`}
        aria-hidden="true"
      />
      {config.label}
    </span>
  );
}