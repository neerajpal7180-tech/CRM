'use client';

import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/hooks/useUser';
import { useAuth } from '@/hooks/useAuth';
import UserForm from '@/components/users/UserForm';
import { UserInput } from '@/schemas/user.schema';
import Loader from '@/components/common/Loader';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function EditUserPage({ params }: PageProps) {
  const router = useRouter();
  const { id } = use(params);
  const { selectedUser, getUserDetails, updateUser, isLoading, error } = useUser();
  const { checkPermission } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const canManage = checkPermission('USERS_MANAGE');

  useEffect(() => {
    if (id && canManage) {
      getUserDetails(id);
    }
  }, [id, canManage]);

  if (!canManage) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-red-500/10 bg-red-500/5 p-12 text-center max-w-lg mx-auto mt-16">
        <div className="rounded-full bg-red-500/10 p-4 text-red-600 mb-4 border border-red-500/20">
          <ShieldAlert className="h-8 w-8" />
        </div>
        <h3 className="text-lg font-bold text-red-700">Access Denied</h3>
        <p className="mt-2 text-sm text-red-600">
          Your account role does not have authorization to edit CRM users. Contact your administrator if this is an error.
        </p>
      </div>
    );
  }

  const handleSubmit = async (data: UserInput) => {
    if (!id) return;
    setIsSaving(true);
    setErrorMsg(null);
    try {
      await updateUser(id, data);
      router.push(ROUTES.USERS.LIST);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update user details.');
      setIsSaving(false);
    }
  };

  if (isLoading && !selectedUser) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader className="h-10 w-10 text-indigo-600" />
      </div>
    );
  }

  if (error || !selectedUser) {
    return (
      <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm font-medium text-red-600">
        Error loading user details: {error || 'User not found'}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href={ROUTES.USERS.LIST}
          className="rounded-lg p-2 text-gray-500 hover:bg-slate-100 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Edit User: {selectedUser.name}</h1>
          <p className="text-sm text-gray-500 mt-1">Modify account status, role, name, or update password details</p>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-xs font-semibold text-red-600 max-w-2xl">
          {errorMsg}
        </div>
      )}

      <UserForm initialData={selectedUser} onSubmit={handleSubmit} isLoading={isSaving} />
    </div>
  );
}
