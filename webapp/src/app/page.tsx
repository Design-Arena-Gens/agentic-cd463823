import Link from 'next/link';
import { Flame, Trophy, Gamepad2 } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between bg-night px-6 py-16">
      <div className="mx-auto max-w-5xl space-y-10 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-primary">
          <Flame className="size-4" /> FreeFire Legends Arena
        </span>
        <h1 className="text-4xl font-black leading-tight text-white md:text-6xl">
          Suba no ranking, vença o minigame diário e <span className="text-accent">ganhe contas premiadas de Free Fire</span>.
        </h1>
        <p className="text-lg text-slate-300 md:text-xl">
          Entre em partidas rápidas, conquiste pontos e fique entre os 10 primeiros do dia para desbloquear uma conta gratuita. Tudo direto do seu navegador.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/login"
            className="rounded-xl bg-primary px-6 py-3 text-lg font-semibold shadow-lg shadow-primary/40 transition hover:-translate-y-1 hover:bg-primary-dark"
          >
            Entrar agora
          </Link>
          <Link
            href="/register"
            className="rounded-xl border border-slate-700 px-6 py-3 text-lg font-semibold text-slate-200 transition hover:border-primary hover:text-primary"
          >
            Criar conta gratuita
          </Link>
        </div>
      </div>
      <div className="mt-16 grid w-full max-w-5xl gap-6 sm:grid-cols-3">
        {cardHighlights.map((card) => (
          <div key={card.title} className="rounded-2xl border border-slate-800/60 bg-slate-900/60 p-6 text-left shadow-lg backdrop-blur">
            <card.icon className="mb-4 size-10 text-primary" />
            <h3 className="text-xl font-semibold text-white">{card.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{card.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

const cardHighlights = [
  {
    title: 'Ranking Diário Dinâmico',
    description: 'Pontue a cada partida e acompanhe a tabela em tempo real com sua posição e diferença para o topo.',
    icon: Trophy
  },
  {
    title: 'Minigame Adrenalina',
    description: 'Domine um shooter arcade inspirado no Free Fire e desbloqueie combos de pontuação explosivos.',
    icon: Gamepad2
  },
  {
    title: 'Prêmios Reais',
    description: 'Os 10 melhores jogadores do dia recebem contas exclusivas prontas para jogar e competir.',
    icon: Flame
  }
];
