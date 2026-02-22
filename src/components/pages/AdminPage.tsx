import { RuleList } from '@/components/organisms/RuleList';

// ============================================
// ADMIN PAGE
// Rule Configuration UI for operations admins
// ============================================

export function AdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Rule Configuration</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage escalation rules, auto-close conditions, and notification triggers.
          Changes take effect immediately.
        </p>
      </div>

      <RuleList />
    </div>
  );
}