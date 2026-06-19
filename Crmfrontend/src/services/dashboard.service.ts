import api from '@/lib/axios';

export interface DashboardStats {
  totalLeads: number;
  conversionRate: number;
  totalRevenue: number;
  activeLeads: number;
  pipelineValue: number;
  statusDistribution: { status: string; count: number; value: number }[];
  priorityDistribution: { priority: string; count: number }[];
  recentActivity: { id: string; type: string; message: string; time: string }[];
}

export const dashboardService = {
  getStats: async (): Promise<DashboardStats> => {
    const response = await api.get('/dashboard/stats');
    return response.data?.data ?? response.data;
  },
};