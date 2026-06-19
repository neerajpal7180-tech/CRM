import api from '@/lib/axios';
import { Lead, LeadQueryParams } from '@/types/lead.types';
import { LeadInput } from '@/schemas/lead.schema';
import { Comment } from '@/types/comment.types';

// The backend envelope is { success, message, data, ...data }.
// `response.data.data` always holds the meaningful payload (entity or list).
export const leadService = {
  getLeads: async (params?: LeadQueryParams): Promise<{ data: Lead[]; total: number }> => {
    const response = await api.get('/leads', { params });
    const body = response.data;
    return {
      data: body?.data ?? [],
      total: body?.total ?? 0,
    };
  },

  getLeadById: async (id: string): Promise<Lead> => {
    const response = await api.get(`/leads/${id}`);
    return response.data?.data ?? response.data;
  },

  createLead: async (data: LeadInput): Promise<Lead> => {
    const response = await api.post('/leads', data);
    return response.data?.data ?? response.data;
  },

  updateLead: async (id: string, data: Partial<LeadInput>): Promise<Lead> => {
    const response = await api.put(`/leads/${id}`, data);
    return response.data?.data ?? response.data;
  },

  deleteLead: async (id: string): Promise<void> => {
    await api.delete(`/leads/${id}`);
  },

  getComments: async (leadId: string): Promise<Comment[]> => {
    const response = await api.get(`/leads/${leadId}/comments`);
    return response.data?.data ?? [];
  },

  addComment: async (leadId: string, content: string): Promise<Comment> => {
    const response = await api.post(`/leads/${leadId}/comments`, { content });
    return response.data?.data ?? response.data;
  },
};