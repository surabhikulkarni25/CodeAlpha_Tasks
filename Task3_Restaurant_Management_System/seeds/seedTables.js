const mongoose = require("mongoose");
const Table = require("../models/Tables");

mongoose
  .connect("mongodb://127.0.0.1:27017/restaurantDB")
  .then(async () => {
    console.log("MongoDB connected");

    // Clear old tables
    await Table.deleteMany({});

    // Add 4 tables
    const tables = [
      { number: 1, capacity: 2, reservations: [] },
      { number: 2, capacity: 4, reservations: [] },
      { number: 3, capacity: 4, reservations: [] },
      { number: 4, capacity: 6, reservations: [] },
    ];

    await Table.insertMany(tables);
    console.log("4 tables seeded!");
    mongoose.connection.close();
  })
  .catch((err) => console.error(err));
