const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/restaurantDB")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// Import routes
const menuRoutes = require("./routes/menuRoutes");

// Use routes
app.use("/menu", menuRoutes);

app.get("/", (req, res) => {
  res.send("Restaurant backend is working!");
});

app.listen(5000, () => console.log("Server running on port 5000"));

const inventoryRoutes = require("./routes/inventoryRoutes");
app.use("/inventory", inventoryRoutes);

const reservationRoutes = require("./routes/reservationRoutes");
app.use("/reservations", reservationRoutes);

const orderRoutes = require("./routes/orderRoutes");
app.use("/orders", orderRoutes);

app.use("/orders", require("./routes/orderRoutes"));

const tableRoutes = require("./routes/tableRoutes");
app.use("/tables", tableRoutes);
