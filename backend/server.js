const express = require("express");
const http = require("http");
const mongoose = require("mongoose");
const cors = require("cors");
const { Server } = require("socket.io");
require("dotenv").config();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

app.use(cors());
app.use(express.json());

const users = {};

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/codecollab")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/room", require("./routes/room"));

// SOCKET.IO
io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("joinRoom", (roomId) => {
    socket.join(roomId);

    // 🔥 Add user to room
    if (!users[roomId]) users[roomId] = [];
    users[roomId].push(socket.id);

    // 🔥 Send updated user list
    io.to(roomId).emit("roomUsers", users[roomId]);
  });

  socket.on("codeChange", ({ roomId, code }) => {
    socket.to(roomId).emit("codeUpdate", code);
  });

  socket.on("sendMessage", ({ roomId, message }) => {
    io.to(roomId).emit("receiveMessage", message);
  });

  socket.on("disconnect", () => {
    // 🔥 Remove user from all rooms
    for (let roomId in users) {
      users[roomId] = users[roomId].filter(id => id !== socket.id);
      io.to(roomId).emit("roomUsers", users[roomId]);
    }

    console.log("User disconnected");
  });
});

server.listen(5000, () => console.log("Server running on port 5000"));