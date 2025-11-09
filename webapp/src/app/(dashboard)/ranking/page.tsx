'use client';

import Image from 'next/image';
import { Flame, Medal, RefreshCw } from 'lucide-react';
import { UIButton } from '@/components/UIButton';
import { useAuthStore } from '@/lib/auth-store';
import { cn } from '@/lib/utils';

export default function RankingPage() {
  const players = useAuthStore((state) => state.players);
  const resetDailyRanking = useAuthStore((state) => state.resetDailyRanking);

  const ranking = players.slice().sort((a, b) => b.dailyPoints - a.dailyPoints);

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Ranking Diário</h1>
          <p className="text-sm text-slate-300">
            Os 10 primeiros jogadores às 23h59 conquistam uma conta premium de Free Fire. Continue acumulando pontos!
          </p>
        </div>
        <UIButton variant="outline" onClick={() => resetDailyRanking()} className="gap-2">
          <RefreshCw className="size-4" />
          Reiniciar ranking local
        </UIButton>
      </header>
      <div className="overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/60 shadow-2xl shadow-primary/10">
        <table className="min-w-full divide-y divide-slate-800/80 text-left text-sm">
          <thead className="bg-slate-950/50 text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-6 py-4">Posição</th>
              <th className="px-6 py-4">Jogador</th>
              <th className="px-6 py-4">Pontos hoje</th>
              <th className="px-6 py-4">Pontos totais</th>
              <th className="px-6 py-4">Melhor combo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {ranking.map((player, index) => {
              const position = index + 1;
              const isTop3 = position <= 3;
              const isWinnerZone = position <= 10;
              return (
                <tr
                  key={player.id}
                  className={cn(
                    'transition hover:bg-slate-800/40',
                    isWinnerZone && 'bg-primary/5'
                  )}
                >
                  <td className="px-6 py-4 font-semibold text-slate-200">
                    <span className={cn('inline-flex items-center gap-2', isTop3 && 'text-accent')}>
                      {isTop3 ? <Medal className="size-4" /> : null}
                      #{position}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative size-10 overflow-hidden rounded-full border border-slate-700/70">
                        <Image
                          src={player.avatarUrl}
                          alt={player.username}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-white">{player.username}</p>
                        <p className="text-xs text-slate-400">{player.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-primary">
                    {player.dailyPoints.toLocaleString('pt-BR')} pts
                  </td>
                  <td className="px-6 py-4 text-slate-300">
                    {player.totalPoints.toLocaleString('pt-BR')} pts
                  </td>
                  <td className="px-6 py-4 text-slate-300">{player.bestCombo}x</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="rounded-3xl border border-primary/30 bg-primary/10 px-6 py-5 text-sm text-primary">
        <div className="flex items-center gap-3">
                <Flame className="size-5" />
          <p>
            Dica: jogar entre 20h e 22h garante eventos de bônus com multiplicadores de pontos de até 3x. Fique atento aos alertas!
          </p>
        </div>
      </div>
    </div>
  );
}
