import express from 'express';
import http from 'http';
import cors from 'cors';
import { Server } from 'socket.io';

import { registerSocketHandlers } from './socket-handlers.js';

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
});

registerSocketHandlers(io);

server.listen(3001, () => {
  console.log('Server is running on http://localhost:3001');
});