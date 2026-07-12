import { Swords } from 'lucide-react';

import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface HomeScreenProps {
  name: string;
  joinCode: string;
  onNameChange: (value: string) => void;
  onJoinCodeChange: (value: string) => void;
  onCreateRoom: () => void;
  onJoinRoom: () => void;
}

const shellClass = 'mx-auto flex min-h-screen w-full max-w-4xl items-center justify-center px-4 py-10';
const panelClass = 'w-full max-w-xl rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8';

export function HomeScreen({ name, joinCode, onNameChange, onJoinCodeChange, onCreateRoom, onJoinRoom }: HomeScreenProps) {
  return (
    <div className={shellClass}>
      <div className={panelClass}>
        <div className="mb-8 flex items-center justify-center gap-3 text-emerald-300">
          <Swords className="h-5 w-5" />
          <span className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-200/80">Striker Battle</span>
        </div>

        <div className="space-y-3 text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white">Welcome to Penalty Shootout</h2>
          <p className="text-sm text-slate-300">Create a room or join a friend for a 1v1 shootout.</p>
        </div>

        <div className="mt-8 space-y-4">
          <Input
            value={name}
            onChange={(event) => onNameChange(event.target.value)}
            placeholder="Enter your name"
            className="h-12 border-white/10 bg-slate-950/60 text-white placeholder:text-slate-400"
          />

          <Button onClick={onCreateRoom} className="h-12 w-full bg-emerald-400 text-slate-950 hover:bg-emerald-300">
            Create Room
          </Button>

          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-slate-400">
            <span className="h-px flex-1 bg-white/10" />
            <span>or</span>
            <span className="h-px flex-1 bg-white/10" />
          </div>

          <Input
            value={joinCode}
            onChange={(event) => onJoinCodeChange(event.target.value.toUpperCase())}
            placeholder="Enter room code"
            className="h-12 border-white/10 bg-slate-950/60 text-center uppercase tracking-[0.35em] text-white placeholder:text-slate-400"
          />

          <Button variant="secondary" onClick={onJoinRoom} className="h-12 w-full bg-white/10 text-white hover:bg-white/15">
            Join Room
          </Button>
        </div>
      </div>
    </div>
  );
}