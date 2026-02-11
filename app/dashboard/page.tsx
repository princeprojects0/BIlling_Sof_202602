'use client';

import { useEffect, useState } from 'react';
import { DashboardShell } from '@/components/dashboard-shell';
import { api } from '@/lib/api';
import { DashboardMetrics } from '@/types';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [salesTrend, setSalesTrend] = useState<{ period: string; total: number }[]>([]);

  useEffect(() => {
    api.get('/dashboard/summary').then((res) => setMetrics(res.data.data));
    api.get('/reports/sales?period=daily').then((res) => setSalesTrend(res.data.data));
  }, []);

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid md:grid-cols-5 gap-4 mb-6">
        {[
          ['Total Sales (Today)', metrics?.totalSalesToday ?? 0],
          ['Total Revenue', metrics?.totalRevenue ?? 0],
          ['Total Purchases', metrics?.totalPurchases ?? 0],
          ['Total Expenses', metrics?.totalExpenses ?? 0],
          ['Low Stock Alerts', metrics?.lowStockAlerts?.length ?? 0]
        ].map(([label, value]) => (
          <div key={label as string} className="bg-white dark:bg-slate-900 rounded p-4 shadow">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-xl font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <div className="bg-white dark:bg-slate-900 rounded p-4 shadow h-72 mb-6">
        <h2 className="font-semibold mb-2">Sales Trend</h2>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={salesTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="period" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-3">
        <a href="/products" className="px-4 py-2 rounded bg-blue-600 text-white">Add Product</a>
        <a href="/sales" className="px-4 py-2 rounded bg-emerald-600 text-white">Create Invoice</a>
        <a href="/customers" className="px-4 py-2 rounded bg-indigo-600 text-white">Add Customer</a>
      </div>
    </DashboardShell>
  );
}
