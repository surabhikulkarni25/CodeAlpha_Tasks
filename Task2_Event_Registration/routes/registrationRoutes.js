const express = require("express");
const router = express.Router();
const Registration = require("../models/Registration");

// REGISTER USER
router.post("/", async (req, res) => {
  try {
    const { name, email, eventId } = req.body;

    if (!name || !email || !eventId) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const reg = new Registration({ name, email, eventId });
    await reg.save();

    res.status(201).json(reg);
  } catch (err) {
    console.error("REGISTER ERROR:", err);
    res.status(500).json({ message: "Registration failed" });
  }
});

// GET ALL REGISTRATIONS
router.get("/", async (req, res) => {
  try {
    const regs = await Registration.find().populate("eventId");
    res.json(regs);
  } catch (err) {
    console.error("FETCH REG ERROR:", err);
    res.status(500).json([]);
  }
});

// DELETE a registration by ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Registration.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Registration not found" });
    }
    res.json({ message: "Registration deleted successfully" });
  } catch (err) {
    console.error("DELETE REG ERROR:", err);
    res.status(500).json({ message: "Failed to delete registration" });
  }
});

module.exports = router;
