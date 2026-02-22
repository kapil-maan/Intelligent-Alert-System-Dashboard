import { AlertSeverity } from '@/types';
import { SEVERITY_CONFIG } from '@/constants';
import { AlertTriangle, AlertCircle, Info } from 'lucide-react';

interface SeverityBadgeProps {
  severity: AlertSeverity;
}

const SEVERITY_ICONS = {
  CRITICAL: AlertTriangle,
  WARNING: AlertCircle,
  INFO: Info,
};

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  const config = SEVERITY_CONFIG[severity];
  const Icon = SEVERITY_ICONS[severity];

  return (
    <span
      className={`
        inline-flex items-center gap-1 rounded-md font-medium text-xs
        px-2 py-1 ${config.bgLight} ${config.textColor} ${config.border} border
      `}
      role="status"
      aria-label={`Severity: ${config.label}`}
    >
      <Icon className="w-3 h-3" aria-hidden="true" />
      {config.label}
    </span>
  );
}