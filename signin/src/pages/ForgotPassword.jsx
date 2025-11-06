import React, { useEffect, useRef, useState } from "react";
import "../styles/forgot.css";

function ForgotPassword({ switchToSignIn }) {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const hideNewTimer = useRef(null);
  const hideConfirmTimer = useRef(null);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("fp_email");
      if (saved) setEmail(saved);
    } catch {}
  }, []);

  // Auto-hide New Password visibility after 2s
  useEffect(() => {
    if (showNew) {
      if (hideNewTimer.current) clearTimeout(hideNewTimer.current);
      hideNewTimer.current = setTimeout(() => {
        setShowNew(false);
        hideNewTimer.current = null;
      }, 2000);
    }
    return () => {
      if (!showNew && hideNewTimer.current) {
        clearTimeout(hideNewTimer.current);
        hideNewTimer.current = null;
      }
    };
  }, [showNew]);

  // Auto-hide Confirm Password visibility after 2s
  useEffect(() => {
    if (showConfirm) {
      if (hideConfirmTimer.current) clearTimeout(hideConfirmTimer.current);
      hideConfirmTimer.current = setTimeout(() => {
        setShowConfirm(false);
        hideConfirmTimer.current = null;
      }, 2000);
    }
    return () => {
      if (!showConfirm && hideConfirmTimer.current) {
        clearTimeout(hideConfirmTimer.current);
        hideConfirmTimer.current = null;
      }
    };
  }, [showConfirm]);

  const sendOtp = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    if (!email) {
      setError("Please enter your email");
      return;
    }

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        const msg = data.message || "OTP sent to your email.";
        setInfo(msg);
        setOtpSent(true);
        setOtpVerified(false);
        alert(msg);
      } else {
        setError(data.message || "Failed to send OTP");
      }
    } catch (err) {
      console.error(err);
      setError("Server error. Please try again later.");
    }
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    if (!email || !otp) {
      setError("Email and OTP are required");
      return;
    }

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/verify-reset-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();
      if (res.ok) {
        const msg = data.message || "OTP verified. You can now reset your password.";
        setInfo(msg);
        setOtpVerified(true);
        alert(msg);
      } else {
        setError(data.message || "Invalid or expired OTP");
      }
    } catch (err) {
      console.error(err);
      setError("Server error. Please try again later.");
    }
  };

  const resetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    if (!email || !otp || !newPassword) {
      setError("Email, OTP and new password are required");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp, newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        const msg = data.message || "Password reset successful. You can sign in now.";
        setInfo(msg);
        alert(msg);
        // Go back to sign-in after success
        setTimeout(() => switchToSignIn(), 800);
      } else {
        setError(data.message || "Password reset failed");
      }
    } catch (err) {
      console.error(err);
      setError("Server error. Please try again later.");
    }
  };

  return (
    <>
      {!otpSent ? (
        <form onSubmit={sendOtp}>
          <div className="input-group">
            <i className="fa-regular fa-envelope input-icon" aria-hidden="true"></i>
            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {error && <p className="error">{error}</p>}
          {info && <p className="info">{info}</p>}

          <button type="submit" className="btn-primary">
            <i className="fa-solid fa-paper-plane" style={{ marginRight: 8 }}></i>
            Send OTP
          </button>
          <button type="button" className="link-btn" onClick={switchToSignIn}>
            <i className="fa-solid fa-arrow-left" style={{ marginRight: 6 }}></i>
            Back to Sign In
          </button>
        </form>
      ) : (
        <>
          {/* Step 2: Verify OTP */}
          {!otpVerified && (
            <form onSubmit={verifyOtp}>
              <div className="input-group">
                <i className="fa-solid fa-shield-halved input-icon" aria-hidden="true"></i>
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                  required
                />
              </div>
              {error && <p className="error">{error}</p>}
              {info && <p className="info">{info}</p>}
              <button type="submit" className="btn-primary">
                <i className="fa-solid fa-circle-check" style={{ marginRight: 8 }}></i>
                Verify OTP
              </button>
              <button type="button" className="link-btn" onClick={sendOtp}>
                <i className="fa-solid fa-rotate" style={{ marginRight: 6 }}></i>
                Resend OTP
              </button>
              <button type="button" className="link-btn" onClick={switchToSignIn}>
                <i className="fa-solid fa-arrow-left" style={{ marginRight: 6 }}></i>
                Back to Sign In
              </button>
            </form>
          )}

          {/* Step 3: Reset Password (enabled only after verification) */}
          {otpVerified && (
            <form onSubmit={resetPassword}>
              <div className="input-group has-trailing">
                <i className="fa-solid fa-key input-icon" aria-hidden="true"></i>
                <input
                  type={showNew ? "text" : "password"}
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
                <span
                  className="input-trailing"
                  role="button"
                  aria-label={showNew ? "Hide password" : "Show password"}
                  onClick={() => setShowNew((s) => !s)}
                >
                  <i className={showNew ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"}></i>
                </span>
              </div>
              <div className="input-group has-trailing">
                <i className="fa-solid fa-lock input-icon" aria-hidden="true"></i>
                <input
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm New Password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  required
                />
                <span
                  className="input-trailing"
                  role="button"
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                  onClick={() => setShowConfirm((s) => !s)}
                >
                  <i className={showConfirm ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"}></i>
                </span>
              </div>

              {error && <p className="error">{error}</p>}
              {info && <p className="info">{info}</p>}

              <button type="submit" className="btn-primary">
                <i className="fa-solid fa-unlock-keyhole" style={{ marginRight: 8 }}></i>
                Reset Password
              </button>
              <button type="button" className="link-btn" onClick={switchToSignIn}>
                <i className="fa-solid fa-arrow-left" style={{ marginRight: 6 }}></i>
                Back to Sign In
              </button>
            </form>
          )}
        </>
      )}
    </>
  );
}

export default ForgotPassword;
