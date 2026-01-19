const express = require("express");
const router = express.Router();
const InventoryItem = require("../models/InventoryItem");

// GET all inventory items
router.get("/", async (req, res) => {
  const items = await InventoryItem.find();
  res.json(items);
});

// POST new inventory item
router.post("/", async (req, res) => {
  const newItem = new InventoryItem(req.body);
  await newItem.save();
  res.json(newItem);
});

router.delete("/cleanup", async (req, res) => {
  await InventoryItem.deleteMany({
    name: { $in: ["Tomatoes", "Cheese", "Bread"] },
  });
  await InventoryItem.deleteMany({ name: "Soft Drinks" });
  res.send("Cleanup done!");
});

module.exports = router;
