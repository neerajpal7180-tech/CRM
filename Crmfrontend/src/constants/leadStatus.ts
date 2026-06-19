import { LeadStatus, LeadPriority } from '@/types/lead.types';

export const LEAD_STATUSES: { value: LeadStatus; label: string; color: string }[] = [
  { value: 'NEW', label: 'New', color: 'bg-blue-50 text-blue-700 border-blue-200' },
  { value: 'CONTACTED', label: 'Contacted', color: 'bg-amber-50 text-amber-700 border-amber-200' },
  { value: 'QUALIFIED', label: 'Qualified', color: 'bg-violet-50 text-violet-700 border-violet-200' },
  { value: 'PROPOSAL', label: 'Proposal', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  { value: 'WON', label: 'Won', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { value: 'LOST', label: 'Lost', color: 'bg-red-50 text-red-700 border-red-200' },
];

export const LEAD_PRIORITIES: { value: LeadPriority; label: string; color: string }[] = [
  { value: 'LOW', label: 'Low', color: 'bg-gray-100 text-gray-800' },
  { value: 'MEDIUM', label: 'Medium', color: 'bg-amber-100 text-amber-800' },
  { value: 'HIGH', label: 'High', color: 'bg-rose-100 text-rose-800' },
];
