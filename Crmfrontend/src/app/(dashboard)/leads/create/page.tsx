'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLead } from '@/hooks/useLead';
import LeadForm from '@/components/leads/LeadForm';
import { LeadInput } from '@/schemas/lead.schema';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';

export default function CreateLeadPage() {
  const router = useRouter();
  const { createLead, error } = useLead();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (data: LeadInput) => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      await createLead(data);
      router.push(ROUTES.LEADS.LIST);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to create lead. Please check fields.');
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href={ROUTES.LEADS.LIST}
          className="rounded-lg p-2 text-gray-500 hover:bg-slate-100 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Create Business Lead</h1>
          <p className="text-sm text-gray-500 mt-1">Register a new client opportunity inside the CRM pipeline</p>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-xs font-semibold text-red-600 max-w-2xl">
          {errorMsg}
        </div>
      )}

      <LeadForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
}
