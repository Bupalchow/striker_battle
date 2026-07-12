export interface Player {
  id: string;
  name: string;
  score: number;
}

export interface RoomData {
  players: Player[];
}

export type MatchPhase = 'waiting' | 'first_half' | 'second_half' | 'sudden_death' | 'finished';

export type Direction = 'left' | 'center' | 'right';

export interface ShotResult {
  strikerName: string;
  keeperName: string;
  scored: boolean;
}

export interface GameState extends RoomData {
  roomCode: string;
  phase: MatchPhase;
  roundId: number;
  roundEndsAt: number | null;
  remainingSeconds: number;
  shotsTakenInHalf: number;
  maxShotsPerHalf: number;
  currentStrikerId: string | null;
  currentKeeperId: string | null;
  lastResult: ShotResult | null;
  message: string;
  winnerId: string | null;
  winnerName: string | null;
  isTie: boolean;
  suddenDeathRoundIndex: number;
}