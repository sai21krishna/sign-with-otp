const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  countryCode: { type: String, required: false }, // Optional for Google OAuth users
  mobile: { type: String, required: false }, // Optional for Google OAuth users
  email: { type: String, required: true, unique: true },
  password: { type: String, required: false }, // Optional for Google OAuth users
  googleId: { type: String, unique: true, sparse: true }, // Google OAuth ID
  profilePicture: { type: String }, // Google profile picture URL
  authProvider: { type: String, enum: ['local', 'google'], default: 'local' }, // Track auth method
});

module.exports = mongoose.model("User", userSchema);
