import { useEffect, useRef, useState } from 'react';
import { io, type Socket } from 'socket.io-client';

import type { Direction, GameState } from '../types';

const SOCKET_URL = 'http://localhost:3001';

type AppScreen = 'home' | 'lobby' | 'game';

export function useGameSession() {
  const socketRef = useRef<Socket | null>(null);
  const previousRoundId = useRef<number | null>(null);

  const [socketId, setSocketId] = useState('');
  const [name, setName] = useState<string>(() => localStorage.getItem('playerName') || '');
  const [joinCode, setJoinCode] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [screen, setScreen] = useState<AppScreen>('home');
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [myChoice, setMyChoice] = useState<Direction | null>(null);

  useEffect(() => {
    const socket = io(SOCKET_URL);
    socketRef.current = socket;

    const handleConnect = () => {
      setSocketId(socket.id ?? '');
    };

    const handleRoomCreated = (code: string) => {
      setRoomCode(code);
      setScreen('lobby');
    };

    const handleGameState = (state: GameState) => {
      setGameState(state);
      setScreen('game');

      if (previousRoundId.current !== state.roundId) {
        previousRoundId.current = state.roundId;
        setMyChoice(null);
      }
    };

    const handleError = (message: string) => {
      window.alert(message);
    };

    socket.on('connect', handleConnect);
    socket.on('room_created', handleRoomCreated);
    socket.on('game_start', handleGameState);
    socket.on('game_state', handleGameState);
    socket.on('error', handleError);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('room_created', handleRoomCreated);
      socket.off('game_start', handleGameState);
      socket.off('game_state', handleGameState);
      socket.off('error', handleError);
      socket.disconnect();
    };
  }, []);

  const handleNameChange = (value: string) => {
    setName(value);
    localStorage.setItem('playerName', value);
  };

  const createRoom = () => {
    if (!name.trim()) {
      window.alert('Enter your name first!');
      return;
    }

    socketRef.current?.emit('create_room', name.trim());
  };

  const joinRoom = () => {
    if (!name.trim() || !joinCode.trim()) {
      window.alert('Enter name and code!');
      return;
    }

    socketRef.current?.emit('join_room', { name: name.trim(), roomCode: joinCode.trim().toUpperCase() });
  };

  const chooseDirection = (direction: Direction) => {
    if (!gameState || gameState.phase === 'finished') {
      return;
    }

    setMyChoice(direction);
    socketRef.current?.emit('choose_direction', {
      roomCode: gameState.roomCode,
      direction,
    });
  };

  return {
    name,
    setName: handleNameChange,
    joinCode,
    setJoinCode,
    roomCode,
    screen,
    gameState,
    myChoice,
    socketId,
    createRoom,
    joinRoom,
    chooseDirection,
  };
}