const mongoose = require("mongoose");

const tableSchema = new mongoose.Schema({
  number: Number,
  capacity: Number,
  reservations: [
    {
      date: String,
      time: String,
      name: String,
      email: String,
    },
  ],
});

module.exports = mongoose.model("Tables", tableSchema);
