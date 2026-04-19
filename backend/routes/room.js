const router = require("express").Router();
const Room = require("../models/Room");
const { v4: uuidv4 } = require("uuid");

// Create Room
router.post("/create", async (req, res) => {
  const room = new Room({
    roomId: uuidv4(),
    roomName: req.body.roomName,
    createdBy: req.body.userId,
    participants: [req.body.userId]
  });

  await room.save();
  res.json(room);
});

// Join Room
router.post("/join", async (req, res) => {
  const room = await Room.findOne({ roomId: req.body.roomId });

  if (!room) return res.status(404).json("Room not found");

  room.participants.push(req.body.userId);
  await room.save();

  res.json(room);
});

module.exports = router;