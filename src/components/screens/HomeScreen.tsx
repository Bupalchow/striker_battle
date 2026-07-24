import { useEffect, useState } from 'react';
import { Swords, Trophy, Shield, Info } from 'lucide-react';

import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { soundEngine } from '../../lib/sound';

interface HomeScreenProps {
  name: string;
  joinCode: string;
  onNameChange: (value: string) => void;
  onJoinCodeChange: (value: string) => void;
  onCreateRoom: () => void;
  onJoinRoom: () => void;
}

const shellClass = 'mx-auto flex min-h-screen w-full max-w-4xl items-center justify-center px-4 py-10';
const panelClass = 'w-full max-w-xl rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/60 backdrop-blur-2xl sm:p-8 space-y-6';

export function HomeScreen({
  name,
  joinCode,
  onNameChange,
  onJoinCodeChange,
  onCreateRoom,
  onJoinRoom,
}: HomeScreenProps) {
  const [showGuide, setShowGuide] = useState(false);

  // Auto-fill join code from URL param if available (e.g., ?room=XYZ12)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const roomParam = params.get('room');
    if (roomParam) {
      onJoinCodeChange(roomParam.toUpperCase());
    }
  }, [onJoinCodeChange]);

  const handleCreate = () => {
    soundEngine.playClick();
    onCreateRoom();
  };

  const handleJoin = () => {
    soundEngine.playClick();
    onJoinRoom();
  };

  return (
    <div className={shellClass}>
      <div className={panelClass}>
        {/* Header Branding */}
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/30 shadow-lg shadow-emerald-500/10">
            <Swords className="h-8 w-8" />
          </div>
          <span className="text-xs font-extrabold uppercase tracking-[0.4em] text-emerald-400">
            Striker Battle
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            1v1 Penalty Shootout
          </h1>
          <p className="text-sm text-slate-300 max-w-sm">
            Outsmart your opponent in a real-time multiplayer penalty shootout!
          </p>
        </div>

        {/* Input & Action Forms */}
        <div className="space-y-4 pt-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-400">
              Your Player Name
            </label>
            <Input
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder="e.g. Messi or Ronaldo"
              className="h-12 border-white/10 bg-slate-950/70 text-white placeholder:text-slate-500 font-medium"
            />
          </div>

          <Button
            onClick={handleCreate}
            className="h-13 w-full bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 shadow-lg shadow-emerald-500/20 text-base"
          >
            Create Match Room
          </Button>

          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-slate-500 py-1">
            <span className="h-px flex-1 bg-white/10" />
            <span>OR JOIN FRIEND</span>
            <span className="h-px flex-1 bg-white/10" />
          </div>

          <div className="space-y-2">
            <Input
              value={joinCode}
              onChange={(e) => onJoinCodeChange(e.target.value.toUpperCase())}
              placeholder="ENTER 5-LETTER ROOM CODE"
              className="h-12 border-white/10 bg-slate-950/70 text-center uppercase tracking-[0.35em] text-white font-mono placeholder:text-slate-500 placeholder:tracking-normal placeholder:font-sans"
            />

            <Button
              variant="secondary"
              onClick={handleJoin}
              className="h-12 w-full border border-white/10 bg-white/10 text-white hover:bg-white/15 font-bold"
            >
              Join Existing Room
            </Button>
          </div>
        </div>

        {/* How to Play Accordion */}
        <div className="border-t border-white/10 pt-4">
          <button
            onClick={() => setShowGuide(!showGuide)}
            className="flex items-center justify-between w-full text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-slate-200 transition"
          >
            <span className="flex items-center gap-1.5">
              <Info className="h-4 w-4 text-emerald-400" /> How to Play Rules
            </span>
            <span>{showGuide ? '▲ Hide' : '▼ View Rules'}</span>
          </button>

          {showGuide && (
            <div className="mt-3 rounded-2xl bg-slate-950/60 p-4 border border-white/5 space-y-2 text-xs text-slate-300 animate-in fade-in">
              <div className="flex items-start gap-2">
                <Trophy className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <p>
                  <strong>5 Penalty Shots per Team:</strong> Players take turns striking and keeping.
                </p>
              </div>
              <div className="flex items-start gap-2">
                <Shield className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <p>
                  <strong>Striker vs Keeper Mind Game:</strong> Choose LEFT, CENTER, or RIGHT. If keeper dives the same way as your shot, it's SAVED! Otherwise, GOAL!
                </p>
              </div>
              <p className="text-[11px] text-slate-400 italic pt-1">
                Role switches after 5 shots. Ties trigger sudden death!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}