const express = require("express");
const http = require("http"); // Socket .io needs this 
const {Server} = require("socket.io");
const cors = require("cors");
const path = require("path");

const app = express();
const httpServer = http.createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Store active connections for monitoring
let connections = [];

// Helper function to get connection count
const getConnectionCount = () => connections.length;

app.use(cors());
app.use(express.json());

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../client/build")));
  
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/build/index.html"));
  });
}

/**
 * Socket.io connection handler
 * Manages real-time communication for collaborative whiteboard
 */  
io.on("connection", (socket) => {
  connections.push(socket);
  console.log(`Client connected: ${socket.id} (Total: ${getConnectionCount()})`);

  // Optimized: Use socket.broadcast.emit() to exclude sender
  // This prevents the sender from receiving their own drawing events
  socket.on("draw", (data) => {
    // Validate data before broadcasting
    if (typeof data.x === 'number' && typeof data.y === 'number') {
      socket.broadcast.emit("draw", { x: data.x, y: data.y });
    }
  });

  socket.on("clear", () => {
    socket.broadcast.emit("clear");
  });

  socket.on("undo", () => {
    socket.broadcast.emit("undo");
  });

  socket.on("color", (data) => {
    if (data) {
      socket.broadcast.emit("color", { color: data });
    }
  });

  socket.on("width", (data) => {
    if (typeof data === 'number' || typeof data === 'string') {
      socket.broadcast.emit("width", { width: data });
    }
  });

  socket.on("start", (data) => {
    if (data && typeof data.x === 'number' && typeof data.y === 'number') {
      socket.broadcast.emit("start", { x: data.x, y: data.y });
    }
  });

  socket.on("stop", (data) => {
    if (data) {
      socket.broadcast.emit("stop", { event: data });
    }
  });

  socket.on("error", (error) => {
    console.error(`❌ Socket error for ${socket.id}:`, error);
  });

  socket.on("disconnect", (reason) => {
    connections = connections.filter((conn) => conn.id !== socket.id);
    console.log(`❌ Client disconnected: ${socket.id} (Reason: ${reason}, Total: ${getConnectionCount()})`);
  });
});

// Health check endpoint for monitoring
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    connections: getConnectionCount(),
    timestamp: new Date().toISOString()
  });
});

httpServer.listen(process.env.PORT || 5000, () => {
  console.log(`Server is running on port ${process.env.PORT || 5000}`);
});