'use client';

import { useEffect, useState } from 'react';
import { DashboardShell } from '@/components/dashboard-shell';
import { api } from '@/lib/api';

export default function SalesPage() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [customer, setCustomer] = useState('');
  const [items, setItems] = useState([{ product: '', quantity: 1, discount: 0 }]);
  const [paymentStatus, setPaymentStatus] = useState('Paid');

  useEffect(() => {
    api.get('/customers').then((res) => setCustomers(res.data.data.items || res.data.data));
    api.get('/products').then((res) => setProducts(res.data.data.items || res.data.data));
  }, []);

  const totals = items.reduce((acc, row) => {
    const product = products.find((p) => p._id === row.product);
    if (!product) return acc;
    const sub = product.sellingPrice * row.quantity;
    const discount = row.discount || 0;
    const taxable = sub - discount;
    const tax = taxable * (product.gstPercent / 100);
    acc.subtotal += sub;
    acc.tax += tax;
    acc.discount += discount;
    return acc;
  }, { subtotal: 0, tax: 0, discount: 0 });

  const grandTotal = totals.subtotal - totals.discount + totals.tax;

  const createInvoice = async () => {
    const payload = {
      customer,
      items,
      paymentStatus,
      discount: totals.discount,
      subtotal: totals.subtotal,
      taxAmount: totals.tax,
      grandTotal
    };
    await api.post('/sales', payload);
    window.print();
  };

  return (
    <DashboardShell>
      <h1 className="text-2xl font-bold mb-4">Billing / Sales</h1>
      <div className="space-y-3 bg-white dark:bg-slate-900 rounded p-4 shadow">
        <select className="border rounded p-2 w-full" value={customer} onChange={(e) => setCustomer(e.target.value)}>
          <option value="">Select Customer</option>
          {customers.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        {items.map((item, idx) => (
          <div className="grid md:grid-cols-4 gap-2" key={idx}>
            <select className="border rounded p-2" value={item.product} onChange={(e) => { const next = [...items]; next[idx].product = e.target.value; setItems(next); }}>
              <option value="">Product</option>
              {products.map((p) => <option key={p._id} value={p._id}>{p.name}</option>)}
            </select>
            <input className="border rounded p-2" type="number" min={1} value={item.quantity} onChange={(e) => { const next = [...items]; next[idx].quantity = Number(e.target.value); setItems(next); }} />
            <input className="border rounded p-2" type="number" min={0} value={item.discount} onChange={(e) => { const next = [...items]; next[idx].discount = Number(e.target.value); setItems(next); }} />
            <button className="border rounded p-2" onClick={() => setItems([...items, { product: '', quantity: 1, discount: 0 }])}>Add Row</button>
          </div>
        ))}
        <select className="border rounded p-2 w-full" value={paymentStatus} onChange={(e) => setPaymentStatus(e.target.value)}>
          <option>Paid</option>
          <option>Pending</option>
        </select>
        <div className="text-sm space-y-1">
          <p>Subtotal: {totals.subtotal.toFixed(2)}</p>
          <p>GST: {totals.tax.toFixed(2)}</p>
          <p>Discount: {totals.discount.toFixed(2)}</p>
          <p className="font-semibold">Grand Total: {grandTotal.toFixed(2)}</p>
        </div>
        <button className="bg-blue-600 text-white rounded px-4 py-2" onClick={createInvoice}>Create Invoice & Print</button>
      </div>
    </DashboardShell>
  );
}
