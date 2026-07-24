import { ArrowLeft, ArrowUp, ArrowRight, Lock } from 'lucide-react';

import type { Direction } from '../../types';
import { Button } from '../ui/button';
import { soundEngine } from '../../lib/sound';

interface DirectionPadProps {
  selectedDirection: Direction | null;
  disabled: boolean;
  isStriker: boolean;
  isKeeper: boolean;
  onChooseDirection: (direction: Direction) => void;
}

export function DirectionPad({
  selectedDirection,
  disabled,
  isStriker,
  isKeeper,
  onChooseDirection,
}: DirectionPadProps) {
  const handleClick = (direction: Direction) => {
    soundEngine.playClick();
    onChooseDirection(direction);
  };

  const actionVerb = isStriker ? 'STRIKE' : isKeeper ? 'DEFEND' : 'CHOOSE';

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          {selectedDirection ? 'Choice Locked' : `Select Direction to ${actionVerb}`}
        </span>
        {selectedDirection && (
          <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400">
            <Lock className="h-3 w-3" /> Ready
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3">
        {/* LEFT BUTTON */}
        <Button
          variant="secondary"
          onClick={() => handleClick('left')}
          disabled={disabled || Boolean(selectedDirection)}
          className={`h-16 flex-col gap-1 border transition-all duration-200 active:scale-95 ${
            selectedDirection === 'left'
              ? 'border-emerald-400 bg-emerald-500/25 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] ring-2 ring-emerald-400'
              : 'border-white/10 bg-slate-900/80 text-slate-200 hover:border-emerald-400/40 hover:bg-slate-800'
          }`}
        >
          <ArrowLeft className="h-5 w-5 text-emerald-400" />
          <span className="text-xs font-extrabold tracking-wider">{actionVerb} LEFT</span>
        </Button>

        {/* CENTER BUTTON */}
        <Button
          variant="secondary"
          onClick={() => handleClick('center')}
          disabled={disabled || Boolean(selectedDirection)}
          className={`h-16 flex-col gap-1 border transition-all duration-200 active:scale-95 ${
            selectedDirection === 'center'
              ? 'border-emerald-400 bg-emerald-500/25 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] ring-2 ring-emerald-400'
              : 'border-white/10 bg-slate-900/80 text-slate-200 hover:border-emerald-400/40 hover:bg-slate-800'
          }`}
        >
          <ArrowUp className="h-5 w-5 text-emerald-400" />
          <span className="text-xs font-extrabold tracking-wider">{actionVerb} CENTER</span>
        </Button>

        {/* RIGHT BUTTON */}
        <Button
          variant="secondary"
          onClick={() => handleClick('right')}
          disabled={disabled || Boolean(selectedDirection)}
          className={`h-16 flex-col gap-1 border transition-all duration-200 active:scale-95 ${
            selectedDirection === 'right'
              ? 'border-emerald-400 bg-emerald-500/25 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] ring-2 ring-emerald-400'
              : 'border-white/10 bg-slate-900/80 text-slate-200 hover:border-emerald-400/40 hover:bg-slate-800'
          }`}
        >
          <ArrowRight className="h-5 w-5 text-emerald-400" />
          <span className="text-xs font-extrabold tracking-wider">{actionVerb} RIGHT</span>
        </Button>
      </div>
    </div>
  );
}