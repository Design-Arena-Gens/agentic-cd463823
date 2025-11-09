'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Flame, Sparkles, Timer, Trophy } from 'lucide-react';
import { useAuthStore } from '@/lib/auth-store';
import { UIButton } from '@/components/UIButton';
import { cn } from '@/lib/utils';

const GRID_SIZE = 3;
const ROUND_TIME = 60;

export default function MinigamePage() {
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME);
  const [activeCell, setActiveCell] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const addPoints = useAuthStore((state) => state.addPoints);
  const currentUserId = useAuthStore((state) => state.currentUserId);

  const finishGame = useCallback(() => {
    setIsPlaying(false);
    setActiveCell(null);
    if (currentUserId) {
      addPoints(currentUserId, score, bestCombo);
    }
    if (score > 0) {
      setStatusMessage(`Rodada encerrada! Você garantiu ${score.toLocaleString('pt-BR')} pontos.`);
    }
  }, [addPoints, bestCombo, currentUserId, score]);

  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;
    if (isPlaying && timeLeft > 0) {
      intervalId = setInterval(() => {
        setTimeLeft((prev) => Math.max(0, prev - 1));
      }, 1000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isPlaying, timeLeft]);

  useEffect(() => {
    if (!isPlaying) return;
    if (timeLeft === 0) {
      finishGame();
      return;
    }

    const spawnInterval = setInterval(() => {
      const nextCell = Math.floor(Math.random() * GRID_SIZE * GRID_SIZE);
      setActiveCell(nextCell);
    }, Math.max(350, 1200 - combo * 60));

    return () => clearInterval(spawnInterval);
  }, [combo, finishGame, isPlaying, timeLeft]);

  const handleCellClick = (index: number) => {
    if (!isPlaying || timeLeft === 0) return;
    if (index === activeCell) {
      const nextCombo = combo + 1;
      const pointsAwarded = 100 + nextCombo * 15;
      setScore((prev) => prev + pointsAwarded);
      setCombo(nextCombo);
      setBestCombo((prev) => Math.max(prev, nextCombo));
      setStatusMessage(`+${pointsAwarded} pts • Combo x${nextCombo}`);
      setActiveCell(null);
    } else {
      setStatusMessage('Errou! Combo reiniciado.');
      setCombo(0);
    }
  };

  const startGame = useCallback(() => {
    setScore(0);
    setCombo(0);
    setBestCombo(0);
    setTimeLeft(ROUND_TIME);
    setStatusMessage('Use o mouse ou toque para acertar os inimigos!');
    setIsPlaying(true);
    setActiveCell(Math.floor(Math.random() * GRID_SIZE * GRID_SIZE));
  }, []);

  const cells = useMemo(() => Array.from({ length: GRID_SIZE * GRID_SIZE }), []);

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Minigame • Zona de Treino</h1>
          <p className="text-sm text-slate-300">
            Reaja rápido e mantenha o combo ativo para multiplicar seus pontos. Cada acerto aumenta a velocidade!
          </p>
        </div>
        <UIButton onClick={isPlaying ? finishGame : startGame} className="gap-2">
          {isPlaying ? 'Encerrar rodada' : 'Iniciar rodada'}
        </UIButton>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-800/80 bg-slate-900/50 p-6 shadow-lg">
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoBadge icon={<Flame className="size-5" />} label="Pontuação" value={`${score.toLocaleString('pt-BR')} pts`} />
            <InfoBadge icon={<Sparkles className="size-5" />} label="Combo atual" value={`x${combo}`} />
            <InfoBadge icon={<Trophy className="size-5" />} label="Combo máximo" value={`x${bestCombo}`} />
            <InfoBadge icon={<Timer className="size-5" />} label="Tempo" value={`${timeLeft}s`} />
          </div>
          {statusMessage ? (
            <div className="mt-6 rounded-xl border border-primary/20 bg-primary/10 px-4 py-3 text-sm text-primary">
              {statusMessage}
            </div>
          ) : null}
          <p className="mt-6 text-xs text-slate-400">
            Dica: acertar 5 inimigos seguidos garante multiplicador extra de +25 pontos por acerto. Não deixe o combo cair!
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-4">
          <div className="grid w-full max-w-sm grid-cols-3 gap-3">
            {cells.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleCellClick(index)}
                className={cn(
                  'aspect-square rounded-3xl border border-slate-800/60 bg-slate-950/70 transition-all duration-150',
                  activeCell === index && isPlaying
                    ? 'border-primary bg-gradient-to-br from-primary via-primary-dark to-slate-950 shadow-lg shadow-primary/50 scale-[1.05]'
                    : 'hover:border-primary/40'
                )}
              >
                {activeCell === index && isPlaying ? (
                  <span className="flex size-full items-center justify-center text-lg font-semibold text-white">
                    HIT!
                  </span>
                ) : null}
              </button>
            ))}
          </div>
          {!isPlaying ? (
            <UIButton onClick={startGame} className="w-full max-w-sm">Iniciar rodada de 60s</UIButton>
          ) : null}
        </div>
      </section>
    </div>
  );
}

function InfoBadge({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-4">
      <div className="text-xs uppercase tracking-wide text-slate-400">{label}</div>
      <div className="mt-2 flex items-center gap-2 text-lg font-semibold text-white">
        <span className="text-primary/80">{icon}</span>
        <span>{value}</span>
      </div>
    </div>
  );
}
