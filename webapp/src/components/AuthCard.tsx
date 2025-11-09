'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { Flame } from 'lucide-react';

interface AuthCardProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

export function AuthCard({ title, subtitle, children, footer }: AuthCardProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-night px-6 py-12">
      <Link href="/" className="mb-10 inline-flex items-center gap-2 text-primary">
        <Flame className="size-6" />
        <span className="text-lg font-semibold">Legends Arena</span>
      </Link>
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl shadow-primary/20 backdrop-blur">
        <header className="space-y-1 text-center">
          <h1 className="text-2xl font-bold text-white">{title}</h1>
          <p className="text-sm text-slate-300">{subtitle}</p>
        </header>
        <div className="mt-8 flex flex-col gap-6">{children}</div>
        <p className="mt-8 text-center text-sm text-slate-400">{footer}</p>
      </div>
    </div>
  );
}
