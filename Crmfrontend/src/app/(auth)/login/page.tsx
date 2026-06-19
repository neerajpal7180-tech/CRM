'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginInput } from '@/schemas/login.schema';
import { useAuthContext } from '@/providers/AuthProvider';
import { Briefcase, Lock, Mail, ShieldAlert } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuthContext();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    setErrorMsg(null);
    setIsSubmitting(true);
    try {
      await login(data);
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication failed. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-8 backdrop-blur-md shadow-2xl shadow-indigo-500/10">
      <div className="flex flex-col items-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/30">
          <Briefcase className="h-6 w-6" />
        </div>
        <h2 className="mt-6 text-center text-2xl font-bold tracking-tight text-gray-900">
          Sign in to CRM Hub
        </h2>
        <p className="mt-1 text-center text-xs text-gray-500">
          Enter your professional credentials below
        </p>
      </div>

      {errorMsg && (
        <div className="mt-6 flex items-start gap-2.5 rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-xs font-medium text-red-600">
          <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form className="mt-6 space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
            Email Address
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Mail className="h-4 w-4 text-gray-500" />
            </div>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className="block w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900 placeholder-gray-400 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              placeholder="name@company.com"
              {...register('email')}
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-xs text-rose-600 font-medium">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
            Password
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Lock className="h-4 w-4 text-gray-500" />
            </div>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              className="block w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900 placeholder-gray-400 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              placeholder="••••••••"
              {...register('password')}
            />
          </div>
          {errors.password && (
            <p className="mt-1 text-xs text-rose-600 font-medium">{errors.password.message}</p>
          )}
        </div>

        <div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="group relative flex w-full justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Verifying Account...' : 'Sign In'}
          </button>
        </div>
      </form>

      <div className="mt-8 border-t border-gray-200 pt-6">
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 text-center">
          Quick Test Credentials
        </h4>
        <div className="space-y-2 text-xs text-gray-500">
          <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-gray-200">
            <span><strong>Admin</strong>: admin@example.com</span>
            <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-[10px] text-gray-600">admin123</span>
          </div>
          <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-gray-200">
            <span><strong>Manager</strong>: manager@example.com</span>
            <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-[10px] text-gray-600">manager123</span>
          </div>
          <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-gray-200">
            <span><strong>Sales Rep</strong>: sales@example.com</span>
            <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-[10px] text-gray-600">sales123</span>
          </div>
        </div>
      </div>
    </div>
  );
}