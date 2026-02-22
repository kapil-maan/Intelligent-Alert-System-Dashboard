import { useState } from 'react';
import { useRules, useToggleRule } from '@/hooks/useRules';
import { EscalationRule } from '@/types';
import { Toggle } from '@/components/atoms/Toggle';
import { Button } from '@/components/atoms/Button';
import { Skeleton } from '@/components/atoms/Skeleton';
import { SourceTypeBadge } from '@/components/atoms/SourceTypeBadge';
import { Settings, Edit2, Shield } from 'lucide-react';
import { RuleEditForm } from './RuleEditForm';

// ============================================
// RULE LIST VIEW
// Displays all escalation rules with toggle and edit actions
// CONCEPT: Container/Presentational pattern
// - This is a CONTAINER: it fetches data, handles state, passes to children
// - RuleCard below is PRESENTATIONAL: it only renders what it receives
// ============================================

export function RuleList() {
  const { data: rules, isLoading } = useRules();
  const toggleRule = useToggleRule();
  const [editingRule, setEditingRule] = useState<EscalationRule | null>(null);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-6">
          <Skeleton className="h-6 w-6" variant="circular" />
          <Skeleton className="h-6 w-48" variant="text" />
        </div>
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-32 w-full" />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <Shield className="w-5 h-5 text-blue-600" />
        <h2 className="text-lg font-semibold text-gray-900">Escalation Rules</h2>
        <span className="text-sm text-gray-500 ml-2">
          ({rules?.filter(r => r.isActive).length || 0} active)
        </span>
      </div>

      <div className="space-y-4">
        {rules?.map((rule) => (
          <RuleCard
            key={rule.id}
            rule={rule}
            onToggle={() => toggleRule.mutate(rule.id)}
            onEdit={() => setEditingRule(rule)}
            isToggling={toggleRule.isPending}
          />
        ))}
      </div>

      {/* Rule Edit Modal */}
      {editingRule && (
        <RuleEditForm
          rule={editingRule}
          isOpen={!!editingRule}
          onClose={() => setEditingRule(null)}
        />
      )}
    </div>
  );
}

// ============================================
// RULE CARD (Presentational Component)
// ============================================

interface RuleCardProps {
  rule: EscalationRule;
  onToggle: () => void;
  onEdit: () => void;
  isToggling: boolean;
}

function RuleCard({ rule, onToggle, onEdit, isToggling }: RuleCardProps) {
  // Human-readable condition text
  const conditionText = `Escalate if count ≥ ${rule.condition.countThreshold} within ${
    rule.condition.timeWindowMinutes >= 60
      ? `${rule.condition.timeWindowMinutes / 60} hour${rule.condition.timeWindowMinutes / 60 > 1 ? 's' : ''}`
      : `${rule.condition.timeWindowMinutes} min`
  }`;

  const actionColors = {
    ESCALATE: 'text-red-600 bg-red-50',
    AUTO_CLOSE: 'text-gray-600 bg-gray-50',
    NOTIFY: 'text-blue-600 bg-blue-50',
  };

  return (
    <div
      className={`
        rounded-xl border p-5 transition-all duration-200
        ${rule.isActive
          ? 'bg-white border-gray-200 hover:shadow-md'
          : 'bg-gray-50 border-gray-100 opacity-75'
        }
      `}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Left: Rule info */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className={`text-sm font-semibold ${rule.isActive ? 'text-gray-900' : 'text-gray-500'}`}>
              {rule.name}
            </h3>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${actionColors[rule.action]}`}>
              {rule.action.replace('_', ' ')}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <SourceTypeBadge sourceType={rule.alertType} />
            <span className="text-gray-400">|</span>
            <span className="flex items-center gap-1 text-gray-600">
              <Settings className="w-3.5 h-3.5" />
              {conditionText}
            </span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4">
          <Toggle
            checked={rule.isActive}
            onChange={onToggle}
            label={`Toggle ${rule.name}`}
            disabled={isToggling}
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={onEdit}
            leftIcon={<Edit2 className="w-3.5 h-3.5" />}
          >
            Edit
          </Button>
        </div>
      </div>
    </div>
  );
}