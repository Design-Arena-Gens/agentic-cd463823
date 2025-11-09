'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Flame, Sparkles, Trophy } from 'lucide-react';
import { useAuthStore } from '@/lib/auth-store';

const challenges = [
  {
    id: 'headshots',
    title: 'Headshots explosivos',
    description: 'Acerte 15 tiros críticos no minigame hoje para dobrar seus pontos finais.',
    progress: 9,
    goal: 15
  },
  {
    id: 'combo-master',
    title: 'Combo lendário',
    description: 'Mantenha um combo acima de 8 por 30 segundos para desbloquear bônus extra.',
    progress: 18,
    goal: 30
  }
];

export default function ProfilePage() {
  const currentUserId = useAuthStore((state) => state.currentUserId);
  const players = useAuthStore((state) => state.players);
  const user = players.find((player) => player.id === currentUserId);

  if (!user) {
    return (
      <div className="flex flex-1 items-center justify-center text-slate-300">
        <p>Nenhum usuário encontrado. Faça login novamente.</p>
      </div>
    );
  }

  const rankingPosition = players
    .slice()
    .sort((a, b) => b.dailyPoints - a.dailyPoints)
    .findIndex((player) => player.id === user.id);

  const topRivals = players
    .slice()
    .sort((a, b) => b.dailyPoints - a.dailyPoints)
    .slice(0, 5);

  return (
    <div className="space-y-10">
      <section className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <article className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/60 p-8 shadow-xl shadow-primary/20">
          <div className="absolute inset-0 bg-grid-glow opacity-30" aria-hidden="true" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start">
            <div className="relative size-32 overflow-hidden rounded-3xl border border-primary/50 bg-slate-950/90">
              <Image
                src={user.avatarUrl}
                alt={user.username}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-3xl font-bold text-white">{user.username}</h1>
                <p className="text-sm text-slate-300">Último login • {new Date(user.lastLogin).toLocaleString('pt-BR')}</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-3">
                <StatCard label="Posição atual" value={`#${rankingPosition + 1}`} icon={<Trophy className="size-5" />} />
                <StatCard label="Pontos de hoje" value={user.dailyPoints.toLocaleString('pt-BR')} icon={<Flame className="size-5" />} />
                <StatCard label="Melhor combo" value={`${user.bestCombo}x`} icon={<Sparkles className="size-5" />} />
              </div>
              <Link
                href="/minigame"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary-dark px-5 py-3 text-base font-semibold text-white shadow-lg shadow-primary/40 transition hover:-translate-y-1"
              >
                Continuar minigame
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </article>
        <article className="rounded-3xl border border-slate-800/80 bg-slate-900/60 p-6 shadow-lg shadow-primary/10">
          <h2 className="text-lg font-semibold text-white">Rivais diretos</h2>
          <ul className="mt-4 space-y-4">
            {topRivals.map((player, index) => (
              <li key={player.id} className="flex items-center justify-between text-sm text-slate-200">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-full bg-slate-800/70 text-xs font-semibold">
                    #{index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{player.username}</p>
                    <p className="text-xs text-slate-400">{player.dailyPoints.toLocaleString('pt-BR')} pts</p>
                  </div>
                </div>
                <Flame className={player.id === user.id ? 'size-4 text-accent' : 'size-4 text-primary/60'} />
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {challenges.map((challenge) => {
          const percentage = Math.min(100, Math.round((challenge.progress / challenge.goal) * 100));
          return (
            <article
              key={challenge.id}
              className="rounded-3xl border border-slate-800/70 bg-slate-900/60 p-6 shadow-lg shadow-primary/10"
            >
              <header className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white">{challenge.title}</h3>
                <span className="text-xs font-semibold uppercase tracking-wide text-primary">Bônus x2</span>
              </header>
              <p className="mt-2 text-sm text-slate-300">{challenge.description}</p>
              <div className="mt-6">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>{challenge.progress} / {challenge.goal}</span>
                  <span>{percentage}%</span>
                </div>
                <div className="mt-2 h-2 w-full rounded-full bg-slate-800/80">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}

function StatCard({ value, label, icon }: { value: string; label: string; icon: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-4 shadow-inner shadow-black/40">
      <div className="flex items-center justify-between text-slate-300">
        <span className="text-xs uppercase tracking-wide">{label}</span>
        <span className="text-primary/80">{icon}</span>
      </div>
      <p className="mt-3 text-2xl font-semibold text-white">{value}</p>
    </div>
  );
}
