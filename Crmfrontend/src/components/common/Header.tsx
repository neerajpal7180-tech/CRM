'use client';

import React from 'react';
import { useAuthContext } from '@/providers/AuthProvider';
import { Bell, Briefcase } from 'lucide-react';

export default function Header() {
  const { user } = useAuthContext();

  return (
    <header className="fixed left-0 right-0 top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white/90 px-6 backdrop-blur-md">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-md shadow-indigo-600/30">
          <Briefcase className="h-5 w-5" />
        </div>
        <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
          CRM Hub
        </span>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative rounded-lg p-2 text-gray-500 transition-all hover:bg-slate-100 hover:text-gray-900">
          <span className="sr-only">View notifications</span>
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-indigo-500 ring-2 ring-white"></span>
        </button>

        <div className="h-6 w-px bg-gray-200"></div>

        {user && (
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-gray-700">{user.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user.role.toLowerCase()}</p>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600/10 text-xs font-semibold text-indigo-600 border border-indigo-500/20">
              {user.name.slice(0, 2).toUpperCase()}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
