// server.js
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser");
const session = require("express-session");
const passport = require("./config/passport");

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const HOST = "localhost"; // Run on localhost only

// Middleware
app.use(cors({
  origin: [
    process.env.FRONTEND_URL || "http://localhost:5173",
    "http://192.168.160.221:5173",
    /^http:\/\/192\.168\.\d{1,3}\.\d{1,3}:\d+$/  // Allow any local network IP
  ],
  credentials: true,
}));
app.use(bodyParser.json());

// Session configuration
app.use(
  session({
    secret: process.env.SESSION_SECRET || "your-secret-key-change-this",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Use secure cookies in production
    },
  })
);

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Default Route (for quick testing)
app.get("/", (req, res) => {
  res.send("🚀 Backend server is running successfully on local network!");
});

// Routes
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err.message));

// Start the server
app.listen(PORT, HOST, () => {
  console.log(`🚀 Server running on: http://${HOST}:${PORT}`);
});
