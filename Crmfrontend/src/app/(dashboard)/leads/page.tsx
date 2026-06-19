'use client';

import React, { useEffect, useState, useTransition } from 'react';
import Link from 'next/link';
import { useLead } from '@/hooks/useLead';
import { useAuth } from '@/hooks/useAuth';
import SearchInput from '@/components/common/SearchInput';
import Pagination from '@/components/common/Pagination';
import EmptyState from '@/components/common/EmptyState';
import Loader from '@/components/common/Loader';
import LeadTable from '@/components/leads/LeadTable';
import LeadCard from '@/components/leads/LeadCard';
import { LeadStatus, LeadPriority } from '@/types/lead.types';
import { Plus, LayoutGrid, List, Filter } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

export default function LeadsListPage() {
  const { leads, totalCount, isLoading, getFilteredLeads, deleteLead } = useLead();
  const { checkPermission, user } = useAuth();
  const [isPending, startTransition] = useTransition();

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<LeadStatus | ''>('');
  const [priority, setPriority] = useState<LeadPriority | ''>('');
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');

  const limit = 10;

  useEffect(() => {
    // Refresh leads whenever filters change
    getFilteredLeads({
      page,
      limit,
      search,
      status: status || undefined,
      priority: priority || undefined,
    });
  }, [page, search, status, priority]);

  const handleSearch = (val: string) => {
    setSearch(val);
    setPage(1);
  };

  const handleFilterChange = (type: 'status' | 'priority', value: string) => {
    if (type === 'status') {
      setStatus(value as LeadStatus | '');
    } else {
      setPriority(value as LeadPriority | '');
    }
    setPage(1);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteLead(id);
      // Refresh
      getFilteredLeads({ page, limit, search, status: status || undefined, priority: priority || undefined });
    } catch (e) {
      console.error(e);
    }
  };

  const canDelete = checkPermission('LEADS_DELETE');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Leads Pipeline</h1>
          <p className="text-sm text-gray-500 mt-1">
            {user?.role === 'SALES' ? 'Manage your assigned CRM leads' : 'Manage and assign CRM business leads'}
          </p>
        </div>

        <Link
          href={ROUTES.LEADS.CREATE}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
        >
          <Plus className="h-4 w-4" /> New Lead
        </Link>
      </div>

      {/* Filter and search bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center bg-white border border-gray-200 rounded-xl p-4">
        <div className="flex-1">
          <SearchInput placeholder="Search by name, company, email..." onSearch={handleSearch} />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-gray-500 text-xs font-semibold">
            <Filter className="h-4 w-4" /> FILTERS:
          </div>

          <select
            value={status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-700 focus:border-indigo-500 focus:outline-none"
          >
            <option value="">All Statuses</option>
            <option value="NEW">New</option>
            <option value="CONTACTED">Contacted</option>
            <option value="QUALIFIED">Qualified</option>
            <option value="PROPOSAL">Proposal</option>
            <option value="WON">Won</option>
            <option value="LOST">Lost</option>
          </select>

          <select
            value={priority}
            onChange={(e) => handleFilterChange('priority', e.target.value)}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-700 focus:border-indigo-500 focus:outline-none"
          >
            <option value="">All Priorities</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>

          <div className="h-6 w-px bg-white hidden sm:block"></div>

          <div className="flex items-center rounded-lg border border-gray-200 bg-white p-1">
            <button
              onClick={() => setViewMode('table')}
              className={`rounded p-1.5 transition-colors ${viewMode === 'table' ? 'bg-indigo-600/10 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
              title="Table View"
            >
              <List className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`rounded p-1.5 transition-colors ${viewMode === 'grid' ? 'bg-indigo-600/10 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
              title="Grid View"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader className="h-10 w-10 text-indigo-600" />
        </div>
      ) : leads.length === 0 ? (
        <EmptyState
          title="No leads found"
          description="We couldn't find any business leads matching your criteria. Try updating your filters or create a new lead."
          actionLabel="Create Lead"
          onAction={() => window.location.href = ROUTES.LEADS.CREATE}
        />
      ) : viewMode === 'table' ? (
        <div className="hidden md:block">
          <LeadTable leads={leads} onDelete={handleDelete} canDelete={canDelete} />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {leads.map((lead) => (
            <LeadCard key={lead.id} lead={lead} onDelete={handleDelete} canDelete={canDelete} />
          ))}
        </div>
      )}

      {/* Fallback to grid view on smaller viewports */}
      {viewMode === 'table' && leads.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:hidden">
          {leads.map((lead) => (
            <LeadCard key={lead.id} lead={lead} onDelete={handleDelete} canDelete={canDelete} />
          ))}
        </div>
      )}

      <Pagination currentPage={page} totalCount={totalCount} limit={limit} onPageChange={setPage} />
    </div>
  );
}
