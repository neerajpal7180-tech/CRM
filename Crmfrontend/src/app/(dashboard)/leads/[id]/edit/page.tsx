'use client';

import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { useLead } from '@/hooks/useLead';
import LeadForm from '@/components/leads/LeadForm';
import { LeadInput } from '@/schemas/lead.schema';
import Loader from '@/components/common/Loader';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function EditLeadPage({ params }: PageProps) {
  const router = useRouter();
  const { id } = use(params);
  const { selectedLead, getLeadDetails, updateLead, isLoading, error } = useLead();
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      getLeadDetails(id);
    }
  }, [id]);

  const handleSubmit = async (data: LeadInput) => {
    if (!id) return;
    setIsSaving(true);
    setErrorMsg(null);
    try {
      await updateLead(id, data);
      router.push(ROUTES.LEADS.DETAILS(id));
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update lead details.');
      setIsSaving(false);
    }
  };

  if (isLoading && !selectedLead) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader className="h-10 w-10 text-indigo-600" />
      </div>
    );
  }

  if (error || !selectedLead) {
    return (
      <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm font-medium text-red-600">
        Error loading lead details: {error || 'Lead not found'}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href={ROUTES.LEADS.DETAILS(selectedLead.id)}
          className="rounded-lg p-2 text-gray-500 hover:bg-slate-100 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Edit Lead: {selectedLead.name}</h1>
          <p className="text-sm text-gray-500 mt-1">Modify status, priority, or update deal metadata info</p>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-xs font-semibold text-red-600 max-w-2xl">
          {errorMsg}
        </div>
      )}

      <LeadForm initialData={selectedLead} onSubmit={handleSubmit} isLoading={isSaving} />
    </div>
  );
}
