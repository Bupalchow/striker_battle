import { useEffect } from 'react';
import { Timer } from 'lucide-react';

import type { Direction, GameState } from '../../types';
import { useCountdown } from '../../hooks/useCountdown';
import { soundEngine } from '../../lib/sound';
import { ScoreHeader } from './ScoreHeader';
import { GoalPitch } from './GoalPitch';
import { PenaltyScorecard } from './PenaltyScorecard';
import { DirectionPad } from './DirectionPad';
import { VictoryScreen } from '../screens/VictoryScreen';

interface GameScreenProps {
  gameState: GameState;
  playerId: string;
  selectedDirection: Direction | null;
  onChooseDirection: (direction: Direction) => void;
  onRestartMatch?: () => void;
  onLeaveRoom?: () => void;
}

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

  // Trigger tick sound when timer is low (<= 5 seconds)
  useEffect(() => {
    if (countdown > 0 && countdown <= 5 && !isRevealing && gameState.phase !== 'finished') {
      soundEngine.playTick();
    }
  }, [countdown, isRevealing, gameState.phase]);

  // If match is complete, render dedicated uncluttered Victory Screen!
  if (gameState.phase === 'finished') {
    return (
      <VictoryScreen
        gameState={gameState}
        playerId={playerId}
        onRestartMatch={onRestartMatch}
        onLeaveRoom={onLeaveRoom}
      />
    );
  }

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between bg-slate-950 p-3 sm:p-5 overflow-x-hidden">
      {/* Stadium Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-emerald-600/20 via-slate-950 to-slate-950 pointer-events-none" />

      {/* Top HUD: Score & Penalty Scorecard */}
      <div className="relative z-10 w-full space-y-2 max-w-lg mx-auto">
        <ScoreHeader gameState={gameState} playerId={playerId} />
        <PenaltyScorecard players={gameState.players} shotsHistory={gameState.shotsHistory} />
      </div>

      {/* Center Stadium Arena Pitch */}
      <div className="relative z-10 w-full max-w-lg mx-auto my-auto py-2">
        <GoalPitch
          isRevealing={isRevealing}
          lastResult={gameState.lastResult}
          selectedDirection={selectedDirection}
          isStriker={isStriker}
          isKeeper={isKeeper}
          message={gameState.message}
        />
      </div>

      {/* Bottom Controls: Turn Status & Touch Direction Pad */}
      <div className="relative z-10 w-full max-w-lg mx-auto space-y-3 pb-2">
        {/* Turn Status & Countdown Clock */}
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/90 px-4 py-2.5 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="text-xl">{isStriker ? '⚽' : isKeeper ? '🧤' : '👀'}</span>
            <span className="text-xs font-extrabold uppercase tracking-wider text-white">
              {isStriker
                ? 'Strike Goal!'
                : isKeeper
                ? 'Defend Goal!'
                : 'Waiting for Turn...'}
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-xl bg-slate-950 px-3 py-1 border border-white/10">
            <Timer className={`h-3.5 w-3.5 ${countdown <= 5 ? 'text-rose-400 animate-ping' : 'text-emerald-400'}`} />
            <span className="font-mono text-lg font-extrabold text-white">{timerLabel}s</span>
          </div>
        </div>

        {/* Tactical Touch Controls */}
        <DirectionPad
          selectedDirection={selectedDirection}
          disabled={!canChoose}
          isStriker={isStriker}
          isKeeper={isKeeper}
          onChooseDirection={onChooseDirection}
        />
      </div>
    </div>
  );
}