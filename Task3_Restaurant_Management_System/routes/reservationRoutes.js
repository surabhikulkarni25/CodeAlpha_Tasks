const express = require("express");
const router = express.Router();
const Reservation = require("../models/Reservation");

// GET all reservations
router.get("/", async (req, res) => {
  const reservations = await Reservation.find();
  res.json(reservations);
});

// POST new reservation
router.post("/", async (req, res) => {
  try {
    const newReservation = new Reservation(req.body);
    await newReservation.save();
    res.json(newReservation);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
