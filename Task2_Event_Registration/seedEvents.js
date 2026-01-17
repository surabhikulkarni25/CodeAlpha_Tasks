const mongoose = require("mongoose");
const Event = require("./models/Event");

mongoose.connect("mongodb://127.0.0.1:27017/eventDB");

const events = [
  {
    name: "AI Conference",
    date: "10/3/2026",
    hall: "Auditorium",
    description: "AI and ML discussions",
  },
  {
    name: "Web Dev Workshop",
    date: "12/3/2026",
    hall: "Lab 2",
    description: "Frontend & Backend basics",
  },
  {
    name: "Cyber Security Talk",
    date: "15/2/2026",
    hall: "Seminar Hall",
    description: "Security fundamentals",
  },
];

async function seed() {
  await Event.deleteMany(); // optional: clears old events
  await Event.insertMany(events);
  console.log("Events seeded");
  process.exit();
}

seed();
