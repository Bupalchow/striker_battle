import { useEffect, useRef, useState } from 'react';
import { io, type Socket } from 'socket.io-client';

import type { Direction, GameState } from '../types';
import { soundEngine } from '../lib/sound';

const SOCKET_URL = 'http://localhost:3001';

type AppScreen = 'home' | 'lobby' | 'game';

export function useGameSession() {
  const socketRef = useRef<Socket | null>(null);
  const previousRoundId = useRef<number | null>(null);

  const [socketId, setSocketId] = useState('');
  const [name, setName] = useState<string>(() => localStorage.getItem('playerName') || '');
  const [gender, setGender] = useState<'male' | 'female'>(() => (localStorage.getItem('playerGender') as 'male' | 'female') || 'male');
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
      soundEngine.playClick();
    };

    const handleGameStart = (state: GameState) => {
      setGameState(state);
      setScreen('game');
      soundEngine.playWhistle();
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
    socket.on('game_start', handleGameStart);
    socket.on('game_state', handleGameState);
    socket.on('error', handleError);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('room_created', handleRoomCreated);
      socket.off('game_start', handleGameStart);
      socket.off('game_state', handleGameState);
      socket.off('error', handleError);
      socket.disconnect();
    };
  }, []);

  const handleNameChange = (value: string) => {
    setName(value);
    localStorage.setItem('playerName', value);
  };

  const handleGenderChange = (value: 'male' | 'female') => {
    setGender(value);
    localStorage.setItem('playerGender', value);
  };

  const createRoom = () => {
    if (!name.trim()) {
      window.alert('Please enter your name first!');
      return;
    }

    socketRef.current?.emit('create_room', name.trim());
  };

  const joinRoom = () => {
    if (!name.trim() || !joinCode.trim()) {
      window.alert('Please enter your name and room code!');
      return;
    }

    socketRef.current?.emit('join_room', { name: name.trim(), roomCode: joinCode.trim().toUpperCase() });
  };

  const chooseDirection = (direction: Direction) => {
    if (!gameState || gameState.phase === 'finished' || gameState.isRevealing) {
      return;
    }

    setMyChoice(direction);
    socketRef.current?.emit('choose_direction', {
      roomCode: gameState.roomCode,
      direction,
    });
  };

  const restartMatch = () => {
    if (!gameState) return;
    soundEngine.playWhistle();
    socketRef.current?.emit('restart_match', { roomCode: gameState.roomCode });
  };

  const leaveRoom = () => {
    setScreen('home');
    setGameState(null);
    setRoomCode('');
    setMyChoice(null);
    window.history.replaceState({}, document.title, window.location.pathname);
  };

  return {
    name,
    setName: handleNameChange,
    gender,
    setGender: handleGenderChange,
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
    restartMatch,
    leaveRoom,
  };
}