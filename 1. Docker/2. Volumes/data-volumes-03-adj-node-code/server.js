const fs = require("fs").promises;
const exists = require("fs").exists;
const express = require("express");
const app = express();
const port = 5500;
const path = require("path");
app.use(express.urlencoded({ extended: false }));
console.log(__dirname);

app.use(express.static("public"));
app.use("/feedback", express.static(path.join(__dirname, "feedback")));
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/page.html");
});
app.post("/createpage", async (req, res) => {
  const title = req.body.title;
  const text = req.body.text;
  const tempFilePath = path.join(__dirname, "temp", title + ".txt");
  const finalFilePath = path.join(__dirname, "feedback", title + ".txt");
  await fs.writeFile(tempFilePath, title);
  exists(finalFilePath, async (exists) => {
    if (exists) {
      res.send("Title name already exists");
    } else {
      await fs.copyFile(tempFilePath, finalFilePath);
      await fs.unlink(tempFilePath);
      res.send("New Title File created");
    }
  });
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
