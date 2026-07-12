import { Trophy } from 'lucide-react';

import type { Direction, GameState } from '../../types';
import { useCountdown } from '../../hooks/useCountdown';
import { DirectionPad } from './DirectionPad';

interface GameScreenProps {
  gameState: GameState;
  playerId: string;
  selectedDirection: Direction | null;
  onChooseDirection: (direction: Direction) => void;
}

const shellClass = 'mx-auto flex min-h-screen w-full max-w-4xl items-center justify-center px-4 py-10';
const panelClass = 'w-full max-w-xl rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8';

function getRoleLabel(gameState: GameState, playerId: string) {
  if (gameState.currentStrikerId === playerId) {
    return 'Striker';
  }

  if (gameState.currentKeeperId === playerId) {
    return 'Keeper';
  }

  return 'Waiting';
}

function getPhaseLabel(phase: GameState['phase']) {
  if (phase === 'sudden_death') {
    return 'Sudden Death';
  }

  if (phase === 'second_half') {
    return 'Second Half';
  }

  if (phase === 'finished') {
    return 'Match Complete';
  }

  return 'First Half';
}

export function GameScreen({ gameState, playerId, selectedDirection, onChooseDirection }: GameScreenProps) {
  const countdown = useCountdown(gameState.roundEndsAt);
  const roleLabel = getRoleLabel(gameState, playerId);
  const phaseLabel = getPhaseLabel(gameState.phase);
  const canChoose = gameState.phase !== 'finished' && countdown > 0;
  const timerLabel = gameState.phase === 'finished' ? '00' : String(countdown).padStart(2, '0');
  const resultLabel = gameState.lastResult
    ? `${gameState.lastResult.strikerName} ${gameState.lastResult.scored ? 'scored' : 'was saved'} against ${gameState.lastResult.keeperName}`
    : 'No shot resolved yet.';

  return (
    <div className={shellClass}>
      <div className={panelClass}>
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-slate-200">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-emerald-300">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Player 1</p>
              <p className="font-medium text-white">{gameState.players[0]?.name}</p>
            </div>
          </div>

          <div className="text-center text-xs uppercase tracking-[0.4em] text-slate-500">VS</div>

          <div className="flex items-center gap-3 text-right">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Player 2</p>
              <p className="font-medium text-white">{gameState.players[1]?.name}</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-emerald-300">
              <Trophy className="h-5 w-5" />
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-slate-400">{phaseLabel}</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-white">You are the {roleLabel}</h2>
          <p className="mt-2 text-sm text-slate-300">{countdown} seconds left to choose</p>
        </div>

        <div className="mt-6 grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Match status</p>
            <p className="mt-1 font-medium text-white">{gameState.message}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Last result</p>
            <p className="mt-1 font-medium text-white">{resultLabel}</p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-4 text-center">
          <p className="text-xs uppercase tracking-[0.45em] text-slate-400">Timer</p>
          <p className="mt-2 text-5xl font-semibold tracking-[0.25em] text-white">{timerLabel}</p>
        </div>

        <div className="mt-4 grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Your selection</p>
            <p className="mt-1 font-medium text-white">{selectedDirection ? selectedDirection.toUpperCase() : 'None yet'}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Shots in this half</p>
            <p className="mt-1 font-medium text-white">{gameState.shotsTakenInHalf} / {gameState.maxShotsPerHalf}</p>
          </div>
        </div>

        <DirectionPad selectedDirection={selectedDirection} disabled={!canChoose} onChooseDirection={onChooseDirection} />

        {gameState.phase === 'finished' && (
          <div className="mt-6 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-4 text-center text-white">
            <p className="text-xs uppercase tracking-[0.4em] text-emerald-200/80">Match Over</p>
            <p className="mt-2 text-lg font-semibold">
              {gameState.isTie ? 'The game ended in a tie.' : `${gameState.winnerName} wins the shootout.`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}