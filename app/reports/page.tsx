'use client';

import { useState } from 'react';
import { DashboardShell } from '@/components/dashboard-shell';
import { api } from '@/lib/api';

export default function ReportsPage() {
  const [period, setPeriod] = useState('daily');
  const [rows, setRows] = useState<any[]>([]);

  const load = async () => {
    const res = await api.get(`/reports/sales?period=${period}`);
    setRows(res.data.data);
  };

  const downloadCsv = () => {
    const headers = Object.keys(rows[0] || {}).join(',');
    const values = rows.map((row) => Object.values(row).join(','));
    const blob = new Blob([[headers, ...values].join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${period}-sales-report.csv`;
    a.click();
  };

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold mb-4">Reports</h1>
      <div className="flex gap-2 mb-4">
        <select className="border rounded p-2" value={period} onChange={(e) => setPeriod(e.target.value)}>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
        <button className="px-4 py-2 rounded bg-blue-600 text-white" onClick={load}>Generate</button>
        <button className="px-4 py-2 rounded bg-emerald-600 text-white" onClick={downloadCsv}>Export CSV</button>
      </div>
      <pre className="bg-white dark:bg-slate-900 rounded p-4 overflow-auto">{JSON.stringify(rows, null, 2)}</pre>
    </DashboardShell>
  );
}
