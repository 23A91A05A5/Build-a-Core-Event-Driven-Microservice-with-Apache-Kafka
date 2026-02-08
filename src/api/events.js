const express = require("express");
const { v4: uuidv4 } = require("uuid");
const { publishEvent } = require("../kafka/producer");
const { getAllEvents } = require("../store/eventStore");

const router = express.Router();

router.post("/generate", async (req, res) => {
  const { userId, eventType, payload } = req.body;

  if (!userId || !eventType) {
    return res.status(400).json({ error: "userId and eventType required" });
  }

  const event = {
    eventId: uuidv4(),
    userId,
    eventType,
    timestamp: new Date().toISOString(),
    payload: payload || {},
  };

  try {
    await publishEvent(event);
    res.status(201).json({ eventId: event.eventId });
  } catch (err) {
    res.status(500).json({ error: "Kafka publish failed" });
  }
});

router.get("/processed", (req, res) => {
  res.json(getAllEvents());
});

module.exports = router;
