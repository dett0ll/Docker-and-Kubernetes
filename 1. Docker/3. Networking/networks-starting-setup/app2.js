const express = require("express");
const app = express();
const port = 3000;
const Favorite = require("./models/favorite");
const connectDB = require("./db.js");
//await is only used in ansync function
//fetch and return.json return a promise
//await is used with promise
connectDB();
app.get("/movies", async (req, res) => {
  const response = await fetch("https://swapi.dev/api/films");
  const data = await response.json();
  res.json(data);
});
app.get("/favorites", async (req, res) => {
  const favorites = await Favorite.find();
  res.status(200).json({
    favorites: favorites,
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
