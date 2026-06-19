import { create } from 'zustand';
import { dashboardService, DashboardStats } from '@/services/dashboard.service';

interface DashboardStore {
  stats: DashboardStats | null;
  isLoading: boolean;
  error: string | null;
  fetchStats: () => Promise<void>;
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  stats: null,
  isLoading: false,
  error: null,

  fetchStats: async () => {
    set({ isLoading: true, error: null });
    try {
      const stats = await dashboardService.getStats();
      set({ stats, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch dashboard stats', isLoading: false });
    }
  },
}));
