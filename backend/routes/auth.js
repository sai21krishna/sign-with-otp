const express = require("express");
const User = require("../models/User");
const Otp = require("../models/Otp");
const bcrypt = require("bcryptjs");
const nodemailer = require("nodemailer");
const passport = require("passport");
const { generateTokens, verifyToken } = require("../utils/jwt");
const { authenticateToken } = require("../middleware/auth");
// Optional HTTP email provider (avoids SMTP blocks)
const hasSendgrid = !!process.env.SENDGRID_API_KEY;
let sgMail = null;
if (hasSendgrid) {
  try {
    sgMail = require("@sendgrid/mail");
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    console.log("✅ SendGrid configured (HTTP API)");
  } catch (e) {
    console.warn("⚠️ SendGrid not installed. Run: npm i @sendgrid/mail");
  }
}

const router = express.Router();

// ------------------ Email Transport Config ------------------
const SEND_FROM = process.env.SENDGRID_FROM || process.env.EMAIL_USER;
// If SendGrid is available, we'll prefer it and SKIP SMTP verification to avoid timeouts on blocked networks.
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Gmail App Password
  },
});

if (!hasSendgrid) {
  // Verify SMTP connection at startup only if relying on SMTP
  transporter
    .verify()
    .then(() => console.log("✅ Nodemailer SMTP connection ready"))
    .catch((err) => console.error("❌ Nodemailer verify failed:", err.message));
} else {
  console.log("ℹ️ Skipping SMTP verify: using SendGrid HTTP API when sending emails.");
}

// ------------------ Helper: Send OTP Email ------------------
const sendOTPEmail = async (email, otp) => {
  const subject = "Your OTP Code";
  const text = `Your OTP code is: ${otp}. It is valid for 10 minutes.`;

  if (hasSendgrid && sgMail) {
    // Use SendGrid HTTP API
    const msg = {
      to: email,
      from: SEND_FROM, // must be a verified sender in SendGrid
      subject,
      text,
    };
    return sgMail.send(msg);
  }

  // Fallback to SMTP (Nodemailer)
  const mailOptions = {
    from: `"Auth System" <${process.env.EMAIL_USER}>`,
    to: email,
    subject,
    text,
  };
  return transporter.sendMail(mailOptions);
};

// ------------------ Signup (Send OTP) ------------------
router.post("/signup", async (req, res) => {
  const { name, countryCode, mobile, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "Email already registered" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    const hashedOtp = await bcrypt.hash(otp, 10);

    await Otp.findOneAndUpdate(
      { email },
      { otp: hashedOtp, expiresAt },
      { upsert: true, new: true }
    );

    await sendOTPEmail(email, otp);
    res.status(200).json({ message: "OTP sent to email. Verify to complete signup." });
  } catch (err) {
    console.error("Signup error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------ Verify OTP & Create User ------------------
router.post("/verify-otp", async (req, res) => {
  const { name, countryCode, mobile, email, password, otp } = req.body;

  try {
    const otpRecord = await Otp.findOne({ email });
    if (!otpRecord) return res.status(400).json({ message: "Invalid OTP" });

    if (otpRecord.expiresAt < new Date())
      return res.status(400).json({ message: "OTP expired" });

    const isOtpMatch = await bcrypt.compare(otp, otpRecord.otp);
    if (!isOtpMatch) return res.status(400).json({ message: "Invalid OTP" });

    const alreadyExists = await User.findOne({ email });
    if (alreadyExists) {
      await Otp.deleteOne({ _id: otpRecord._id });
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, countryCode, mobile, email, password: hashedPassword, authProvider: 'local' });
    await newUser.save();

    await Otp.deleteOne({ _id: otpRecord._id });

    // Generate JWT tokens
    const tokens = generateTokens(newUser);

    res.status(201).json({ 
      message: "Signup successful. Account created.",
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        authProvider: newUser.authProvider
      }
    });
  } catch (err) {
    console.error("Verify OTP error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------ Signin ------------------
router.post("/signin", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid email or password" });

    // Check if user has a password (not OAuth-only account)
    if (!user.password) {
      return res.status(400).json({ message: "Please sign in with Google" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

    // Generate JWT tokens
    const tokens = generateTokens(user);

    res.status(200).json({ 
      message: "SignIn successful",
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        authProvider: user.authProvider,
        profilePicture: user.profilePicture
      }
    });
  } catch (err) {
    console.error("Signin error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------ Forgot Password ------------------
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Email not registered" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    const hashedOtp = await bcrypt.hash(otp, 10);
    await Otp.findOneAndUpdate(
      { email },
      { otp: hashedOtp, expiresAt },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    await sendOTPEmail(email, otp);
    res.status(200).json({ message: "OTP sent to registered email" });
  } catch (err) {
    console.error("Forgot password error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------ Verify Reset OTP (Forgot Password flow) ------------------
router.post("/verify-reset-otp", async (req, res) => {
  const { email, otp } = req.body;

  try {
    const otpRecord = await Otp.findOne({ email });
    if (!otpRecord) return res.status(400).json({ message: "Invalid OTP" });

    if (otpRecord.expiresAt < new Date())
      return res.status(400).json({ message: "OTP expired" });

    const isOtpMatch = await bcrypt.compare(otp, otpRecord.otp);
    if (!isOtpMatch) return res.status(400).json({ message: "Invalid OTP" });

    return res.status(200).json({ message: "OTP verified" });
  } catch (err) {
    console.error("Verify reset OTP error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------ Reset Password (verify OTP again, then update password) ------------------
router.post("/reset-password", async (req, res) => {
  const { email, otp, newPassword } = req.body;

  try {
    // Check user exists
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Email not registered" });

    // Validate OTP again for safety
    const otpRecord = await Otp.findOne({ email });
    if (!otpRecord) return res.status(400).json({ message: "Invalid OTP" });

    if (otpRecord.expiresAt < new Date())
      return res.status(400).json({ message: "OTP expired" });

    const isOtpMatch = await bcrypt.compare(otp, otpRecord.otp);
    if (!isOtpMatch) return res.status(400).json({ message: "Invalid OTP" });

    // Update password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await User.updateOne({ _id: user._id }, { $set: { password: hashedPassword } });

    // Optionally, delete OTP after successful reset to force a new one next time
    await Otp.deleteOne({ _id: otpRecord._id });

    return res.status(200).json({ message: "Password reset successful" });
  } catch (err) {
    console.error("Reset password error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------ Google OAuth Routes ------------------
// Initiate Google OAuth
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Google OAuth callback
router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/signin" }),
  (req, res) => {
    // Successful authentication, generate JWT tokens
    const tokens = generateTokens(req.user);
    const frontendURL = process.env.FRONTEND_URL || "http://localhost:5173";
    
    // Redirect to frontend with tokens
    const userData = {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        profilePicture: req.user.profilePicture,
        authProvider: req.user.authProvider
      }
    };
    
    res.redirect(`${frontendURL}/auth/success?data=${encodeURIComponent(JSON.stringify(userData))}`);
  }
);

// Get current authenticated user (JWT-based)
router.get("/current-user", authenticateToken, (req, res) => {
  res.status(200).json({
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      profilePicture: req.user.profilePicture,
      authProvider: req.user.authProvider,
    },
  });
});

// Refresh token endpoint
router.post("/refresh-token", async (req, res) => {
  try {
    const { refreshToken } = req.body;
    
    if (!refreshToken) {
      return res.status(401).json({ message: "Refresh token required" });
    }

    // Verify refresh token
    const decoded = verifyToken(refreshToken);
    
    // Get user from database
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    // Generate new tokens
    const tokens = generateTokens(user);
    
    res.status(200).json({
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken
    });
  } catch (error) {
    console.error("Refresh token error:", error.message);
    res.status(403).json({ message: "Invalid or expired refresh token" });
  }
});

// Logout
router.post("/logout", (req, res) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({ message: "Logout failed" });
    }
    res.status(200).json({ message: "Logged out successfully" });
  });
});

module.exports = router;
