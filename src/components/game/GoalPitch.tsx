import { useEffect } from 'react';

import type { Direction, ShotResult } from '../../types';
import { soundEngine } from '../../lib/sound';

interface GoalPitchProps {
  isRevealing: boolean;
  lastResult: ShotResult | null;
  selectedDirection: Direction | null;
  isStriker: boolean;
  isKeeper: boolean;
  message: string;
}

export function GoalPitch({
  isRevealing,
  lastResult,
  selectedDirection,
  isStriker,
  isKeeper,
  message,
}: GoalPitchProps) {
  const animating = Boolean(isRevealing && lastResult);

  useEffect(() => {
    if (isRevealing && lastResult) {
      soundEngine.playKick();
      const timer = setTimeout(() => {
        if (lastResult.scored) {
          soundEngine.playCheer();
        } else {
          soundEngine.playSave();
        }
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isRevealing, lastResult]);

  // Determine positions during animation reveal vs active aiming
  const strikerChoice = lastResult?.strikerChoice || null;
  const keeperChoice = lastResult?.keeperChoice || null;

  // Keeper position class calculation
  let keeperPosClass = 'left-1/2 -translate-x-1/2 top-10'; // default center
  if (animating && keeperChoice === 'left') {
    keeperPosClass = 'left-12 top-12 -rotate-45 scale-110';
  } else if (animating && keeperChoice === 'right') {
    keeperPosClass = 'right-12 top-12 rotate-45 scale-110';
  } else if (animating && keeperChoice === 'center') {
    keeperPosClass = 'left-1/2 -translate-x-1/2 top-4 scale-125';
  }

  // Ball position class calculation
  let ballPosClass = 'left-1/2 -translate-x-1/2 bottom-8 scale-100'; // penalty spot
  if (animating && strikerChoice === 'left') {
    ballPosClass = 'left-16 top-10 scale-75 shadow-emerald-500/50';
  } else if (animating && strikerChoice === 'right') {
    ballPosClass = 'right-16 top-10 scale-75 shadow-emerald-500/50';
  } else if (animating && strikerChoice === 'center') {
    ballPosClass = 'left-1/2 -translate-x-1/2 top-8 scale-75 shadow-emerald-500/50';
  }

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-emerald-500/20 bg-slate-950 shadow-2xl">
      {/* Stadium Pitch Canvas / Net Background */}
      <div className="relative h-72 w-full sm:h-80 bg-gradient-to-b from-slate-900 via-emerald-950/60 to-emerald-900/80 p-4">
        {/* Pitch Lines */}
        <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-15" />
        
        {/* Goal Frame Structure */}
        <div className="relative mx-auto h-48 w-full max-w-lg rounded-t-xl border-t-8 border-x-8 border-slate-100/90 bg-slate-950/60 shadow-[0_0_30px_rgba(255,255,255,0.15)]">
          {/* Net Grid Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:16px_16px]" />

          {/* Goal 3 Direction Target Zones */}
          <div className="absolute inset-0 grid grid-cols-3 divide-x divide-white/10 text-center">
            {/* LEFT Target Zone */}
            <div
              className={`flex flex-col items-center justify-center transition-all duration-300 ${
                selectedDirection === 'left'
                  ? isStriker
                    ? 'bg-emerald-500/20 ring-2 ring-emerald-400'
                    : 'bg-amber-500/20 ring-2 ring-amber-400'
                  : ''
              }`}
            >
              <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Left</span>
              {selectedDirection === 'left' && (
                <span className="mt-1 text-xs font-semibold text-emerald-300">
                  {isStriker ? '🎯 Aimed' : '🛡️ Defending'}
                </span>
              )}
            </div>

            {/* CENTER Target Zone */}
            <div
              className={`flex flex-col items-center justify-center transition-all duration-300 ${
                selectedDirection === 'center'
                  ? isStriker
                    ? 'bg-emerald-500/20 ring-2 ring-emerald-400'
                    : 'bg-amber-500/20 ring-2 ring-amber-400'
                  : ''
              }`}
            >
              <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Center</span>
              {selectedDirection === 'center' && (
                <span className="mt-1 text-xs font-semibold text-emerald-300">
                  {isStriker ? '🎯 Aimed' : '🛡️ Defending'}
                </span>
              )}
            </div>

            {/* RIGHT Target Zone */}
            <div
              className={`flex flex-col items-center justify-center transition-all duration-300 ${
                selectedDirection === 'right'
                  ? isStriker
                    ? 'bg-emerald-500/20 ring-2 ring-emerald-400'
                    : 'bg-amber-500/20 ring-2 ring-amber-400'
                  : ''
              }`}
            >
              <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Right</span>
              {selectedDirection === 'right' && (
                <span className="mt-1 text-xs font-semibold text-emerald-300">
                  {isStriker ? '🎯 Aimed' : '🛡️ Defending'}
                </span>
              )}
            </div>
          </div>

          {/* Goalkeeper Character Sprite */}
          <div
            className={`absolute z-20 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-300 backdrop-blur-md transition-all duration-700 ease-out border border-amber-400/40 shadow-lg ${keeperPosClass}`}
          >
            <div className="flex flex-col items-center text-center">
              <span className="text-xl">🧤</span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-amber-200">Keeper</span>
            </div>
          </div>
        </div>

        {/* Grass Penalty Box Lines */}
        <div className="relative mx-auto mt-[-4px] h-28 w-full max-w-xl border-t-2 border-slate-100/40">
          {/* Penalty Spot Dot */}
          <div className="absolute left-1/2 bottom-8 h-4 w-4 -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_#fff]" />

          {/* Animated Football / Soccer Ball */}
          <div
            className={`absolute z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 font-bold shadow-xl transition-all duration-700 ease-out ${ballPosClass}`}
          >
            <span className="text-2xl leading-none">⚽</span>
          </div>
        </div>

        {/* Dynamic Goal / Save Result Banner Overlay */}
        {isRevealing && lastResult && (
          <div className="absolute inset-0 z-40 flex items-center justify-center bg-slate-950/75 backdrop-blur-md transition-all duration-300 animate-in fade-in zoom-in">
            <div className="text-center">
              {lastResult.scored ? (
                <div className="space-y-2">
                  <div className="inline-block rounded-full bg-emerald-500/20 px-6 py-2 border border-emerald-400/40 shadow-[0_0_30px_rgba(16,185,129,0.5)]">
                    <h1 className="text-4xl font-extrabold tracking-widest text-emerald-300 uppercase sm:text-5xl animate-bounce">
                      ⚽ GOAL!
                    </h1>
                  </div>
                  <p className="text-sm font-medium text-emerald-100/90">
                    {lastResult.strikerName} scored into the {lastResult.strikerChoice?.toUpperCase() || 'net'}!
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="inline-block rounded-full bg-rose-500/20 px-6 py-2 border border-rose-400/40 shadow-[0_0_30px_rgba(244,63,94,0.5)]">
                    <h1 className="text-4xl font-extrabold tracking-widest text-rose-400 uppercase sm:text-5xl animate-pulse">
                      🧤 SAVED!
                    </h1>
                  </div>
                  <p className="text-sm font-medium text-rose-100/90">
                    {lastResult.keeperName} stopped {lastResult.strikerName}'s shot!
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Arena Status Footer Bar */}
      <div className="flex items-center justify-between border-t border-emerald-500/10 bg-slate-900/90 px-4 py-2.5 text-xs text-slate-300">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="font-mono text-slate-300">{message}</span>
        </div>
        <div className="text-right text-[11px] font-medium text-slate-400">
          {isStriker ? '🎯 You are Striker' : isKeeper ? '🧤 You are Goalkeeper' : '👀 Spectating'}
        </div>
      </div>
    </div>
  );
}
