'use client';

import { ReactNode } from 'react';
import { Sidebar } from '@/components/sidebar';

export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
