import { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import type { RoomData } from './types';
import { ChevronLeft, ChevronRight, Shield, Swords, Trophy } from 'lucide-react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';


const socket: Socket = io('http://localhost:3001');


export default function App() {
  const [name, setName] = useState<string>(() => localStorage.getItem('playerName') || '');
  const [roomCode, setRoomCode] = useState<string>('');
  const [joinCode, setJoinCode] = useState<string>('');
  const [screen, setScreen] = useState<'home' | 'lobby' | 'game'>('home');
  const [gameData, setGameData] = useState<RoomData | null>(null);
  const [myRole, setMyRole] = useState<string>('');

  // Listen for socket events
  useEffect(() => {
    socket.on('room_created', (code: string) => {
      setRoomCode(code);
      setScreen('lobby');
    });

    socket.on('game_start', (roomData: RoomData) => {
      setGameData(roomData);
      setScreen('game');
      
      // Figure out if I am the Keeper or Striker
      const me = roomData.players.find(p => p.id === socket.id);
      if (me) setMyRole(me.role);
    });

    socket.on('error', (msg: string) => alert(msg));

    return () => {
      socket.off('room_created');
      socket.off('game_start');
      socket.off('error');
    };
  }, []);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    localStorage.setItem('playerName', e.target.value);
  };

  const createRoom = () => {
    if (!name) return alert("Enter your name first!");
    socket.emit('create_room', name);
  };

  const joinRoom = () => {
    if (!name || !joinCode) return alert("Enter name and code!");
    socket.emit('join_room', { name, roomCode: joinCode });
  };

  const screenShell = 'mx-auto flex min-h-screen w-full max-w-4xl items-center justify-center px-4 py-10';
  const panel = 'w-full max-w-xl rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8';

  if (screen === 'home') {
    return (
      <div className={screenShell}>
        <div className={panel}>
          <div className="mb-8 flex items-center justify-center gap-3 text-emerald-300">
            <Swords className="h-5 w-5" />
            <span className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-200/80">Striker Battle</span>
          </div>

          <div className="space-y-3 text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-white">Welcome to Penalty Shootout</h2>
            <p className="text-sm text-slate-300">Create a room or join a friend and battle in a quick shot-off.</p>
          </div>

          <div className="mt-8 space-y-4">
            <Input
              value={name}
              onChange={handleNameChange}
              placeholder="Enter your name"
              className="h-12 border-white/10 bg-slate-950/60 text-white placeholder:text-slate-400"
            />

            <Button onClick={createRoom} className="h-12 w-full bg-emerald-400 text-slate-950 hover:bg-emerald-300">
              Create Room
            </Button>

            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-slate-400">
              <span className="h-px flex-1 bg-white/10" />
              <span>or</span>
              <span className="h-px flex-1 bg-white/10" />
            </div>

            <Input
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              placeholder="Enter room code"
              className="h-12 border-white/10 bg-slate-950/60 text-center uppercase tracking-[0.35em] text-white placeholder:text-slate-400"
            />

            <Button variant="secondary" onClick={joinRoom} className="h-12 w-full bg-white/10 text-white hover:bg-white/15">
              Join Room
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'lobby') {
    return (
      <div className={screenShell}>
        <div className={panel}>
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

  if (screen === 'game' && gameData) {
    return (
      <div className={screenShell}>
        <div className={panel}>
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-slate-200">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-emerald-300">
                <Trophy className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Player 1</p>
                <p className="font-medium text-white">{gameData.players[0].name}</p>
              </div>
            </div>

            <div className="text-center text-xs uppercase tracking-[0.4em] text-slate-500">VS</div>

            <div className="flex items-center gap-3 text-right">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Player 2</p>
                <p className="font-medium text-white">{gameData.players[1].name}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-emerald-300">
                <Trophy className="h-5 w-5" />
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-slate-400">You are the</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-white">{myRole}</h2>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            <Button variant="secondary" className="h-14 border border-white/10 bg-white/10 text-white hover:bg-white/15">
              <ChevronLeft className="mr-2 h-4 w-4" />
              LEFT
            </Button>
            <Button variant="secondary" className="h-14 border border-white/10 bg-white/10 text-white hover:bg-white/15">
              CENTER
            </Button>
            <Button variant="secondary" className="h-14 border border-white/10 bg-white/10 text-white hover:bg-white/15">
              RIGHT
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}