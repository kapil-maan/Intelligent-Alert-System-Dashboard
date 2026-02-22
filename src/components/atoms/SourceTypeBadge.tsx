import { AlertSourceType } from '@/types';
import { SOURCE_TYPE_CONFIG } from '@/constants';
import { Gauge, FileWarning, ThumbsDown } from 'lucide-react';

interface SourceTypeBadgeProps {
  sourceType: AlertSourceType;
}

const SOURCE_ICONS = {
  OVERSPEEDING: Gauge,
  DOCUMENT_EXPIRY: FileWarning,
  NEGATIVE_FEEDBACK: ThumbsDown,
};

export function SourceTypeBadge({ sourceType }: SourceTypeBadgeProps) {
  const config = SOURCE_TYPE_CONFIG[sourceType];
  const Icon = SOURCE_ICONS[sourceType];

  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-gray-600">
      <Icon className="w-4 h-4" aria-hidden="true" />
      {config.label}
    </span>
  );
}