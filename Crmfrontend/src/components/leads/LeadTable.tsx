import React from 'react';
import Link from 'next/link';
import { Eye, Edit2, Trash2, ShieldAlert } from 'lucide-react';
import { Lead } from '@/types/lead.types';
import LeadStatusBadge from './LeadStatusBadge';
import { formatCurrency, formatDate } from '@/lib/utils';
import { LEAD_PRIORITIES } from '@/constants/leadStatus';
import { ROUTES } from '@/constants/routes';

interface LeadTableProps {
  leads: Lead[];
  onDelete: (id: string) => void;
  canDelete: boolean;
}

export default function LeadTable({ leads, onDelete, canDelete }: LeadTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="w-full border-collapse text-left text-sm text-gray-700">
        <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-gray-500 border-b border-gray-200">
          <tr>
            <th className="px-6 py-4">Lead / Company</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Priority</th>
            <th className="px-6 py-4">Value</th>
            <th className="px-6 py-4">Assigned To</th>
            <th className="px-6 py-4">Created Date</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {leads.map((lead) => {
            const priorityMatched = LEAD_PRIORITIES.find((p) => p.value === lead.priority);
            
            return (
              <tr key={lead.id} className="hover:bg-slate-100 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-semibold text-gray-900">{lead.name}</div>
                  <div className="text-xs text-gray-500">{lead.company}</div>
                </td>
                <td className="px-6 py-4">
                  <LeadStatusBadge status={lead.status} />
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${priorityMatched?.color || 'bg-slate-100 text-gray-700'}`}>
                    {lead.priority}
                  </span>
                </td>
                <td className="px-6 py-4 font-medium text-gray-900">
                  {formatCurrency(lead.value)}
                </td>
                <td className="px-6 py-4 text-gray-500">
                  {lead.assignedToName || 'Unassigned'}
                </td>
                <td className="px-6 py-4 text-gray-500 text-xs">
                  {formatDate(lead.createdAt)}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <Link
                      href={ROUTES.LEADS.DETAILS(lead.id)}
                      className="rounded-lg p-2 text-gray-500 hover:bg-slate-100 hover:text-indigo-700 transition-colors"
                      title="View Details"
                    >
                      <Eye className="h-4.5 w-4.5" />
                    </Link>
                    <Link
                      href={ROUTES.LEADS.EDIT(lead.id)}
                      className="rounded-lg p-2 text-gray-500 hover:bg-slate-100 hover:text-amber-600 transition-colors"
                      title="Edit Lead"
                    >
                      <Edit2 className="h-4.5 w-4.5" />
                    </Link>
                    {canDelete && (
                      <button
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this lead?')) {
                            onDelete(lead.id);
                          }
                        }}
                        className="rounded-lg p-2 text-gray-500 hover:bg-red-500/10 hover:text-red-600 transition-colors"
                        title="Delete Lead"
                      >
                        <Trash2 className="h-4.5 w-4.5" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
