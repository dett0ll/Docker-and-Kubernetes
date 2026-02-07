const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect("mongodb://mongodb/mydatabase");
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
}

module.exports = connectDB;
