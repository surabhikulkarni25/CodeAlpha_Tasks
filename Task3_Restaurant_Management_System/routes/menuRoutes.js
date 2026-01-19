const express = require("express");
const router = express.Router();
const MenuItem = require("../models/MenuItem");

// we need to GET all menu items
router.get("/", async (req, res) => {
  const items = await MenuItem.find();
  res.json(items);
});

// POST new menu items
router.post("/", async (req, res) => {
  const newItem = new MenuItem(req.body);
  await newItem.save();
  res.json(newItem);
});

module.exports = router;
