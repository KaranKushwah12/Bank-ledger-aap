const mongoose = require("mongoose");
const ENV = require("../lib/env");

async function connectdb() {
  try {
    await mongoose.connect(ENV.MONGO_URI);
    console.log("Server is connected to DB!");
  } catch (err) {
    console.error("Error connecting to DB:", err.message);
    process.exit(1);
  }
}

module.exports = connectdb;
