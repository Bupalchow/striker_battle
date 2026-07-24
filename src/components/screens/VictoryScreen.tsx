import { Trophy, RefreshCw, Home } from 'lucide-react';

import type { GameState } from '../../types';
import { Button } from '../ui/button';
import { soundEngine } from '../../lib/sound';

interface VictoryScreenProps {
  gameState: GameState;
  playerId: string;
  onRestartMatch?: () => void;
  onLeaveRoom?: () => void;
}

export function VictoryScreen({ gameState, playerId, onRestartMatch, onLeaveRoom }: VictoryScreenProps) {
  const p1 = gameState.players[0];
  const p2 = gameState.players[1];

  const p1Score = p1?.score ?? 0;
  const p2Score = p2?.score ?? 0;

  const isWinner = gameState.winnerId === playerId;

  const handleRestart = () => {
    soundEngine.playClick();
    if (onRestartMatch) onRestartMatch();
  };

  const handleLeave = () => {
    soundEngine.playClick();
    if (onLeaveRoom) onLeaveRoom();
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-between bg-slate-950 p-4 sm:p-6 overflow-hidden">
      {/* Stadium Light FX Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/20 via-emerald-950/40 to-slate-950 pointer-events-none" />

      {/* Top Header */}
      <div className="relative z-10 w-full flex items-center justify-between pt-2">
        <div className="flex items-center gap-2 text-amber-400">
          <Trophy className="h-5 w-5" />
          <span className="text-xs font-extrabold uppercase tracking-[0.3em]">Match Results</span>
        </div>
        <div className="rounded-full bg-white/10 px-3 py-1 text-xs font-mono text-slate-300 border border-white/10">
          Room: {gameState.roomCode}
        </div>
      </div>

      {/* Main Center Trophy & Celebration */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-4 my-auto py-6">
        {/* Trophy Graphic */}
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-amber-400/30 blur-2xl animate-pulse" />
          <img
            src="/assets/victory_trophy.png"
            alt="Victory Trophy"
            className="relative h-44 w-44 object-contain drop-shadow-[0_0_25px_rgba(245,158,11,0.6)] animate-bounce-gentle"
            onError={(e) => {
              // Fallback icon if image path fails
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>

        {/* Winner Title Banner */}
        <div>
          {gameState.isTie ? (
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-amber-300 uppercase">
              DRAW GAME!
            </h1>
          ) : isWinner ? (
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-emerald-400 uppercase drop-shadow-[0_0_20px_rgba(16,185,129,0.5)]">
              VICTORY IS YOURS! 🎉
            </h1>
          ) : (
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-200 uppercase">
              {gameState.winnerName} WINS!
            </h1>
          )}
          <p className="mt-1 text-sm font-medium text-slate-400">
            {gameState.message}
          </p>
        </div>

        {/* Final Scoreboard Breakdown */}
        <div className="w-full max-w-sm rounded-3xl border border-amber-500/30 bg-slate-900/90 p-5 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-around font-mono">
            {/* Player 1 */}
            <div className="text-center space-y-1">
              <p className="text-xs font-bold text-slate-400 uppercase truncate max-w-[100px]">{p1?.name}</p>
              <p className="text-5xl font-extrabold text-white">{p1Score}</p>
            </div>

            <span className="text-2xl font-bold text-slate-600">-</span>

            {/* Player 2 */}
            <div className="text-center space-y-1">
              <p className="text-xs font-bold text-slate-400 uppercase truncate max-w-[100px]">{p2?.name}</p>
              <p className="text-5xl font-extrabold text-white">{p2Score}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Controls */}
      <div className="relative z-10 w-full max-w-md space-y-3 pb-4">
        <Button
          onClick={handleRestart}
          className="h-14 w-full bg-emerald-500 text-slate-950 font-extrabold text-base hover:bg-emerald-400 shadow-xl shadow-emerald-500/20 active:scale-95"
        >
          <RefreshCw className="mr-2 h-5 w-5" />
          PLAY AGAIN (REMATCH)
        </Button>

        <Button
          variant="secondary"
          onClick={handleLeave}
          className="h-12 w-full border border-white/15 bg-white/10 text-white font-bold hover:bg-white/15 active:scale-95"
        >
          <Home className="mr-2 h-4 w-4" />
          MAIN MENU
        </Button>
      </div>
    </div>
  );
}
