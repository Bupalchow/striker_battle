import type { Player } from '../../types';

interface PenaltyScorecardProps {
  players: Player[];
  shotsHistory?: Record<string, ('scored' | 'saved')[]>;
  maxShots?: number;
}

export function PenaltyScorecard({ players, shotsHistory = {}, maxShots = 5 }: PenaltyScorecardProps) {
  const p1 = players[0];
  const p2 = players[1];

  const p1Shots = p1 ? shotsHistory[p1.id] || [] : [];
  const p2Shots = p2 ? shotsHistory[p2.id] || [] : [];

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-slate-900/60 p-3.5 backdrop-blur-md">
      <div className="text-center text-[10px] font-bold uppercase tracking-[0.35em] text-slate-400 mb-3">
        Penalty Shootout Scorecard
      </div>
      <div className="grid grid-cols-2 gap-4">
        {/* Player 1 Shots */}
        <div className="flex flex-col items-center rounded-xl bg-slate-950/50 p-2.5 border border-white/5">
          <div className="flex items-center justify-between w-full mb-2 px-1">
            <span className="text-xs font-semibold text-slate-200 truncate max-w-[100px]">{p1?.name || 'Player 1'}</span>
            <span className="text-xs font-bold text-emerald-400 font-mono">{p1?.score ?? 0} Goals</span>
          </div>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: maxShots }).map((_, idx) => {
              const result = p1Shots[idx];
              return (
                <div
                  key={idx}
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all duration-300 ${
                    result === 'scored'
                      ? 'bg-emerald-500 text-slate-950 shadow-[0_0_10px_rgba(16,185,129,0.4)] scale-105'
                      : result === 'saved'
                      ? 'bg-rose-500/80 text-white shadow-[0_0_10px_rgba(244,63,94,0.3)]'
                      : 'border border-slate-700 bg-slate-800/40 text-slate-600'
                  }`}
                >
                  {result === 'scored' ? '⚽' : result === 'saved' ? '✕' : idx + 1}
                </div>
              );
            })}
          </div>
        </div>

        {/* Player 2 Shots */}
        <div className="flex flex-col items-center rounded-xl bg-slate-950/50 p-2.5 border border-white/5">
          <div className="flex items-center justify-between w-full mb-2 px-1">
            <span className="text-xs font-semibold text-slate-200 truncate max-w-[100px]">{p2?.name || 'Player 2'}</span>
            <span className="text-xs font-bold text-amber-400 font-mono">{p2?.score ?? 0} Goals</span>
          </div>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: maxShots }).map((_, idx) => {
              const result = p2Shots[idx];
              return (
                <div
                  key={idx}
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all duration-300 ${
                    result === 'scored'
                      ? 'bg-emerald-500 text-slate-950 shadow-[0_0_10px_rgba(16,185,129,0.4)] scale-105'
                      : result === 'saved'
                      ? 'bg-rose-500/80 text-white shadow-[0_0_10px_rgba(244,63,94,0.3)]'
                      : 'border border-slate-700 bg-slate-800/40 text-slate-600'
                  }`}
                >
                  {result === 'scored' ? '⚽' : result === 'saved' ? '✕' : idx + 1}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
