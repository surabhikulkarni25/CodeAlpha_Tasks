const mongoose = require("mongoose");
const MenuItem = require("../models/MenuItem");

mongoose
  .connect("mongodb://127.0.0.1:27017/restaurantDB")
  .then(async () => {
    console.log("MongoDB connected");

    const sampleItems = [
      { name: "Pizza", price: 100, available: true },
      { name: "Burger", price: 60, available: true },
      { name: "Pasta", price: 120, available: true },
    ];

    await MenuItem.insertMany(sampleItems);
    console.log("Menu has been updated");
    mongoose.connection.close();
  })

  .catch((err) => console.error(err));
