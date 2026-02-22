import { create } from 'zustand';
import { AlertFilters } from '@/types';
import { DEFAULT_PAGE_SIZE } from '@/constants';

// ============================================
// ALERT STORE
// This holds GLOBAL state — things multiple components need
// Local state (like "is this dropdown open?") stays in components
// ============================================

interface AlertStore {
  // Filter state — shared between filter controls and the data table
  filters: AlertFilters;
  setFilters: (filters: Partial<AlertFilters>) => void;
  resetFilters: () => void;

  // Selected alert for detail view
  selectedAlertId: string | null;
  setSelectedAlertId: (id: string | null) => void;

  // UI state
  isDetailOpen: boolean;
  setDetailOpen: (open: boolean) => void;
}

const defaultFilters: AlertFilters = {
  page: 1,
  pageSize: DEFAULT_PAGE_SIZE,
  sortBy: 'createdAt',
  sortOrder: 'desc',
};

export const useAlertStore = create<AlertStore>((set) => ({
  filters: defaultFilters,
  setFilters: (newFilters) =>
    set((state) => ({
      filters: {
        ...state.filters,
        ...newFilters,
        // Reset to page 1 when filters change (not when page changes)
        page: newFilters.page !== undefined ? newFilters.page : 1,
      },
    })),
  resetFilters: () => set({ filters: defaultFilters }),

  selectedAlertId: null,
  setSelectedAlertId: (id) => set({ selectedAlertId: id }),

  isDetailOpen: false,
  setDetailOpen: (open) => set({ isDetailOpen: open }),
}));