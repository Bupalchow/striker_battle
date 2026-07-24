import { useEffect } from 'react';
import { Swords } from 'lucide-react';

import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { soundEngine } from '../../lib/sound';
import { HitwicketKeeper } from '../game/HitwicketKeeper';

interface HomeScreenProps {
  name: string;
  joinCode: string;
  gender: 'male' | 'female';
  onNameChange: (value: string) => void;
  onJoinCodeChange: (value: string) => void;
  onGenderChange: (gender: 'male' | 'female') => void;
  onCreateRoom: () => void;
  onJoinRoom: () => void;
}

export function HomeScreen({
  name,
  joinCode,
  gender,
  onNameChange,
  onJoinCodeChange,
  onGenderChange,
  onCreateRoom,
  onJoinRoom,
}: HomeScreenProps) {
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
    <div className="relative min-h-screen w-full flex flex-col items-center justify-between bg-slate-950 p-4 sm:p-6 overflow-hidden">
      {/* Stadium Spotlight Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-emerald-600/25 via-slate-950 to-slate-950 pointer-events-none" />

      {/* Header Branding */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-1 pt-2">
        <div className="flex items-center gap-2 text-emerald-400">
          <Swords className="h-6 w-6" />
          <span className="text-sm font-extrabold uppercase tracking-[0.4em] text-emerald-400">
            Striker Battle
          </span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          1v1 Penalty Shootout
        </h1>
      </div>

      {/* Avatar Selection & Character Preview */}
      <div className="relative z-10 flex flex-col items-center my-auto py-4 space-y-3">
        <div className="relative">
          <HitwicketKeeper gender={gender} />
        </div>

        {/* Gender / Character Selector Toggle */}
        <div className="flex items-center gap-2 rounded-2xl bg-slate-900/90 p-1.5 border border-white/10 shadow-lg">
          <button
            onClick={() => {
              soundEngine.playClick();
              onGenderChange('male');
            }}
            className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
              gender === 'male'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            ⚡ Male Keeper
          </button>
          <button
            onClick={() => {
              soundEngine.playClick();
              onGenderChange('female');
            }}
            className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
              gender === 'female'
                ? 'bg-pink-500 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            🔥 Female Keeper
          </button>
        </div>
      </div>

      {/* Inputs & Actions Section */}
      <div className="relative z-10 w-full max-w-md space-y-3 pb-4">
        <div>
          <Input
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="Enter your player name"
            className="h-13 border-white/15 bg-slate-900/90 text-white placeholder:text-slate-500 font-bold text-center text-base rounded-2xl"
          />
        </div>

        <Button
          onClick={handleCreate}
          className="h-14 w-full bg-emerald-500 text-slate-950 font-extrabold text-base hover:bg-emerald-400 shadow-xl shadow-emerald-500/20 rounded-2xl active:scale-95"
        >
          CREATE MATCH ROOM
        </Button>

        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-500 py-0.5">
          <span className="h-px flex-1 bg-white/10" />
          <span>OR JOIN FRIEND</span>
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <div className="flex gap-2">
          <Input
            value={joinCode}
            onChange={(e) => onJoinCodeChange(e.target.value.toUpperCase())}
            placeholder="CODE"
            className="h-12 border-white/15 bg-slate-900/90 text-center uppercase tracking-[0.3em] text-white font-mono placeholder:text-slate-500 placeholder:tracking-normal placeholder:font-sans rounded-2xl font-bold w-1/2"
          />
          <Button
            variant="secondary"
            onClick={handleJoin}
            className="h-12 w-1/2 border border-white/15 bg-white/10 text-white hover:bg-white/15 font-bold rounded-2xl active:scale-95"
          >
            JOIN ROOM
          </Button>
        </div>
      </div>
    </div>
  );
}