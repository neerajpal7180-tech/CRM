import React from 'react';
import { LEAD_STATUSES } from '@/constants/leadStatus';
import { LeadStatus } from '@/types/lead.types';

export default function LeadStatusBadge({ status }: { status: LeadStatus }) {
  const matched = LEAD_STATUSES.find((s) => s.value === status);
  const colorClass = matched?.color || 'bg-slate-500/10 text-gray-500 border-slate-500/20';
  const label = matched?.label || status;

  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${colorClass}`}>
      {label}
    </span>
  );
}
