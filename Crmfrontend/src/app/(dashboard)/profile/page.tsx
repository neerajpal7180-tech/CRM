'use client';

import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { ShieldCheck, User, Mail, Shield, Key } from 'lucide-react';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [isSaving, setIsSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSaving(true);
    setSuccess(false);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));
      updateUser({ name });
      setSuccess(true);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  if (!user) return null;

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">My Profile</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your account credentials and personalization settings</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Info card */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-xl space-y-6">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 text-2xl font-bold text-white mb-4 shadow-lg shadow-indigo-500/10">
              {user.name.slice(0, 2).toUpperCase()}
            </div>
            <h3 className="text-lg font-bold text-gray-900">{user.name}</h3>
            <span className="text-xs text-gray-500 capitalize">{user.role.toLowerCase()}</span>
          </div>

          <div className="border-t border-gray-200 pt-4 space-y-3.5 text-sm text-gray-500">
            <div className="flex items-center gap-3">
              <Mail className="h-4.5 w-4.5 text-gray-500" />
              <span className="truncate">{user.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="h-4.5 w-4.5 text-gray-500" />
              <span>Privilege role: <strong className="text-gray-700 capitalize">{user.role.toLowerCase()}</strong></span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-4.5 w-4.5 text-gray-500" />
              <span>Status: <strong className="text-emerald-600">Active</strong></span>
            </div>
          </div>
        </div>

        {/* Update Form */}
        <div className="md:col-span-2 rounded-xl border border-gray-200 bg-white p-6 shadow-xl space-y-6">
          <div>
            <h3 className="text-base font-bold text-gray-900">Account Details</h3>
            <p className="text-xs text-gray-500 mt-0.5">Edit display settings and change security passwords</p>
          </div>

          {success && (
            <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4 text-xs font-semibold text-emerald-600">
              Profile details updated successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                Display Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                Email Address <span className="text-[10px] text-gray-500 lowercase">(non-editable)</span>
              </label>
              <input
                id="email"
                type="email"
                value={user.email}
                disabled
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-500 cursor-not-allowed"
              />
            </div>

            <div className="border-t border-gray-200 pt-5 mt-6">
              <h4 className="text-sm font-bold text-gray-700 flex items-center gap-2 mb-4">
                <Key className="h-4 w-4 text-gray-500" /> Change Security Password
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="newPass" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                    New Password
                  </label>
                  <input
                    id="newPass"
                    type="password"
                    placeholder="••••••••"
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
                <div>
                  <label htmlFor="confirmPass" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                    Confirm Password
                  </label>
                  <input
                    id="confirmPass"
                    type="password"
                    placeholder="••••••••"
                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-gray-200 pt-5">
              <button
                type="submit"
                disabled={isSaving || !name.trim()}
                className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 disabled:opacity-50"
              >
                {isSaving ? 'Saving Changes...' : 'Save Profile'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
