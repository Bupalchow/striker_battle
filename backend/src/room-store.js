const rooms = new Map();

export function getRoom(roomCode) {
  return rooms.get(roomCode) || null;
}

export function createRoom(roomCode, hostId, hostName) {
  const room = {
    roomCode,
    players: [{ id: hostId, name: hostName, score: 0 }],
    phase: 'waiting',
    roundId: 0,
    shotsTakenInHalf: 0,
    roundEndsAt: null,
    roundTimeoutId: null,
    currentRound: null,
    lastResult: null,
    message: 'Waiting for opponent to join.',
    winnerId: null,
    winnerName: null,
    isTie: false,
    suddenDeathRoundIndex: 0,
    suddenDeathRoundResults: [],
  };

  rooms.set(roomCode, room);
  return room;
}

export function deleteRoom(roomCode) {
  const room = rooms.get(roomCode);

  if (room?.roundTimeoutId) {
    clearTimeout(room.roundTimeoutId);
  }

  rooms.delete(roomCode);
}

export function updateRoom(roomCode, updater) {
  const room = rooms.get(roomCode);

  if (!room) {
    return null;
  }

  const updatedRoom = updater(room);
  rooms.set(roomCode, updatedRoom || room);
  return updatedRoom || room;
}

export function findRoomBySocketId(socketId) {
  for (const room of rooms.values()) {
    if (room.players.some((player) => player.id === socketId)) {
      return room;
    }
  }

  return null;
}

export function getRoomPlayers(roomCode) {
  const room = getRoom(roomCode);
  return room ? room.players : [];
}