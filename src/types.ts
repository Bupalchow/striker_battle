interface Player {
  id: string;
  name: string;
  role: string;
  score: number;
}

export interface RoomData {
  players: Player[];
}