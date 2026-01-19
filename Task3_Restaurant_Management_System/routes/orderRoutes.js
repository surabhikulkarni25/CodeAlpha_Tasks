const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const InventoryItem = require("../models/InventoryItem");

// GET all orders
router.get("/", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

// POST new order
router.post("/", async (req, res) => {
  try {
    const { items, total } = req.body;

    // Save order
    const newOrder = new Order({ items, total });
    await newOrder.save();

    // Update inventory (reduce quantities)
    for (const item of items) {
      await InventoryItem.findOneAndUpdate(
        { name: item.name },
        { $inc: { quantity: -item.quantity } },
      );
    }

    res.json(newOrder);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
