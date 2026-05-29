const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

let currentBid = 500;

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);
  socket.emit('initialData', { bid: currentBid });
  socket.emit('notification', { message: 'Welcome to NexusBid Live Server!', type: 'success' });

  socket.on('placeBid', (data) => {
    currentBid = data.newBid;
    io.emit('updateBid', { bid: currentBid, user: data.user });
    io.emit('notification', { 
      message: `${data.user} just placed a new bid of $${currentBid}!`, 
      time: new Date().toLocaleTimeString() 
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// 8080 ki jagah yeh dynamic port setup use karein
const PORT = process.env.PORT || 8080;

server.listen(PORT, () => {
    console.log(`WebSocket Backend is running on port ${PORT}`);
});