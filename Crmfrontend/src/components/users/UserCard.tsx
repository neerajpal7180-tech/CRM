import React from 'react';
import Link from 'next/link';
import { Edit2, Trash2, Mail, Shield } from 'lucide-react';
import { User } from '@/types/auth.types';
import { ROUTES } from '@/constants/routes';

interface UserCardProps {
  user: User;
  onDelete: (id: string) => void;
  currentUserId?: string;
}

export default function UserCard({ user, onDelete, currentUserId }: UserCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 hover:border-gray-300 transition-all shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 text-sm font-semibold text-white">
            {user.name.charAt(0)}
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 text-base">
              {user.name}
              {user.id === currentUserId && (
                <span className="text-[9px] bg-indigo-500/10 text-indigo-600 border border-indigo-500/20 px-1.5 py-0.5 rounded ml-1.5 font-normal">
                  You
                </span>
              )}
            </h4>
            <span className="text-xs text-gray-500 capitalize">{user.role.toLowerCase()}</span>
          </div>
        </div>
        
        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ${
          user.isActive
            ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
            : 'bg-red-500/10 text-red-600 border border-red-500/20'
        }`}>
          {user.isActive ? 'Active' : 'Inactive'}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
        <Mail className="h-4 w-4 text-gray-500" />
        <span className="truncate">{user.email}</span>
      </div>

      <div className="mt-5 flex justify-between items-center border-t border-gray-200 pt-3">
        <span className="text-[10px] text-gray-400">ID: {user.id}</span>
        <div className="flex gap-1">
          <Link
            href={ROUTES.USERS.EDIT(user.id)}
            className="rounded-lg p-2 text-gray-500 hover:bg-slate-100 hover:text-amber-600 transition-colors"
          >
            <Edit2 className="h-4 w-4" />
          </Link>
          {user.id !== currentUserId && (
            <button
              onClick={() => {
                if (confirm(`Are you sure you want to delete ${user.name}?`)) {
                  onDelete(user.id);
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
