'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Flame, Trophy, Gamepad2, UserCircle, LogOut } from 'lucide-react';
import { UIButton } from '@/components/UIButton';
import { useAuthStore, useAuthHydrated } from '@/lib/auth-store';
import { cn } from '@/lib/utils';

const routes = [
  { href: '/profile', label: 'Painel', icon: UserCircle },
  { href: '/ranking', label: 'Ranking', icon: Trophy },
  { href: '/minigame', label: 'Minigame', icon: Gamepad2 }
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  const currentUserId = useAuthStore((state) => state.currentUserId);
  const hydrated = useAuthHydrated();

  useEffect(() => {
    if (!hydrated) return;
    if (!currentUserId) {
      router.replace('/login');
    }
  }, [currentUserId, hydrated, router]);

  if (!hydrated) {
    return null;
  }
  if (!currentUserId) {
    return null;
  }

  return (
    <div className="min-h-screen bg-night/95">
      <header className="border-b border-slate-800/60 bg-slate-900/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <Link href="/profile" className="inline-flex items-center gap-2 text-primary">
            <Flame className="size-7" />
            <span className="text-lg font-semibold">Legends Arena</span>
          </Link>
          <nav className="flex items-center gap-2">
            {routes.map((route) => {
              const Icon = route.icon;
              const isActive = pathname === route.href;
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition',
                    isActive
                      ? 'bg-primary text-white shadow-lg shadow-primary/40'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  )}
                >
                  <Icon className="size-4" />
                  {route.label}
                </Link>
              );
            })}
          </nav>
          <UIButton
            variant="outline"
            onClick={() => {
              logout();
              router.replace('/');
            }}
            className="gap-2"
          >
            <LogOut className="size-4" />
            Sair
          </UIButton>
        </div>
      </header>
      <main className="mx-auto flex max-w-6xl flex-1 flex-col px-6 py-10">{children}</main>
    </div>
  );
}
