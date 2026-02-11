import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-xl w-full space-y-4 rounded-xl bg-white dark:bg-slate-900 shadow p-8">
        <h1 className="text-3xl font-bold">Inventory & Billing Suite</h1>
        <p className="text-slate-600 dark:text-slate-300">
          Production-ready starter with authentication, dashboard analytics, inventory, customers, sales, purchases, expenses, and reports.
        </p>
        <div className="flex gap-3">
          <Link className="px-4 py-2 rounded bg-blue-600 text-white" href="/login">Login</Link>
          <Link className="px-4 py-2 rounded border" href="/register">Register</Link>
        </div>
      </div>
    </main>
  );
}
