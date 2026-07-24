import { useState } from 'react';
import { Copy, Check, Volume2, VolumeX, Shield, Trophy } from 'lucide-react';

import type { GameState } from '../../types';
import { soundEngine } from '../../lib/sound';

interface ScoreHeaderProps {
  gameState: GameState;
  playerId: string;
}

export function ScoreHeader({ gameState, playerId }: ScoreHeaderProps) {
  const [copied, setCopied] = useState(false);
  const [muted, setMuted] = useState(soundEngine.getMuted());

  const p1 = gameState.players[0];
  const p2 = gameState.players[1];

  const p1Score = p1?.score ?? 0;
  const p2Score = p2?.score ?? 0;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(gameState.roomCode);
    setCopied(true);
    soundEngine.playClick();
    setTimeout(() => setCopied(false), 2000);
  };

  const handleToggleMute = () => {
    const isNowMuted = soundEngine.toggleMute();
    setMuted(isNowMuted);
  };

  const getPhaseBadge = (phase: GameState['phase']) => {
    switch (phase) {
      case 'first_half':
        return '1st Half';
      case 'second_half':
        return '2nd Half';
      case 'sudden_death':
        return 'Sudden Death 🔥';
      case 'finished':
        return 'Final';
      default:
        return 'Live';
    }
  };

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-slate-900/80 p-4 shadow-xl backdrop-blur-xl">
      {/* Top Utility Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs">
        {/* Room Code Badge */}
        <button
          onClick={handleCopyCode}
          className="flex items-center gap-1.5 rounded-lg bg-white/5 px-2.5 py-1 text-slate-300 transition hover:bg-white/10 border border-white/10"
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase">Room:</span>
          <span className="font-mono font-bold text-emerald-300">{gameState.roomCode}</span>
          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3 text-slate-400" />}
        </button>

        {/* Phase Badge */}
        <div className="rounded-full bg-emerald-500/10 px-3 py-1 font-bold text-emerald-400 border border-emerald-500/20 text-[11px] uppercase tracking-wider">
          {getPhaseBadge(gameState.phase)}
        </div>

        {/* Sound Toggle */}
        <button
          onClick={handleToggleMute}
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10 transition"
          title={muted ? 'Unmute Audio' : 'Mute Audio'}
        >
          {muted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4 text-emerald-400" />}
        </button>
      </div>

      {/* Main Scoreboard Display */}
      <div className="mt-3 flex items-center justify-between">
        {/* Player 1 Details */}
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl font-bold shadow-md ${
              p1?.id === playerId
                ? 'bg-emerald-500 text-slate-950 ring-2 ring-emerald-400'
                : 'bg-slate-800 text-slate-200 border border-white/10'
            }`}
          >
            {gameState.currentStrikerId === p1?.id ? (
              <Trophy className="h-5 w-5" />
            ) : (
              <Shield className="h-5 w-5" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <p className="font-bold text-white truncate max-w-[110px] text-sm sm:text-base">
                {p1?.name || 'Player 1'}
              </p>
              {p1?.id === playerId && (
                <span className="rounded bg-emerald-400/20 px-1 py-0.5 text-[9px] font-bold text-emerald-300 uppercase">
                  YOU
                </span>
              )}
            </div>
            <p className="text-[11px] font-medium text-slate-400">
              {gameState.currentStrikerId === p1?.id ? '⚽ Striker' : '🧤 Keeper'}
            </p>
          </div>
        </div>

        {/* Live Score Display */}
        <div className="flex items-center gap-3 font-mono">
          <span className="text-4xl font-extrabold text-white sm:text-5xl drop-shadow-[0_0_12px_rgba(255,255,255,0.3)]">
            {p1Score}
          </span>
          <span className="text-xl font-bold text-slate-500 sm:text-2xl">-</span>
          <span className="text-4xl font-extrabold text-white sm:text-5xl drop-shadow-[0_0_12px_rgba(255,255,255,0.3)]">
            {p2Score}
          </span>
        </div>

        {/* Player 2 Details */}
        <div className="flex items-center gap-3 text-right flex-row-reverse">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl font-bold shadow-md ${
              p2?.id === playerId
                ? 'bg-emerald-500 text-slate-950 ring-2 ring-emerald-400'
                : 'bg-slate-800 text-slate-200 border border-white/10'
            }`}
          >
            {gameState.currentStrikerId === p2?.id ? (
              <Trophy className="h-5 w-5" />
            ) : (
              <Shield className="h-5 w-5" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5 flex-row-reverse">
              <p className="font-bold text-white truncate max-w-[110px] text-sm sm:text-base">
                {p2?.name || 'Player 2'}
              </p>
              {p2?.id === playerId && (
                <span className="rounded bg-emerald-400/20 px-1 py-0.5 text-[9px] font-bold text-emerald-300 uppercase">
                  YOU
                </span>
              )}
            </div>
            <p className="text-[11px] font-medium text-slate-400">
              {gameState.currentStrikerId === p2?.id ? '⚽ Striker' : '🧤 Keeper'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
