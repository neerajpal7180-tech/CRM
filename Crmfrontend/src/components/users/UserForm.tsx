'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { userSchema, UserInput } from '@/schemas/user.schema';
import { User } from '@/types/auth.types';

interface UserFormProps {
  initialData?: User;
  onSubmit: (data: UserInput) => void;
  isLoading: boolean;
}

export default function UserForm({ initialData, onSubmit, isLoading }: UserFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserInput>({
    resolver: zodResolver(userSchema),
    defaultValues: initialData
      ? {
          name: initialData.name,
          email: initialData.email,
          role: initialData.role,
          isActive: initialData.isActive,
          password: '',
        }
      : {
          isActive: true,
          role: 'SALES',
        },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl bg-white p-6 rounded-xl border border-gray-200 shadow-xl">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
            User Name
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
          <label htmlFor="role" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
            System Role
          </label>
          <select
            id="role"
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            {...register('role')}
          >
            <option value="ADMIN" className="bg-white">Admin</option>
            <option value="MANAGER" className="bg-white">Manager</option>
            <option value="SALES" className="bg-white">Sales Representative</option>
          </select>
          {errors.role && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.role.message}</p>}
        </div>

        <div>
          <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
            Password {initialData && <span className="text-[10px] text-gray-500 lowercase">(leave empty to keep current)</span>}
          </label>
          <input
            id="password"
            type="password"
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            placeholder="••••••••"
            {...register('password')}
          />
          {errors.password && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.password.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-center gap-3">
            <input
              id="isActive"
              type="checkbox"
              className="h-4 w-4 rounded border-gray-200 bg-white text-indigo-600 focus:ring-indigo-500/20 focus:ring-offset-white"
              {...register('isActive')}
            />
            <label htmlFor="isActive" className="text-sm font-semibold text-gray-700">
              Account is Active and enabled
            </label>
          </div>
          {errors.isActive && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.isActive.message}</p>}
        </div>
      </div>

      <div className="flex justify-end gap-3 border-t border-gray-200 pt-6 mt-8">
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 disabled:opacity-50"
        >
          {isLoading ? 'Saving...' : initialData ? 'Update Account' : 'Create Account'}
        </button>
      </div>
    </form>
  );
}
