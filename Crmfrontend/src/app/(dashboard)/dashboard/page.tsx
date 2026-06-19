'use client';

import React, { useEffect } from 'react';
import { useDashboardStore } from '@/store/dashboardStore';
import Loader from '@/components/common/Loader';
import {
  Briefcase,
  TrendingUp,
  DollarSign,
  Layers,
  Activity,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle,
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';

export default function DashboardPage() {
  const { stats, fetchStats, isLoading, error } = useDashboardStore();

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  if (isLoading) {
    return (
      <div className="flex h-[calc(100vh-8rem)] items-center justify-center">
        <Loader className="h-10 w-10 text-indigo-600" />
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm font-medium text-red-600">
        Error loading stats: {error || 'No stats data available'}
      </div>
    );
  }

  const statCards = [
    {
      label: 'Total Leads',
      value: stats.totalLeads,
      icon: Briefcase,
      color: 'from-blue-500 to-cyan-500 shadow-blue-500/10',
    },
    {
      label: 'Closed-Won Revenue',
      value: formatCurrency(stats.totalRevenue),
      icon: DollarSign,
      color: 'from-emerald-500 to-emerald-500 shadow-emerald-500/10',
    },
    {
      label: 'Conversion Rate',
      value: `${stats.conversionRate}%`,
      icon: TrendingUp,
      color: 'from-violet-500 to-indigo-500 shadow-violet-500/10',
    },
    {
      label: 'Pipeline Value',
      value: formatCurrency(stats.pipelineValue),
      icon: Layers,
      color: 'from-amber-500 to-orange-500 shadow-amber-500/10',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-6 md:p-8 shadow-xl shadow-indigo-500/20">
        <div className="absolute right-0 top-0 -mr-20 -mt-20 h-80 w-80 rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute left-1/3 bottom-0 -ml-20 -mb-20 h-60 w-60 rounded-full bg-white/5 blur-3xl"></div>

        <div className="relative z-10 space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white border border-white/20">
            <ShieldCheck className="h-3.5 w-3.5" /> Performance Analytics Active
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
            Welcome to your Dashboard
          </h1>
          <p className="text-sm text-indigo-100 max-w-xl">
            Monitor incoming leads, coordinate your sales representatives, and track deal closures with real-time analytics.
          </p>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-5 shadow-lg transition-all hover:border-gray-300 hover:shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 group-hover:text-gray-600 transition-colors">
                  {card.label}
                </span>
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${card.color} text-white shadow-md`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-2xl font-bold text-gray-900 md:text-3xl tracking-tight">
                  {card.value}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sub-analytics & Recents Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Status Distribution */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-xl lg:col-span-2 space-y-5">
          <div className="flex items-center justify-between border-b border-gray-200 pb-4">
            <div>
              <h3 className="text-base font-bold text-gray-900">Pipeline Pipeline Distribution</h3>
              <p className="text-xs text-gray-500 mt-0.5">Leads status allocation and accumulated value</p>
            </div>
            <Link
              href={ROUTES.LEADS.LIST}
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              View Pipeline <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-4">
            {stats.statusDistribution.map((item) => {
              const percentage = stats.totalLeads > 0 ? (item.count / stats.totalLeads) * 100 : 0;
              return (
                <div key={item.status} className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-gray-700 capitalize">
                      {item.status.toLowerCase()} ({item.count})
                    </span>
                    <span className="text-gray-500 font-medium">{formatCurrency(item.value)}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Updates & Activity Feed */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-gray-200 pb-4">
            <div>
              <h3 className="text-base font-bold text-gray-900">Recent Updates</h3>
              <p className="text-xs text-gray-500 mt-0.5">Live activities logged across leads</p>
            </div>
            <Activity className="h-4 w-4 text-gray-500" />
          </div>

          <div className="flow-root">
            <ul className="-mb-8">
              {stats.recentActivity.map((activity, idx) => (
                <li key={idx}>
                  <div className="relative pb-8">
                    {idx !== stats.recentActivity.length - 1 ? (
                      <span className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true"></span>
                    ) : null}
                    <div className="relative flex space-x-3">
                      <div>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600">
                          <CheckCircle className="h-4 w-4" />
                        </span>
                      </div>
                      <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                        <div>
                          <p className="text-xs text-gray-700 font-medium">{activity.message}</p>
                        </div>
                        <div className="whitespace-nowrap text-right text-[10px] text-gray-500">
                          {new Date(activity.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
