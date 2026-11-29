const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  name: String,
  salt: { type: String, required: true },
  passwordHash: { type: String, required: true },
});

module.exports = mongoose.model("User", userSchema);
