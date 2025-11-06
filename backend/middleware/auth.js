const { verifyToken } = require("../utils/jwt");
const User = require("../models/User");

/**
 * Middleware to verify JWT token from Authorization header
 * Attaches user object to req.user if valid
 */
const authenticateToken = async (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({ message: "Access token required" });
    }

    // Verify token
    const decoded = verifyToken(token);

    // Optional: Fetch fresh user data from database
    const user = await User.findById(decoded.id).select("-password");
    
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    // Attach user to request
    req.user = user;
    next();
  } catch (error) {
    console.error("Auth middleware error:", error.message);
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

/**
 * Optional middleware - checks token but doesn't fail if missing
 * Useful for routes that work with or without authentication
 */
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (token) {
      const decoded = verifyToken(token);
      const user = await User.findById(decoded.id).select("-password");
      if (user) {
        req.user = user;
      }
    }
  } catch (error) {
    // Silently fail - user remains unauthenticated
    console.log("Optional auth failed:", error.message);
  }
  next();
};

module.exports = {
  authenticateToken,
  optionalAuth,
};
