'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  ['Dashboard', '/dashboard'],
  ['Products', '/products'],
  ['Customers', '/customers'],
  ['Sales', '/sales'],
  ['Purchases', '/purchases'],
  ['Expenses', '/expenses'],
  ['Reports', '/reports']
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen bg-white dark:bg-slate-900 border-r p-4 space-y-2">
      <h2 className="text-xl font-semibold mb-4">Inventory Billing</h2>
      {links.map(([label, href]) => (
        <Link
          key={href}
          href={href}
          className={`block rounded px-3 py-2 ${pathname.startsWith(href) ? 'bg-blue-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}
        >
          {label}
        </Link>
      ))}
    </aside>
  );
}
