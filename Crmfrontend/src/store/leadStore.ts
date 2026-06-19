import { create } from 'zustand';
import { Lead, LeadQueryParams } from '@/types/lead.types';
import { leadService } from '@/services/lead.service';

interface LeadStore {
  leads: Lead[];
  totalCount: number;
  selectedLead: Lead | null;
  isLoading: boolean;
  error: string | null;

  fetchLeads: (params?: LeadQueryParams) => Promise<void>;
  fetchLeadById: (id: string) => Promise<void>;
  createLead: (data: any, creatorName: string) => Promise<void>;
  updateLead: (id: string, data: any) => Promise<void>;
  deleteLead: (id: string) => Promise<void>;
  addComment: (leadId: string, content: string, userId: string, userName: string) => Promise<void>;
  setSelectedLead: (lead: Lead | null) => void;
}

export const useLeadStore = create<LeadStore>((set) => ({
  leads: [],
  totalCount: 0,
  selectedLead: null,
  isLoading: false,
  error: null,

  fetchLeads: async (params) => {
    set({ isLoading: true, error: null });
    try {
      const response = await leadService.getLeads(params);
      set({ leads: response.data, totalCount: response.total, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch leads', isLoading: false });
    }
  },

  fetchLeadById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const lead = await leadService.getLeadById(id);
      set({ selectedLead: lead, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch lead details', isLoading: false });
    }
  },

  createLead: async (data) => {
    set({ isLoading: true, error: null });
    try {
      await leadService.createLead(data);
      set({ isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to create lead', isLoading: false });
      throw err;
    }
  },

  updateLead: async (id, data) => {
    set({ isLoading: true, error: null });
    try {
      const updated = await leadService.updateLead(id, data);
      set((state) => ({
        leads: state.leads.map((l) => (l.id === id ? updated : l)),
        selectedLead: state.selectedLead?.id === id ? updated : state.selectedLead,
        isLoading: false,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to update lead', isLoading: false });
      throw err;
    }
  },

  deleteLead: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await leadService.deleteLead(id);
      set((state) => ({
        leads: state.leads.filter((l) => l.id !== id),
        totalCount: Math.max(0, state.totalCount - 1),
        isLoading: false,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to delete lead', isLoading: false });
      throw err;
    }
  },

  addComment: async (leadId, content) => {
    try {
      const comment = await leadService.addComment(leadId, content);
      set((state) => {
        if (!state.selectedLead || state.selectedLead.id !== leadId) return {};
        const updatedLead = {
          ...state.selectedLead,
          comments: [...(state.selectedLead.comments || []), comment],
        };
        return {
          selectedLead: updatedLead,
          leads: state.leads.map((l) => (l.id === leadId ? updatedLead : l)),
        };
      });
    } catch (err: any) {
      set({ error: err.message || 'Failed to add comment' });
      throw err;
    }
  },

  setSelectedLead: (lead) => set({ selectedLead: lead }),
}));
