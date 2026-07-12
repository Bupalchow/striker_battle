import { ChevronLeft, ChevronRight } from 'lucide-react';

import type { Direction } from '../../types';
import { Button } from '../ui/button';

interface DirectionPadProps {
  selectedDirection: Direction | null;
  disabled: boolean;
  onChooseDirection: (direction: Direction) => void;
}

export function DirectionPad({ selectedDirection, disabled, onChooseDirection }: DirectionPadProps) {
  return (
    <div className="mt-8 grid grid-cols-3 gap-3">
      <Button
        variant="secondary"
        onClick={() => onChooseDirection('left')}
        disabled={disabled}
        className={selectedDirection === 'left' ? 'h-14 border border-emerald-400/40 bg-emerald-400/15 text-white hover:bg-emerald-400/20' : 'h-14 border border-white/10 bg-white/10 text-white hover:bg-white/15'}
      >
        <ChevronLeft className="mr-2 h-4 w-4" />
        LEFT
      </Button>
      <Button
        variant="secondary"
        onClick={() => onChooseDirection('center')}
        disabled={disabled}
        className={selectedDirection === 'center' ? 'h-14 border border-emerald-400/40 bg-emerald-400/15 text-white hover:bg-emerald-400/20' : 'h-14 border border-white/10 bg-white/10 text-white hover:bg-white/15'}
      >
        CENTER
      </Button>
      <Button
        variant="secondary"
        onClick={() => onChooseDirection('right')}
        disabled={disabled}
        className={selectedDirection === 'right' ? 'h-14 border border-emerald-400/40 bg-emerald-400/15 text-white hover:bg-emerald-400/20' : 'h-14 border border-white/10 bg-white/10 text-white hover:bg-white/15'}
      >
        RIGHT
        <ChevronRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );
}