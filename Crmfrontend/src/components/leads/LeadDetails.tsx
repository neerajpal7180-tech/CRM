import React from 'react';
import { Mail, Phone, Building2, Calendar, DollarSign, User, ShieldAlert } from 'lucide-react';
import { Lead } from '@/types/lead.types';
import LeadStatusBadge from './LeadStatusBadge';
import { formatCurrency, formatDate } from '@/lib/utils';
import { LEAD_PRIORITIES } from '@/constants/leadStatus';

interface LeadDetailsProps {
  lead: Lead;
}

export default function LeadDetails({ lead }: LeadDetailsProps) {
  const priorityMatched = LEAD_PRIORITIES.find((p) => p.value === lead.priority);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-5">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{lead.name}</h2>
          <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-1">
            <Building2 className="h-4 w-4" />
            {lead.company}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <LeadStatusBadge status={lead.status} />
          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${priorityMatched?.color || 'bg-white text-gray-700'}`}>
            {lead.priority} Priority
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-700">
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-gray-200 pb-2">
            Contact Information
          </h3>
          <div className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-gray-500" />
            <a href={`mailto:${lead.email}`} className="text-indigo-600 hover:underline">
              {lead.email}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-4 w-4 text-gray-500" />
            <span>{lead.phone}</span>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-gray-200 pb-2">
            Deal Specifics
          </h3>
          <div className="flex items-center gap-3">
            <DollarSign className="h-4 w-4 text-gray-500" />
            <span className="font-semibold text-gray-900">{formatCurrency(lead.value)}</span>
          </div>
          <div className="flex items-center gap-3">
            <User className="h-4 w-4 text-gray-500" />
            <span>Assigned to: <strong className="text-gray-900">{lead.assignedToName || 'Unassigned'}</strong></span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gray-200 pt-5 text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          <span>Created on: {formatDate(lead.createdAt)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          <span>Last updated: {formatDate(lead.updatedAt)}</span>
        </div>
      </div>
    </div>
  );
}
