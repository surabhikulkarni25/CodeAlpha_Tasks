const express = require("express");
const mongoose = require("mongoose");
const ShortUrl = require("./models/shortUrls");
const shortUrls = require("./models/shortUrls");
const app = express();

mongoose.connect("mongodb://localhost/urlShortner", {
  //   useNewUrlParser: true,
  //   useUnifiedTopology: true,
});

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));

app.get("/", async (req, res) => {
  const shortUrls = await ShortUrl.find();
  res.render("index", { shortUrls: shortUrls });
});

app.post("/shortUrls", async (req, res) => {
  await ShortUrl.create({ full: req.body.fullUrl });

  res.redirect("/");
});

app.get("/:shortUrls", async (req, res) => {
  const shortUrls = await ShortUrl.findOne({ short: req.params.shortUrls });
  if (shortUrls == null) return res.sendStatus(404);

  shortUrls.clicks++;
  shortUrls.save();

  res.redirect(shortUrls.full);
});

app.listen(process.env.PORT || 5000);
