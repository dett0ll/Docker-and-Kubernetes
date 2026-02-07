const express = require("express");
const app = express();
const port = 5000;
const cors = require("cors");
app.use(cors());
const connectDB = require("./db.js");
connectDB();
const Data = require("./model.js");

app.use(express.json()); //lets node read json data from react

app.get("/", (req, res) => {
  res.send("Node server is running");
});
//req 1 node recieves this request first. saves it to DB
app.post("/save", (req, res) => {
  Data.create({ value: req.body.value });
  res.send("saved to mongodb");
  console.log("saved to mongodb");
});

//req 2 node fetches from db
app.get("/data", async (req, res) => {
  const data = await Data.find();
  res.json(data);
});

//req3 recieved by node
app.delete("/data/:value", async (req, res) => {
  const { value } = req.params;
  await Data.findOneAndDelete({ value });
  res.send({ success: true });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
