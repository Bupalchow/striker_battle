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
  strikerId: string;
  strikerName: string;
  keeperId: string;
  keeperName: string;
  strikerChoice: Direction | null;
  keeperChoice: Direction | null;
  scored: boolean;
}

export interface GameState extends RoomData {
  roomCode: string;
  phase: MatchPhase;
  isRevealing?: boolean;
  roundId: number;
  roundEndsAt: number | null;
  remainingSeconds: number;
  shotsTakenInHalf: number;
  maxShotsPerHalf: number;
  currentStrikerId: string | null;
  currentKeeperId: string | null;
  strikerChosen?: boolean;
  keeperChosen?: boolean;
  lastResult: ShotResult | null;
  shotsHistory?: Record<string, ('scored' | 'saved')[]>;
  message: string;
  winnerId: string | null;
  winnerName: string | null;
  isTie: boolean;
  suddenDeathRoundIndex: number;
}