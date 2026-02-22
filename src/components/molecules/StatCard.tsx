import { ReactNode } from 'react';
import { Skeleton } from '@/components/atoms/Skeleton';
import { TrendingUp, TrendingDown } from 'lucide-react';

// ============================================
// STAT CARD
// Displays a single metric with label, value, icon
// Used in the Command Center Overview section
// CONCEPT: Molecule = combination of atoms + some layout logic
// ============================================

interface StatCardProps {
  title: string;
  value: number | string;
  icon: ReactNode;
  color: 'blue' | 'red' | 'gray' | 'amber' | 'green';
  trend?: { value: number; isPositive: boolean };
  isLoading?: boolean;
}

const COLOR_MAP = {
  blue: { bg: 'bg-blue-50', icon: 'bg-blue-100 text-blue-600', border: 'border-blue-100' },
  red: { bg: 'bg-red-50', icon: 'bg-red-100 text-red-600', border: 'border-red-100' },
  gray: { bg: 'bg-gray-50', icon: 'bg-gray-100 text-gray-600', border: 'border-gray-100' },
  amber: { bg: 'bg-amber-50', icon: 'bg-amber-100 text-amber-600', border: 'border-amber-100' },
  green: { bg: 'bg-green-50', icon: 'bg-green-100 text-green-600', border: 'border-green-100' },
};

export function StatCard({ title, value, icon, color, trend, isLoading }: StatCardProps) {
  const colors = COLOR_MAP[color];

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <div className="flex items-center justify-between mb-3">
          <Skeleton className="h-4 w-24" variant="text" />
          <Skeleton className="h-10 w-10" variant="circular" />
        </div>
        <Skeleton className="h-8 w-16" variant="text" />
      </div>
    );
  }

  return (
    <div
      className={`
        bg-white rounded-xl border ${colors.border} p-5
        hover:shadow-md transition-shadow duration-200
      `}
      role="region"
      aria-label={`${title}: ${value}`}
    >
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className={`p-2.5 rounded-lg ${colors.icon}`}>
          {icon}
        </div>
      </div>
      <div className="flex items-end gap-2">
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        {trend && (
          <span
            className={`flex items-center gap-0.5 text-xs font-medium mb-1 ${
              trend.isPositive ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {trend.isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            {Math.abs(trend.value)}%
          </span>
        )}
      </div>
    </div>
  );
}