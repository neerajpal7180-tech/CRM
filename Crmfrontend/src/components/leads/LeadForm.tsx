'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { leadSchema, LeadInput } from '@/schemas/lead.schema';
import { Lead } from '@/types/lead.types';
import { useUser } from '@/hooks/useUser';
import Loader from '@/components/common/Loader';

interface LeadFormProps {
  initialData?: Lead;
  onSubmit: (data: LeadInput) => void;
  isLoading: boolean;
}

export default function LeadForm({ initialData, onSubmit, isLoading }: LeadFormProps) {
  const { users, getFilteredUsers, isLoading: loadingUsers } = useUser();

  useEffect(() => {
    // Load all active users to assign
    getFilteredUsers({ limit: 100 });
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: initialData
      ? {
          name: initialData.name,
          email: initialData.email,
          phone: initialData.phone,
          company: initialData.company,
          status: initialData.status,
          priority: initialData.priority,
          assignedTo: initialData.assignedTo,
          value: initialData.value,
        }
      : {
          status: 'NEW',
          priority: 'MEDIUM',
          value: 0,
        },
  });

  if (loadingUsers) {
    return <Loader className="h-10 w-10 text-indigo-600 my-8" />;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl bg-white p-6 rounded-xl border border-gray-200 shadow-xl">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
            Contact Name
          </label>
          <input
            id="name"
            type="text"
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            placeholder="John Doe"
            {...register('name')}
          />
          {errors.name && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="company" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
            Company Name
          </label>
          <input
            id="company"
            type="text"
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            placeholder="Acme Corp"
            {...register('company')}
          />
          {errors.company && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.company.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            placeholder="john@example.com"
            {...register('email')}
          />
          {errors.email && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
            Phone Number
          </label>
          <input
            id="phone"
            type="text"
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            placeholder="1234567890"
            {...register('phone')}
          />
          {errors.phone && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="status" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
            Status
          </label>
          <select
            id="status"
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            {...register('status')}
          >
            <option value="NEW" className="bg-white">New</option>
            <option value="CONTACTED" className="bg-white">Contacted</option>
            <option value="QUALIFIED" className="bg-white">Qualified</option>
            <option value="PROPOSAL" className="bg-white">Proposal</option>
            <option value="WON" className="bg-white">Won</option>
            <option value="LOST" className="bg-white">Lost</option>
          </select>
          {errors.status && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.status.message}</p>}
        </div>

        <div>
          <label htmlFor="priority" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
            Priority
          </label>
          <select
            id="priority"
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            {...register('priority')}
          >
            <option value="LOW" className="bg-white">Low</option>
            <option value="MEDIUM" className="bg-white">Medium</option>
            <option value="HIGH" className="bg-white">High</option>
          </select>
          {errors.priority && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.priority.message}</p>}
        </div>

        <div>
          <label htmlFor="assignedTo" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
            Assigned Sales Representative
          </label>
          <select
            id="assignedTo"
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            {...register('assignedTo')}
          >
            <option value="" className="bg-white">Select Agent...</option>
            {users.map((u) => (
              <option key={u.id} value={u.id} className="bg-white">
                {u.name} ({u.role.toLowerCase()})
              </option>
            ))}
          </select>
          {errors.assignedTo && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.assignedTo.message}</p>}
        </div>

        <div>
          <label htmlFor="value" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
            Deal Value ($)
          </label>
          <input
            id="value"
            type="number"
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            placeholder="0.00"
            {...register('value', { valueAsNumber: true })}
          />
          {errors.value && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.value.message}</p>}
        </div>
      </div>

      <div className="flex justify-end gap-3 border-t border-gray-200 pt-6 mt-8">
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 disabled:opacity-50"
        >
          {isLoading ? 'Saving...' : initialData ? 'Update Lead' : 'Create Lead'}
        </button>
      </div>
    </form>
  );
}
