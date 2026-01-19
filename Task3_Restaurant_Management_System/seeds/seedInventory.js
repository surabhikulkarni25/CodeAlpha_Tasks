const mongoose = require("mongoose");
const InventoryItem = require("../models/InventoryItem");

mongoose
  .connect("mongodb://127.0.0.1:27017/restaurantDB")
  .then(async () => {
    console.log("MongoDB connected");

    const sampleItems = [
      { name: "Pizza", quantity: 20, unit: "piece", threshold: 5 },
      { name: "Burger", quantity: 30, unit: "piece", threshold: 2 },
      { name: "Pasta", quantity: 50, unit: "plate", threshold: 10 },
      { name: "Soft Drinks", quantity: 100, unit: "bottles", threshold: 20 },
    ];

    await InventoryItem.insertMany(sampleItems);
    console.log("Sample inventory added!");
    mongoose.connection.close();
  })
  .catch((err) => console.error(err));
