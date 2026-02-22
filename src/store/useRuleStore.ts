import { create } from 'zustand';

interface RuleStore {
  editingRuleId: string | null;
  setEditingRuleId: (id: string | null) => void;
}

export const useRuleStore = create<RuleStore>((set) => ({
  editingRuleId: null,
  setEditingRuleId: (id) => set({ editingRuleId: id }),
}));