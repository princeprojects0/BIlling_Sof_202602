'use client';

import { ReactNode, useEffect, useState } from 'react';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const stored = (localStorage.getItem('theme') as 'light' | 'dark' | null) || 'light';
    setTheme(stored);
    document.documentElement.classList.toggle('dark', stored === 'dark');
  }, []);

  return (
    <div>
      <button
        type="button"
        className="fixed bottom-4 right-4 rounded-full bg-slate-800 text-white px-3 py-2 text-xs"
        onClick={() => {
          const next = theme === 'light' ? 'dark' : 'light';
          setTheme(next);
          localStorage.setItem('theme', next);
          document.documentElement.classList.toggle('dark', next === 'dark');
        }}
      >
        {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
      </button>
      {children}
    </div>
  );
}
