import React from 'react';
import Link from 'next/link';
import { Eye, Edit2, Trash2, Calendar, DollarSign, User } from 'lucide-react';
import { Lead } from '@/types/lead.types';
import LeadStatusBadge from './LeadStatusBadge';
import { formatCurrency, formatDate } from '@/lib/utils';
import { LEAD_PRIORITIES } from '@/constants/leadStatus';
import { ROUTES } from '@/constants/routes';

interface LeadCardProps {
  lead: Lead;
  onDelete: (id: string) => void;
  canDelete: boolean;
}

export default function LeadCard({ lead, onDelete, canDelete }: LeadCardProps) {
  const priorityMatched = LEAD_PRIORITIES.find((p) => p.value === lead.priority);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 hover:border-gray-300 transition-all shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="font-semibold text-gray-900 text-base">{lead.name}</h4>
          <span className="text-xs text-gray-500">{lead.company}</span>
        </div>
        <LeadStatusBadge status={lead.status} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-b border-gray-200 py-3 text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <DollarSign className="h-4 w-4 text-gray-500" />
          <span className="font-medium text-gray-900">{formatCurrency(lead.value)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <User className="h-4 w-4 text-gray-500" />
          <span className="truncate">{lead.assignedToName || 'Unassigned'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Calendar className="h-4 w-4 text-gray-500" />
          <span>{formatDate(lead.createdAt).split(',')[0]}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className={`inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-medium ${priorityMatched?.color || 'bg-white text-gray-700'}`}>
            {lead.priority} Priority
          </span>
        </div>
      </div>

      <div className="mt-4 flex justify-between items-center">
        <span className="text-[10px] text-gray-400">ID: {lead.id}</span>
        <div className="flex gap-1.5">
          <Link
            href={ROUTES.LEADS.DETAILS(lead.id)}
            className="rounded-lg p-2 text-gray-500 hover:bg-slate-100 hover:text-indigo-700 transition-colors"
          >
            <Eye className="h-4 w-4" />
          </Link>
          <Link
            href={ROUTES.LEADS.EDIT(lead.id)}
            className="rounded-lg p-2 text-gray-500 hover:bg-slate-100 hover:text-amber-600 transition-colors"
          >
            <Edit2 className="h-4 w-4" />
          </Link>
          {canDelete && (
            <button
              onClick={() => {
                if (confirm('Are you sure you want to delete this lead?')) {
                  onDelete(lead.id);
                }
              }}
              className="rounded-lg p-2 text-gray-500 hover:bg-red-500/10 hover:text-red-600 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
