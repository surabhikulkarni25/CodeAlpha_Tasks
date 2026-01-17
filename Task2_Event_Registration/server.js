const express = require("express");
const path = require("path");
const app = express();

const connectDB = require("./db");
connectDB();

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.use("/events", require("./routes/eventRoutes"));
app.use("/register", require("./routes/registrationRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
