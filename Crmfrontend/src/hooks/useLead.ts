import { useLeadStore } from '@/store/leadStore';
import { LeadQueryParams } from '@/types/lead.types';
import { LeadInput } from '@/schemas/lead.schema';
import { useAuth } from './useAuth';

export function useLead() {
  const { user } = useAuth();
  const {
    leads,
    totalCount,
    selectedLead,
    isLoading,
    error,
    fetchLeads,
    fetchLeadById,
    createLead,
    updateLead,
    deleteLead,
    addComment,
    setSelectedLead,
  } = useLeadStore();

  const getFilteredLeads = async (params?: LeadQueryParams) => {
    // If user is sales, filter by assignedTo them unless already filtering
    const roleBasedParams = { ...params };
    if (user && user.role === 'SALES') {
      roleBasedParams.assignedTo = user.id;
    }
    await fetchLeads(roleBasedParams);
  };

  const getLeadDetails = async (id: string) => {
    await fetchLeadById(id);
  };

  const handleCreateLead = async (data: LeadInput) => {
    await createLead(data, user?.name || 'Unknown');
  };

  const handleUpdateLead = async (id: string, data: Partial<LeadInput>) => {
    await updateLead(id, data);
  };

  const handleDeleteLead = async (id: string) => {
    await deleteLead(id);
  };

  const handleAddComment = async (leadId: string, content: string) => {
    if (!user) throw new Error('You must be logged in to comment');
    await addComment(leadId, content, user.id, user.name);
  };

  return {
    leads,
    totalCount,
    selectedLead,
    isLoading,
    error,
    getFilteredLeads,
    getLeadDetails,
    createLead: handleCreateLead,
    updateLead: handleUpdateLead,
    deleteLead: handleDeleteLead,
    addComment: handleAddComment,
    setSelectedLead,
  };
}
