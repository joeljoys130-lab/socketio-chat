const express = require("express");
const cors = require("cors");
const { createServer } = require("http");
const { Server } = require("socket.io");

const app = express();
app.use(cors());

const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: { origin: "*" }
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // store username
  socket.on("join", (username) => {
    socket.username = username;
    console.log(`${username} joined`);
  });

  // handle messages
  socket.on("message", (text) => {
    const messageData = {
      text,
      username: socket.username || "Anonymous",
      id: socket.id
    };

    console.log("Message:", messageData);

    io.emit("message", messageData);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

httpServer.listen(5000, () => {
  console.log("Server running on port 5000");
});