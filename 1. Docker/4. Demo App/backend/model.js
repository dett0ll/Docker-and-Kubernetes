const mongoose = require("mongoose");

const dataSchema = new mongoose.Schema({
  value: String
});

module.exports = mongoose.model("Data", dataSchema);