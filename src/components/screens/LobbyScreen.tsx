import { Shield } from 'lucide-react';

interface LobbyScreenProps {
  roomCode: string;
}

const shellClass = 'mx-auto flex min-h-screen w-full max-w-4xl items-center justify-center px-4 py-10';
const panelClass = 'w-full max-w-xl rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8';

export function LobbyScreen({ roomCode }: LobbyScreenProps) {
  return (
    <div className={shellClass}>
      <div className={panelClass}>
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/20">
          <Shield className="h-7 w-7" />
        </div>
        <h2 className="text-3xl font-semibold tracking-tight text-white">Waiting for opponent...</h2>
        <p className="mt-2 text-sm text-slate-300">Your room is ready. Share the code below.</p>
        <div className="mt-8 rounded-2xl border border-dashed border-white/15 bg-slate-950/50 px-6 py-5">
          <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Room Code</p>
          <h1 className="mt-3 text-5xl font-semibold tracking-[0.35em] text-white">{roomCode}</h1>
        </div>
        <p className="mt-4 text-sm text-slate-400">Send this code to your friend to join.</p>
      </div>
    </div>
  );
}