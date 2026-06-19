import React from 'react';
import Link from 'next/link';
import { Edit2, Trash2 } from 'lucide-react';
import { User } from '@/types/auth.types';
import { formatDate } from '@/lib/utils';
import { ROUTES } from '@/constants/routes';

interface UserTableProps {
  users: User[];
  onDelete: (id: string) => void;
  currentUserId?: string;
}

export default function UserTable({ users, onDelete, currentUserId }: UserTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="w-full border-collapse text-left text-sm text-gray-700">
        <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-gray-500 border-b border-gray-200">
          <tr>
            <th className="px-6 py-4">Name</th>
            <th className="px-6 py-4">Email</th>
            <th className="px-6 py-4">Role</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Joined Date</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-slate-100 transition-colors">
              <td className="px-6 py-4 font-semibold text-gray-900">
                {user.name} {user.id === currentUserId && <span className="text-[10px] bg-indigo-500/10 text-indigo-600 border border-indigo-500/20 px-1.5 py-0.5 rounded ml-2 font-normal">You</span>}
              </td>
              <td className="px-6 py-4 text-gray-500">{user.email}</td>
              <td className="px-6 py-4">
                <span className="inline-flex items-center rounded-md bg-slate-50 px-2 py-1 text-xs font-medium text-gray-700 ring-1 ring-inset ring-gray-200 capitalize">
                  {user.role.toLowerCase()}
                </span>
              </td>
              <td className="px-6 py-4">
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  user.isActive
                    ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                    : 'bg-red-500/10 text-red-600 border border-red-500/20'
                }`}>
                  {user.isActive ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td className="px-6 py-4 text-gray-500 text-xs">{formatDate(user.createdAt)}</td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-2">
                  <Link
                    href={ROUTES.USERS.EDIT(user.id)}
                    className="rounded-lg p-2 text-gray-500 hover:bg-slate-100 hover:text-amber-600 transition-colors"
                    title="Edit User"
                  >
                    <Edit2 className="h-4.5 w-4.5" />
                  </Link>
                  {user.id !== currentUserId && (
                    <button
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete ${user.name}?`)) {
                          onDelete(user.id);
                        }
                      }}
                      className="rounded-lg p-2 text-gray-500 hover:bg-red-500/10 hover:text-red-600 transition-colors"
                      title="Delete User"
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
