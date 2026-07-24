import { useEffect } from 'react';
import { RefreshCw, LogOut, Trophy, Timer } from 'lucide-react';

import type { Direction, GameState } from '../../types';
import { useCountdown } from '../../hooks/useCountdown';
import { soundEngine } from '../../lib/sound';
import { ScoreHeader } from './ScoreHeader';
import { GoalPitch } from './GoalPitch';
import { PenaltyScorecard } from './PenaltyScorecard';
import { DirectionPad } from './DirectionPad';
import { Button } from '../ui/button';

interface GameScreenProps {
  gameState: GameState;
  playerId: string;
  selectedDirection: Direction | null;
  onChooseDirection: (direction: Direction) => void;
  onRestartMatch?: () => void;
  onLeaveRoom?: () => void;
}

const shellClass = 'mx-auto flex min-h-screen w-full max-w-4xl flex-col items-center justify-start px-3 py-6 sm:px-6 sm:py-8 space-y-6';

export function GameScreen({
  gameState,
  playerId,
  selectedDirection,
  onChooseDirection,
  onRestartMatch,
  onLeaveRoom,
}: GameScreenProps) {
  const countdown = useCountdown(gameState.roundEndsAt);

  const isStriker = gameState.currentStrikerId === playerId;
  const isKeeper = gameState.currentKeeperId === playerId;
  const isRevealing = Boolean(gameState.isRevealing);

  const canChoose = gameState.phase !== 'finished' && !isRevealing && countdown > 0;
  const timerLabel = gameState.phase === 'finished' ? '00' : String(countdown).padStart(2, '0');

  // Trigger sound effect when match completes
  useEffect(() => {
    if (gameState.phase === 'finished') {
      soundEngine.playVictory();
    }
  }, [gameState.phase]);

  // Trigger tick sound when timer reaches low values (<= 5 seconds)
  useEffect(() => {
    if (countdown > 0 && countdown <= 5 && !isRevealing && gameState.phase !== 'finished') {
      soundEngine.playTick();
    }
  }, [countdown, isRevealing, gameState.phase]);

  return (
    <div className={shellClass}>
      {/* Scoreboard Header */}
      <ScoreHeader gameState={gameState} playerId={playerId} />

      {/* 5-Shot Penalty Scorecard */}
      <PenaltyScorecard players={gameState.players} shotsHistory={gameState.shotsHistory} />

      {/* Main Stadium Arena View */}
      <div className="w-full space-y-4">
        <GoalPitch
          isRevealing={isRevealing}
          lastResult={gameState.lastResult}
          selectedDirection={selectedDirection}
          isStriker={isStriker}
          isKeeper={isKeeper}
          message={gameState.message}
        />

        {/* Turn Status Banner & Countdown Timer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-900/80 p-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full font-bold text-lg ${
                isStriker
                  ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                  : isKeeper
                  ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-500/40'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {isStriker ? '⚽' : isKeeper ? '🧤' : '👀'}
            </div>
            <div>
              <p className="text-xs uppercase font-bold tracking-widest text-slate-400">Your Current Turn</p>
              <h3 className="text-base font-bold text-white">
                {isStriker
                  ? 'Strike! Aim your shot at goal'
                  : isKeeper
                  ? 'Defend! Pick a side to dive'
                  : 'Waiting for round turn...'}
              </h3>
            </div>
          </div>

          {/* Countdown Clock */}
          <div className="flex items-center gap-2 rounded-xl bg-slate-950/80 px-4 py-2 border border-white/10">
            <Timer className={`h-4 w-4 ${countdown <= 5 ? 'text-rose-400 animate-ping' : 'text-emerald-400'}`} />
            <span className="text-xs uppercase font-bold text-slate-400">Timer:</span>
            <span className="font-mono text-2xl font-extrabold text-white tracking-wider">{timerLabel}s</span>
          </div>
        </div>

        {/* Tactical Direction Pad */}
        <DirectionPad
          selectedDirection={selectedDirection}
          disabled={!canChoose}
          isStriker={isStriker}
          isKeeper={isKeeper}
          onChooseDirection={onChooseDirection}
        />
      </div>

      {/* Match Completed Banner & Rematch Controls */}
      {gameState.phase === 'finished' && (
        <div className="w-full rounded-3xl border border-emerald-400/30 bg-slate-900/90 p-6 text-center shadow-2xl backdrop-blur-xl animate-in zoom-in-95 duration-300">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40">
            <Trophy className="h-8 w-8 text-amber-300 animate-bounce" />
          </div>
          <h2 className="text-3xl font-extrabold text-white uppercase tracking-wide">Match Complete!</h2>
          <p className="mt-2 text-lg font-medium text-emerald-300">
            {gameState.isTie
              ? 'The match ended in a thrilling draw!'
              : `${gameState.winnerName} wins the penalty shootout! 🎉`}
          </p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            {onRestartMatch && (
              <Button
                onClick={onRestartMatch}
                className="h-12 w-full sm:w-auto px-8 bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 shadow-lg shadow-emerald-500/20"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Play Again (Rematch)
              </Button>
            )}
            {onLeaveRoom && (
              <Button
                variant="secondary"
                onClick={onLeaveRoom}
                className="h-12 w-full sm:w-auto px-6 border border-white/10 bg-white/5 text-white hover:bg-white/10"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Leave Room
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}