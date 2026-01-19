const express = require("express");
const router = express.Router();
const Table = require("../models/Table");

// ✅ Get all tables with reservations
router.get("/", async (req, res) => {
  try {
    const tables = await Table.find();
    res.json(tables);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tables" });
  }
});

// ✅ Reserve a table
router.post("/reserve", async (req, res) => {
  try {
    const { tableNumber, date, time, name, email } = req.body;

    // Find the table
    const table = await Table.findOne({ number: tableNumber });
    if (!table) {
      return res.status(404).json({ error: "Table not found" });
    }

    // Check for conflicts (same date + time)
    const conflict = table.reservations.find(
      (r) => r.date === date && r.time === time,
    );
    if (conflict) {
      return res
        .status(400)
        .json({ error: "Table already reserved at this time" });
    }

    // Add reservation to table
    table.reservations.push({ date, time, name, email });
    await table.save();

    res.json({ message: "Reservation successful", table });
  } catch (err) {
    res.status(500).json({ error: "Failed to reserve table" });
  }
});

module.exports = router;
