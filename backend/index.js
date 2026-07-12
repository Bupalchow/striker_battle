import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
app.use(cors());

// Set up the server
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", 
    methods: ["GET", "POST"]
  }
});

// Temporary memory to hold our rooms
const rooms = {};

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // 1. Handle Create Room
  socket.on('create_room', (name) => {
    // Generate a simple 5-character code
    const roomCode = Math.random().toString(36).substring(2, 7).toUpperCase();
    
    // Save room state
    rooms[roomCode] = {
      players: [{ id: socket.id, name: name, role: 'Keeper', score: 0 }]
    };
    
    socket.join(roomCode);
    socket.emit('room_created', roomCode);
  });

  // 2. Handle Join Room
  socket.on('join_room', ({ name, roomCode }) => {
    const room = rooms[roomCode];
    
    if (room && room.players.length === 1) {
      room.players.push({ id: socket.id, name: name, role: 'Striker', score: 0 });
      socket.join(roomCode);
      
      // Tell everyone in the room to start the game
      io.to(roomCode).emit('game_start', room);
    } else {
      socket.emit('error', 'Room full or invalid code');
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

server.listen(3001, () => {
  console.log('Server is running on http://localhost:3001');
});