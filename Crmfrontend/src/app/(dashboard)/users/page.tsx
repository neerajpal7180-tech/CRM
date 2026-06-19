'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useUser } from '@/hooks/useUser';
import { useAuth } from '@/hooks/useAuth';
import SearchInput from '@/components/common/SearchInput';
import Pagination from '@/components/common/Pagination';
import EmptyState from '@/components/common/EmptyState';
import Loader from '@/components/common/Loader';
import UserTable from '@/components/users/UserTable';
import UserCard from '@/components/users/UserCard';
import { UserRole } from '@/types/auth.types';
import { Plus, LayoutGrid, List, Filter, ShieldAlert } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

export default function UsersListPage() {
  const { users, totalCount, isLoading, getFilteredUsers, deleteUser } = useUser();
  const { checkPermission, user: currentUser } = useAuth();

  const [search, setSearch] = useState('');
  const [role, setRole] = useState<UserRole | ''>('');
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');

  const limit = 10;

  const hasViewPermission = checkPermission('USERS_VIEW');
  const canManage = checkPermission('USERS_MANAGE');

  useEffect(() => {
    if (hasViewPermission) {
      getFilteredUsers({
        page,
        limit,
        search,
        role: role || undefined,
      });
    }
  }, [page, search, role, hasViewPermission]);

  if (!hasViewPermission) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-red-500/10 bg-red-500/5 p-12 text-center max-w-lg mx-auto mt-16">
        <div className="rounded-full bg-red-500/10 p-4 text-red-600 mb-4 border border-red-500/20">
          <ShieldAlert className="h-8 w-8" />
        </div>
        <h3 className="text-lg font-bold text-red-700">Access Denied</h3>
        <p className="mt-2 text-sm text-red-600">
          Your account role does not have authorization to view user management. Contact your system administrator if this is an error.
        </p>
      </div>
    );
  }

  const handleSearch = (val: string) => {
    setSearch(val);
    setPage(1);
  };

  const handleRoleChange = (val: string) => {
    setRole(val as UserRole | '');
    setPage(1);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteUser(id);
      getFilteredUsers({ page, limit, search, role: role || undefined });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">User Directory</h1>
          <p className="text-sm text-gray-500 mt-1">Manage system accounts, access privileges, and roles permissions</p>
        </div>

        {canManage && (
          <Link
            href={ROUTES.USERS.CREATE}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          >
            <Plus className="h-4 w-4" /> New Account
          </Link>
        )}
      </div>

      {/* Filter and search bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center bg-white border border-gray-200 rounded-xl p-4">
        <div className="flex-1">
          <SearchInput placeholder="Search accounts by name, email..." onSearch={handleSearch} />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-gray-500 text-xs font-semibold">
            <Filter className="h-4 w-4" /> FILTERS:
          </div>

          <select
            value={role}
            onChange={(e) => handleRoleChange(e.target.value)}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-700 focus:border-indigo-500 focus:outline-none"
          >
            <option value="">All Roles</option>
            <option value="ADMIN">Admin</option>
            <option value="MANAGER">Manager</option>
            <option value="SALES">Sales Rep</option>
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
      ) : users.length === 0 ? (
        <EmptyState
          title="No users found"
          description="We couldn't find any account directories matching your filters. Add a new account to extend access."
          actionLabel={canManage ? 'Add Account' : undefined}
          onAction={canManage ? () => window.location.href = ROUTES.USERS.CREATE : undefined}
        />
      ) : viewMode === 'table' ? (
        <div className="hidden md:block">
          <UserTable users={users} onDelete={handleDelete} currentUserId={currentUser?.id} />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((userObj) => (
            <UserCard key={userObj.id} user={userObj} onDelete={handleDelete} currentUserId={currentUser?.id} />
          ))}
        </div>
      )}

      {/* Fallback to grid view on smaller viewports */}
      {viewMode === 'table' && users.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:hidden">
          {users.map((userObj) => (
            <UserCard key={userObj.id} user={userObj} onDelete={handleDelete} currentUserId={currentUser?.id} />
          ))}
        </div>
      )}

      <Pagination currentPage={page} totalCount={totalCount} limit={limit} onPageChange={setPage} />
    </div>
  );
}
