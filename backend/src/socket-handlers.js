import { DIRECTIONS } from './constants.js';
import { createRoom, deleteRoom, findRoomBySocketId, getRoom } from './room-store.js';
import { attachRoomHelpers, buildPublicState, getCurrentState, startMatch, submitDirection } from './game-engine.js';

function createRoomCode(existingRooms) {
  let roomCode = '';

  do {
    roomCode = Math.random().toString(36).substring(2, 7).toUpperCase();
  } while (existingRooms.has(roomCode));

  return roomCode;
}

export function registerSocketHandlers(io) {
  const rooms = new Map();
  attachRoomHelpers(io, rooms);

  io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('create_room', (name) => {
      const roomCode = createRoomCode(rooms);
      const room = createRoom(roomCode, socket.id, name);
      rooms.set(roomCode, room);

      socket.join(roomCode);
      socket.emit('room_created', roomCode);
    });

    socket.on('join_room', ({ name, roomCode }) => {
      const room = getRoom(roomCode);

      if (!room || room.players.length !== 1) {
        socket.emit('error', 'Room is full or room code is invalid');
        return;
      }

      room.players.push({ id: socket.id, name, score: 0 });
      room.message = `${room.players[1].name} joined! The match is starting.`;

      socket.join(roomCode);
      io.to(roomCode).emit('game_start', buildPublicState(room));
      startMatch(io, roomCode, room);
    });

    socket.on('choose_direction', ({ roomCode, direction }) => {
      if (!DIRECTIONS.includes(direction)) {
        socket.emit('error', 'Invalid direction');
        return;
      }

      submitDirection(io, roomCode, socket.id, direction);
    });

    socket.on('restart_match', ({ roomCode }) => {
      const room = getRoom(roomCode);

      if (!room || room.players.length < 2) {
        socket.emit('error', 'Cannot restart room');
        return;
      }

      room.message = 'Rematch started!';
      startMatch(io, roomCode, room);
    });

    socket.on('request_state', ({ roomCode }) => {
      const state = getCurrentState(io, roomCode);

      if (state) {
        socket.emit('game_state', state);
      }
    });

    socket.on('disconnect', () => {
      const room = findRoomBySocketId(socket.id);

      if (!room) {
        return;
      }

      io.to(room.roomCode).emit('error', 'A player disconnected. Room closed.');
      deleteRoom(room.roomCode);
    });
  });
}