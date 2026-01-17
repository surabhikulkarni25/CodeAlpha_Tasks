const express = require("express");

const Event = require("../models/Event");

const router = express.Router();

// GET all the event

router.get("/", async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

// POST create new event
router.post("/", async (req, res) => {
  const { name, date, description, hall } = req.body;

  const newEvent = new Event({
    name,
    date,
    description,
    hall,
  });

  await newEvent.save();

  res.json(newEvent);
});

module.exports = router;
