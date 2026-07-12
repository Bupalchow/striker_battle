import { ROUND_DURATION_MS, SHOTS_PER_HALF } from './constants.js';

function getMatchup(room) {
  const [firstPlayer, secondPlayer] = room.players;

  if (!firstPlayer || !secondPlayer) {
    return { strikerId: null, keeperId: null };
  }

  if (room.phase === 'first_half') {
    return { strikerId: secondPlayer.id, keeperId: firstPlayer.id };
  }

  if (room.phase === 'second_half') {
    return { strikerId: firstPlayer.id, keeperId: secondPlayer.id };
  }

  if (room.phase === 'sudden_death') {
    const firstStrikes = room.suddenDeathRoundIndex % 2 === 0;
    return firstStrikes
      ? { strikerId: firstPlayer.id, keeperId: secondPlayer.id }
      : { strikerId: secondPlayer.id, keeperId: firstPlayer.id };
  }

  return { strikerId: null, keeperId: null };
}

export function buildPublicState(room) {
  const matchup = getMatchup(room);
  const remainingSeconds = room.roundEndsAt
    ? Math.max(0, Math.ceil((room.roundEndsAt - Date.now()) / 1000))
    : 0;

  return {
    roomCode: room.roomCode,
    players: room.players.map(({ id, name, score }) => ({ id, name, score })),
    phase: room.phase,
    roundId: room.roundId,
    roundEndsAt: room.roundEndsAt,
    remainingSeconds,
    shotsTakenInHalf: room.shotsTakenInHalf,
    maxShotsPerHalf: SHOTS_PER_HALF,
    currentStrikerId: matchup.strikerId,
    currentKeeperId: matchup.keeperId,
    lastResult: room.lastResult,
    message: room.message,
    winnerId: room.winnerId,
    winnerName: room.winnerName,
    isTie: room.isTie,
    suddenDeathRoundIndex: room.suddenDeathRoundIndex,
  };
}

function clearRoundTimer(room) {
  if (room.roundTimeoutId) {
    clearTimeout(room.roundTimeoutId);
    room.roundTimeoutId = null;
  }
}

function emitState(io, roomCode, room) {
  io.to(roomCode).emit('game_state', buildPublicState(room));
}

function scheduleRoundEnd(io, roomCode, room) {
  clearRoundTimer(room);

  room.roundEndsAt = Date.now() + ROUND_DURATION_MS;
  room.roundTimeoutId = setTimeout(() => {
    resolveRound(io, roomCode);
  }, ROUND_DURATION_MS);
}

function startRound(io, roomCode, room, message) {
  room.roundId += 1;
  room.currentRound = {
    ...getMatchup(room),
    choices: {},
  };
  room.message = message;
  scheduleRoundEnd(io, roomCode, room);
  emitState(io, roomCode, room);
}

function finishMatch(io, roomCode, room, winnerName, winnerId, message) {
  clearRoundTimer(room);
  room.phase = 'finished';
  room.roundEndsAt = null;
  room.currentRound = null;
  room.winnerId = winnerId;
  room.winnerName = winnerName;
  room.isTie = !winnerId;
  room.message = message;
  emitState(io, roomCode, room);
}

function resolveSuddenDeath(io, roomCode, room) {
  const results = room.suddenDeathRoundResults;

  if (results.length < 2) {
    return false;
  }

  const previous = results[results.length - 2];
  const current = results[results.length - 1];

  if (previous === current) {
    return false;
  }

  const [firstPlayer, secondPlayer] = room.players;
  const winner = previous ? firstPlayer : secondPlayer;

  finishMatch(
    io,
    roomCode,
    room,
    winner.name,
    winner.id,
    `${winner.name} wins the sudden death shootout.`,
  );

  return true;
}

function advanceAfterRound(io, roomCode, room, scored) {
  const [firstPlayer, secondPlayer] = room.players;

  if (room.phase === 'first_half' || room.phase === 'second_half') {
    room.shotsTakenInHalf += 1;

    if (room.phase === 'first_half' && room.shotsTakenInHalf >= SHOTS_PER_HALF) {
      room.phase = 'second_half';
      room.shotsTakenInHalf = 0;
      startRound(io, roomCode, room, 'Roles have switched. Second half starts now.');
      return;
    }

    if (room.phase === 'second_half' && room.shotsTakenInHalf >= SHOTS_PER_HALF) {
      const firstScore = firstPlayer.score;
      const secondScore = secondPlayer.score;

      if (firstScore === secondScore) {
        room.phase = 'sudden_death';
        room.suddenDeathRoundIndex = 0;
        room.suddenDeathRoundResults = [];
        startRound(io, roomCode, room, 'The match is tied. Sudden death begins.');
        return;
      }

      const winner = firstScore > secondScore ? firstPlayer : secondPlayer;
      finishMatch(
        io,
        roomCode,
        room,
        winner.name,
        winner.id,
        `${winner.name} wins ${firstScore}-${secondScore}.`,
      );
      return;
    }

    startRound(io, roomCode, room, scored ? `${room.lastResult.strikerName} scored.` : `${room.lastResult.strikerName} was saved.`);
    return;
  }

  if (room.phase === 'sudden_death') {
    room.suddenDeathRoundIndex += 1;
    room.suddenDeathRoundResults.push(scored);

    if (resolveSuddenDeath(io, roomCode, room)) {
      return;
    }

    startRound(io, roomCode, room, room.lastResult.scored ? 'Sudden death goal.' : 'Sudden death save.');
  }
}

function resolveRound(io, roomCode) {
  const room = io.gameRooms.get(roomCode);

  if (!room || room.phase === 'waiting' || room.phase === 'finished' || !room.currentRound) {
    return;
  }

  clearRoundTimer(room);

  const { strikerId, keeperId, choices } = room.currentRound;
  const striker = room.players.find((player) => player.id === strikerId);
  const keeper = room.players.find((player) => player.id === keeperId);

  if (!striker || !keeper) {
    return;
  }

  const strikerChoice = choices[strikerId] || null;
  const keeperChoice = choices[keeperId] || null;
  const scored = Boolean(strikerChoice) && (!keeperChoice || strikerChoice !== keeperChoice);

  if (scored) {
    striker.score += 1;
  }

  room.lastResult = {
    strikerId: striker.id,
    strikerName: striker.name,
    keeperId: keeper.id,
    keeperName: keeper.name,
    scored,
  };

  room.message = scored
    ? `${striker.name} scored against ${keeper.name}.`
    : `${keeper.name} saved ${striker.name}'s shot.`;

  room.currentRound = null;
  emitState(io, roomCode, room);
  advanceAfterRound(io, roomCode, room, scored);
}

function createInitialRound(io, roomCode, room) {
  if (room.phase !== 'first_half') {
    return;
  }

  startRound(io, roomCode, room, 'First half has started. Choose your direction before the timer ends.');
}

export function startMatch(io, roomCode, room) {
  room.phase = 'first_half';
  room.shotsTakenInHalf = 0;
  room.roundId = 0;
  room.suddenDeathRoundIndex = 0;
  room.suddenDeathRoundResults = [];
  room.winnerId = null;
  room.winnerName = null;
  room.isTie = false;
  room.lastResult = null;
  room.message = `${room.players[1].name} attacks first.`;
  createInitialRound(io, roomCode, room);
}

export function submitDirection(io, roomCode, socketId, direction) {
  const room = io.gameRooms.get(roomCode);

  if (!room || room.phase === 'waiting' || room.phase === 'finished' || !room.currentRound) {
    return;
  }

  if (!room.currentRound.strikerId || !room.currentRound.keeperId) {
    return;
  }

  if (room.players.every((player) => player.id !== socketId)) {
    return;
  }

  room.currentRound.choices[socketId] = direction;
  emitState(io, roomCode, room);
}

export function getCurrentState(io, roomCode) {
  const room = io.gameRooms.get(roomCode);
  return room ? buildPublicState(room) : null;
}

export function attachRoomHelpers(io, rooms) {
  io.gameRooms = rooms;
}