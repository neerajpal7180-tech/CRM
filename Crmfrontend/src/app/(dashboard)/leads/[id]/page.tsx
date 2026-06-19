'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLead } from '@/hooks/useLead';
import LeadDetails from '@/components/leads/LeadDetails';
import CommentList from '@/components/leads/CommentList';
import AddCommentForm from '@/components/leads/AddCommentForm';
import Loader from '@/components/common/Loader';
import { ArrowLeft, Edit2, ShieldAlert } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function LeadDetailsPage({ params }: PageProps) {
  const router = useRouter();
  const { id } = use(params);
  const { selectedLead, getLeadDetails, addComment, isLoading, error } = useLead();
  const [commentLoading, setCommentLoading] = useState(false);

  useEffect(() => {
    if (id) {
      getLeadDetails(id);
    }
  }, [id]);

  const handleAddComment = async (content: string) => {
    if (!id) return;
    try {
      await addComment(id, content);
    } catch (err) {
      console.error(err);
    }
  };

  if (isLoading) {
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href={ROUTES.LEADS.LIST}
            className="rounded-lg p-2 text-gray-500 hover:bg-slate-100 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Lead Details</h1>
            <p className="text-sm text-gray-500 mt-1">Detailed information and history for this lead</p>
          </div>
        </div>

        <Link
          href={ROUTES.LEADS.EDIT(selectedLead.id)}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 hover:bg-slate-100 transition-all focus:outline-none"
        >
          <Edit2 className="h-4 w-4" /> Edit Details
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-6">
          <LeadDetails lead={selectedLead} />
        </div>

        {/* Lead comments / timeline notes */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-xl space-y-4 h-fit">
          <div>
            <h3 className="text-base font-bold text-gray-900">Timeline & Remarks</h3>
            <p className="text-xs text-gray-500 mt-0.5">Internal timeline updates and interaction logs</p>
          </div>
          
          <div className="border-t border-gray-200 pt-4">
            <CommentList comments={selectedLead.comments || []} />
          </div>

          <div className="border-t border-gray-200 pt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">New Remarks</h4>
            <AddCommentForm onSubmit={handleAddComment} />
          </div>
        </div>
      </div>
    </div>
  );
}
