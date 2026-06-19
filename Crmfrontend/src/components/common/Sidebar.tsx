'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Briefcase, Users, User, LogOut, ShieldAlert } from 'lucide-react';
import { SIDEBAR_ITEMS } from '@/constants/sidebar';
import { useAuthContext } from '@/providers/AuthProvider';

const IconMap: Record<string, React.ComponentType<any>> = {
  LayoutDashboard,
  Briefcase,
  Users,
  User,
};

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout, checkPermission } = useAuthContext();

  return (
    <aside className="fixed bottom-0 left-0 top-0 z-20 flex w-64 flex-col border-r border-gray-200 bg-white p-4 pt-20 text-gray-700">
      <div className="flex flex-1 flex-col justify-between">
        <nav className="space-y-1.5">
          {SIDEBAR_ITEMS.map((item) => {
            // Check permission if item specifies one
            if (item.permission && !checkPermission(item.permission)) {
              return null;
            }

            const IconComponent = IconMap[item.icon] || Briefcase;
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-600/10 text-indigo-600 border border-indigo-500/20'
                    : 'border border-transparent hover:bg-slate-100 hover:text-gray-900'
                }`}
              >
                <IconComponent className={`h-5 w-5 transition-transform group-hover:scale-110 ${isActive ? 'text-indigo-600' : 'text-gray-500 group-hover:text-gray-700'}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-gray-200 pt-4">
          {user && (
            <div className="mb-4 flex items-center gap-3 rounded-lg bg-white p-3 border border-gray-200">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 text-sm font-semibold text-white">
                {user.name.charAt(0)}
              </div>
              <div className="overflow-hidden">
                <p className="truncate text-sm font-semibold text-gray-900">{user.name}</p>
                <p className="truncate text-xs text-gray-500 capitalize">{user.role.toLowerCase()}</p>
              </div>
            </div>
          )}

          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-lg border border-transparent px-3 py-2.5 text-sm font-medium text-gray-500 hover:bg-red-500/10 hover:text-red-600 transition-all"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
}
