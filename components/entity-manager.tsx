'use client';

import { useEffect, useMemo, useState } from 'react';
import { api } from '@/lib/api';
import { DashboardShell } from '@/components/dashboard-shell';

type Props = {
  title: string;
  endpoint: string;
  fields: string[];
};

export function EntityManager({ title, endpoint, fields }: Props) {
  const [items, setItems] = useState<any[]>([]);
  const [query, setQuery] = useState('');
  const [form, setForm] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<string | null>(null);

  const load = () => api.get(endpoint).then((res) => setItems(res.data.data.items || res.data.data));
  useEffect(() => { load(); }, [endpoint]);

  const filtered = useMemo(() => items.filter((item) => JSON.stringify(item).toLowerCase().includes(query.toLowerCase())), [items, query]);

  const submit = async () => {
    if (editingId) await api.put(`${endpoint}/${editingId}`, form);
    else await api.post(endpoint, form);
    setForm({});
    setEditingId(null);
    load();
  };

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold mb-4">{title}</h1>
      <div className="grid md:grid-cols-3 gap-4 mb-4">
        {fields.map((f) => (
          <input key={f} className="border rounded p-2" placeholder={f} value={form[f] || ''} onChange={(e) => setForm({ ...form, [f]: e.target.value })} />
        ))}
        <button className="bg-blue-600 text-white rounded p-2" onClick={submit}>{editingId ? 'Update' : 'Add'}</button>
      </div>
      <input className="border rounded p-2 mb-4 w-full" placeholder="Search..." value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="overflow-auto bg-white dark:bg-slate-900 rounded shadow">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              {fields.map((f) => <th key={f} className="p-2">{f}</th>)}
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item._id} className="border-b">
                {fields.map((f) => <td key={f} className="p-2">{String(item[f] ?? '')}</td>)}
                <td className="p-2 space-x-2">
                  <button onClick={() => { setEditingId(item._id); const next: Record<string, string> = {}; fields.forEach((f) => next[f] = String(item[f] ?? '')); setForm(next); }} className="text-blue-600">Edit</button>
                  <button onClick={async () => { await api.delete(`${endpoint}/${item._id}`); load(); }} className="text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
