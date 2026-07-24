import { useEffect } from 'react';

import type { Direction, ShotResult } from '../../types';
import { soundEngine } from '../../lib/sound';
import { HitwicketKeeper } from './HitwicketKeeper';

interface GoalPitchProps {
  isRevealing: boolean;
  lastResult: ShotResult | null;
  selectedDirection: Direction | null;
  isStriker: boolean;
  isKeeper: boolean;
  keeperGender?: 'male' | 'female';
  message: string;
}

export function GoalPitch({
  isRevealing,
  lastResult,
  selectedDirection,
  isStriker,
  isKeeper,
  keeperGender = 'male',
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

  // Determine shot directions
  const strikerChoice = lastResult?.strikerChoice || null;
  const keeperChoice = lastResult?.keeperChoice || null;

  // Ball position calculation
  let ballPosClass = 'left-1/2 -translate-x-1/2 bottom-6 scale-100'; // penalty spot
  if (animating && strikerChoice === 'left') {
    ballPosClass = 'left-12 top-10 scale-75 shadow-emerald-500/50';
  } else if (animating && strikerChoice === 'right') {
    ballPosClass = 'right-12 top-10 scale-75 shadow-emerald-500/50';
  } else if (animating && strikerChoice === 'center') {
    ballPosClass = 'left-1/2 -translate-x-1/2 top-8 scale-75 shadow-emerald-500/50';
  }

  return (
    <div className="relative w-full h-[52vh] min-h-[300px] max-h-[440px] overflow-hidden rounded-3xl border border-emerald-500/30 bg-slate-950 shadow-2xl">
      {/* Stadium Environment Background */}
      <div className="relative h-full w-full bg-gradient-to-b from-slate-900 via-emerald-950/70 to-emerald-900/90 p-4">
        {/* Pitch Stadium Grid Texture */}
        <div className="absolute inset-0 bg-[radial-gradient(#10b981_1.5px,transparent_1.5px)] [background-size:20px_20px] opacity-20" />

        {/* Stadium Goal Posts Frame */}
        <div className="relative mx-auto h-52 sm:h-64 w-full max-w-md rounded-t-2xl border-t-[10px] border-x-[10px] border-white shadow-[0_0_40px_rgba(255,255,255,0.2)] bg-slate-950/60">
          {/* Goal Net Mesh Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff20_1px,transparent_1px),linear-gradient(to_bottom,#ffffff20_1px,transparent_1px)] bg-[size:14px_14px]" />

          {/* 3 Aiming Target Zones */}
          <div className="absolute inset-0 grid grid-cols-3 divide-x divide-white/10 text-center">
            {/* LEFT Target Zone */}
            <div
              className={`flex flex-col items-center justify-center transition-all duration-300 ${
                selectedDirection === 'left'
                  ? isStriker
                    ? 'bg-emerald-500/30 ring-2 ring-emerald-400'
                    : 'bg-amber-500/30 ring-2 ring-amber-400'
                  : ''
              }`}
            >
              <span className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase">Left</span>
              {selectedDirection === 'left' && (
                <span className="mt-1 text-[11px] font-bold text-emerald-300">
                  {isStriker ? '🎯 Aimed' : '🛡️ Defending'}
                </span>
              )}
            </div>

            {/* CENTER Target Zone */}
            <div
              className={`flex flex-col items-center justify-center transition-all duration-300 ${
                selectedDirection === 'center'
                  ? isStriker
                    ? 'bg-emerald-500/30 ring-2 ring-emerald-400'
                    : 'bg-amber-500/30 ring-2 ring-amber-400'
                  : ''
              }`}
            >
              <span className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase">Center</span>
              {selectedDirection === 'center' && (
                <span className="mt-1 text-[11px] font-bold text-emerald-300">
                  {isStriker ? '🎯 Aimed' : '🛡️ Defending'}
                </span>
              )}
            </div>

            {/* RIGHT Target Zone */}
            <div
              className={`flex flex-col items-center justify-center transition-all duration-300 ${
                selectedDirection === 'right'
                  ? isStriker
                    ? 'bg-emerald-500/30 ring-2 ring-emerald-400'
                    : 'bg-amber-500/30 ring-2 ring-amber-400'
                  : ''
              }`}
            >
              <span className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase">Right</span>
              {selectedDirection === 'right' && (
                <span className="mt-1 text-[11px] font-bold text-emerald-300">
                  {isStriker ? '🎯 Aimed' : '🛡️ Defending'}
                </span>
              )}
            </div>
          </div>

          {/* Hitwicket Animated Goalkeeper Sprite */}
          <div className="absolute inset-x-0 bottom-2 z-20 flex justify-center">
            <HitwicketKeeper
              gender={keeperGender}
              direction={keeperChoice}
              isRevealing={isRevealing}
              scored={lastResult?.scored}
            />
          </div>
        </div>

        {/* Penalty Spot & Soccer Ball */}
        <div className="relative mx-auto mt-[-4px] h-20 w-full max-w-md border-t-2 border-slate-100/50">
          <div className="absolute left-1/2 bottom-5 h-4 w-4 -translate-x-1/2 rounded-full bg-white shadow-[0_0_15px_#fff]" />

          {/* Football Ball */}
          <div
            className={`absolute z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 font-bold shadow-2xl transition-all duration-700 ease-out ${ballPosClass}`}
          >
            <span className="text-2xl leading-none">⚽</span>
          </div>
        </div>

        {/* Dynamic Goal / Save Celebration Overlay */}
        {isRevealing && lastResult && (
          <div className="absolute inset-0 z-40 flex items-center justify-center bg-slate-950/80 backdrop-blur-md transition-all duration-300 animate-in fade-in zoom-in">
            <div className="text-center">
              {lastResult.scored ? (
                <div className="space-y-2">
                  <div className="inline-block rounded-full bg-emerald-500/20 px-8 py-3 border border-emerald-400/40 shadow-[0_0_40px_rgba(16,185,129,0.6)]">
                    <h1 className="text-4xl font-extrabold tracking-widest text-emerald-300 uppercase sm:text-6xl animate-bounce">
                      ⚽ GOAL!
                    </h1>
                  </div>
                  <p className="text-sm font-bold text-emerald-100">
                    {lastResult.strikerName} scored into the {lastResult.strikerChoice?.toUpperCase()}!
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="inline-block rounded-full bg-rose-500/20 px-8 py-3 border border-rose-400/40 shadow-[0_0_40px_rgba(244,63,94,0.6)]">
                    <h1 className="text-4xl font-extrabold tracking-widest text-rose-400 uppercase sm:text-6xl animate-pulse">
                      🧤 SAVED!
                    </h1>
                  </div>
                  <p className="text-sm font-bold text-rose-100">
                    {lastResult.keeperName} stopped {lastResult.strikerName}'s shot!
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Arena Status Footer Bar */}
      <div className="flex items-center justify-between border-t border-emerald-500/20 bg-slate-900/90 px-4 py-2 text-xs text-slate-300">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <span className="font-mono text-xs text-slate-200">{message}</span>
        </div>
        <div className="text-right text-[11px] font-extrabold text-slate-400 uppercase">
          {isStriker ? '🎯 STRIKER' : isKeeper ? '🧤 KEEPER' : '👀 SPECTATING'}
        </div>
      </div>
    </div>
  );
}
