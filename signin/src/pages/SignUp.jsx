import React, { useEffect, useMemo, useRef, useState } from "react";
import "../styles/signup.css";
import { setAuthTokens } from "../utils/auth";

// Password strength analysis helper matching the shown requirements
function analyzePassword(pwd = "") {
  const len = pwd.length >= 8;
  const lower = /[a-z]/.test(pwd);
  const upper = /[A-Z]/.test(pwd);
  const number = /\d/.test(pwd);
  const special = /[^A-Za-z0-9]/.test(pwd);
  const categories = [lower, upper, number, special].filter(Boolean).length;
  // No more than 2 identical characters in a row
  const noTripleRepeat = !/(.)\1\1/.test(pwd);
  const threeOfFour = categories >= 3;
  const passes = len && threeOfFour && noTripleRepeat;

  let score = 0;
  if (len) score += 1;
  if (threeOfFour) score += 1;
  if (noTripleRepeat) score += 1;
  if (pwd.length >= 12 && categories >= 3) score += 1; // bonus for longer

  const label = score <= 1 ? "weak" : score === 2 ? "medium" : "strong";
  return { len, lower, upper, number, special, categories, noTripleRepeat, threeOfFour, passes, score, label };
}

function SignUp({ switchToSignIn }) {
  const [form, setForm] = useState({
    name: "",
    countryCode: "+91", // default India
    mobile: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const hidePwdTimer = useRef(null);
  const hideConfirmTimer = useRef(null);
  const [pwdFocused, setPwdFocused] = useState(false);
  const ccRef = useRef(null); // country code select ref

  const blurCountryCode = () => {
    try { ccRef.current && ccRef.current.blur(); } catch {}
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Auto-hide main password after 2 seconds when shown
  useEffect(() => {
    if (showPassword) {
      if (hidePwdTimer.current) clearTimeout(hidePwdTimer.current);
      hidePwdTimer.current = setTimeout(() => {
        setShowPassword(false);
        hidePwdTimer.current = null;
      }, 2000);
    }
    return () => {
      if (!showPassword && hidePwdTimer.current) {
        clearTimeout(hidePwdTimer.current);
        hidePwdTimer.current = null;
      }
    };
  }, [showPassword]);

  // Auto-hide confirm password after 2 seconds when shown
  useEffect(() => {
    if (showConfirmPassword) {
      if (hideConfirmTimer.current) clearTimeout(hideConfirmTimer.current);
      hideConfirmTimer.current = setTimeout(() => {
        setShowConfirmPassword(false);
        hideConfirmTimer.current = null;
      }, 2000);
    }
    return () => {
      if (!showConfirmPassword && hideConfirmTimer.current) {
        clearTimeout(hideConfirmTimer.current);
        hideConfirmTimer.current = null;
      }
    };
  }, [showConfirmPassword]);

  const handleSignUp = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    console.log("Sign up button clicked!");
    console.log("Form data:", form);
    console.log("API URL:", import.meta.env.VITE_API_URL);

    // Password strength check (length, categories, repetition)
    const pwdStatus = analyzePassword(form.password);
    if (!pwdStatus.passes) {
      setError(
        "Please meet the password requirements: 8+ chars, at least 3 of lower/upper/number/special, and no more than 2 identical characters in a row."
      );
      return;
    }

    // Password match check
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setError("");

    try {
      setLoading(true);
      // Send data to backend API
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
      console.log("Sending request to:", `${apiUrl}/api/auth/signup`);
      const response = await fetch(`${apiUrl}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          countryCode: form.countryCode,
          mobile: form.mobile,
          email: form.email,
          password: form.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // OTP sent, prompt for OTP input
        alert(data.message);
        setOtpSent(true);
      } else {
        // Show error from backend
        setError(data.message || "Signup failed!");
      }
    } catch (err) {
      console.error("Signup error:", err);
      setError("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!otp) {
      setError("Please enter the OTP sent to your email.");
      return;
    }
    setError("");
    try {
      setLoading(true);
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const response = await fetch(`${apiUrl}/api/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          countryCode: form.countryCode,
          mobile: form.mobile,
          email: form.email,
          password: form.password,
          otp,
        }),
      });
      const data = await response.json();
      if (response.ok) {
        // Store JWT tokens and user data
        setAuthTokens(data.accessToken, data.refreshToken, data.user);
        
        alert(data.message + " You are now signed in!");
        
        // Redirect to home page
        window.location.href = '/';
      } else {
        setError(data.message || "OTP verification failed!");
      }
    } catch (err) {
      console.error("Verify OTP error:", err);
      setError("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!otpSent ? (
        <form onSubmit={handleSignUp}>
        <div className="input-group">
          <i className="fa-solid fa-user fa-fw input-icon" aria-hidden="true"></i>
          <input
            type="text"
            name="name"
            placeholder="Name"
            required
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="mobile-input">
          <select
            name="countryCode"
            value={form.countryCode}
            onChange={handleChange}
            required
            className="country-code"
            ref={ccRef}
          >
            <option value="+91">🇮🇳 India (+91)</option>
            <option value="+1">🇺🇸 USA (+1)</option>
            <option value="+44">🇬🇧 UK (+44)</option>
            <option value="+61">🇦🇺 Australia (+61)</option>
            <option value="+81">🇯🇵 Japan (+81)</option>
            <option value="+49">🇩🇪 Germany (+49)</option>
            <option value="+33">🇫🇷 France (+33)</option>
            <option value="+39">🇮🇹 Italy (+39)</option>
            <option value="+86">🇨🇳 China (+86)</option>
            <option value="+971">🇦🇪 UAE (+971)</option>
            <option value="+92">🇵🇰 Pakistan (+92)</option>
            <option value="+880">🇧🇩 Bangladesh (+880)</option>
            <option value="+94">🇱🇰 Sri Lanka (+94)</option>
            <option value="+7">🇷🇺 Russia (+7)</option>
            <option value="+55">🇧🇷 Brazil (+55)</option>
            <option value="+27">🇿🇦 South Africa (+27)</option>
            <option value="+62">🇮🇩 Indonesia (+62)</option>
            <option value="+34">🇪🇸 Spain (+34)</option>
            <option value="+52">🇲🇽 Mexico (+52)</option>
            <option value="+60">🇲🇾 Malaysia (+60)</option>
          </select>

          <div className="input-group" style={{ flex: 1 }}>
            <i className="fa-solid fa-phone fa-fw input-icon" aria-hidden="true"></i>
            <input
              type="tel"
              name="mobile"
              placeholder="Mobile Number"
              required
              value={form.mobile}
              onChange={handleChange}
              onFocus={blurCountryCode}
              className="mobile-number"
            />
          </div>
        </div>

        <div className="input-group">
          <i className="fa-solid fa-envelope fa-fw input-icon" aria-hidden="true"></i>
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={handleChange}
            onFocus={blurCountryCode}
          />
        </div>

        <div className="input-group has-trailing">
          <i className="fa-solid fa-lock fa-fw input-icon" aria-hidden="true"></i>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password (min 8 chars)"
            required
            value={form.password}
            onChange={handleChange}
            onFocus={() => setPwdFocused(true)}
            onBlur={() => { setPwdFocused(false); }}
            onFocusCapture={blurCountryCode}
          />
          <span
            className="input-trailing"
            role="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((s) => !s)}
          >
            <i className={showPassword ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"}></i>
          </span>
        </div>

        {/* Password strength meter and checklist (only show when focused or typing) */}
        {(() => {
          if (!pwdFocused && !form.password) return null;
          const status = analyzePassword(form.password);
          const percent = Math.min(100, (status.score / 4) * 100);
          const color = status.label === "weak" ? "#ef4444" : status.label === "medium" ? "#f59e0b" : "#16a34a";
          return (
            <div className="pwd-strength-block">
              <div className="pwd-meter">
                <div className="pwd-meter-bar">
                  <div className="pwd-meter-fill" style={{ width: `${percent}%`, background: color }} />
                </div>
                <div className="pwd-meter-label">{form.password ? status.label : ""}</div>
              </div>
              <ul className="pwd-checklist">
                <li className={status.len ? "ok" : ""}>
                  <i className="fa-solid fa-check icon" aria-hidden="true"></i>
                  At least 8 characters
                </li>
                <li className={status.threeOfFour ? "ok" : ""}>
                  <i className="fa-solid fa-check icon" aria-hidden="true"></i>
                  At least 3 of the following: lower (a-z), upper (A-Z), numbers (0-9), special characters (e.g. !@#$)
                </li>
                <li className={status.noTripleRepeat ? "ok" : ""}>
                  <i className="fa-solid fa-check icon" aria-hidden="true"></i>
                  No more than 2 identical characters in a row
                </li>
              </ul>
            </div>
          );
        })()}

        <div className="input-group has-trailing">
          <i className="fa-solid fa-lock fa-fw input-icon" aria-hidden="true"></i>
          <input
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            placeholder="Confirm Password"
            required
            value={form.confirmPassword}
            onChange={handleChange}
            onFocus={blurCountryCode}
          />
          <span
            className="input-trailing"
            role="button"
            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
            onClick={() => setShowConfirmPassword((s) => !s)}
          >
            <i className={showConfirmPassword ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"}></i>
          </span>
        </div>
        {form.confirmPassword && (
          <div className="info" style={{ marginTop: 6, display: form.password === form.confirmPassword ? "block" : "none" }}>
            Passwords match
          </div>
        )}

        {error && <p className="error">{error}</p>}

        <label className="checkbox">
          <input
            type="checkbox"
            checked={agree}
            onChange={() => setAgree(!agree)}
          />
          I agree to the terms and conditions.
        </label>

        <button
          type="submit"
          className="btn-primary"
          disabled={
            !agree || !analyzePassword(form.password).passes || form.password !== form.confirmPassword
          }
        >
          <i className="fa-solid fa-user-plus fa-fw" style={{ marginRight: 8 }}></i>
          {loading ? "Sending OTP..." : "Sign Up"}
        </button>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', margin: '20px 0' }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: '#ddd' }}></div>
          <span style={{ padding: '0 10px', color: '#666', fontSize: '14px' }}>OR</span>
          <div style={{ flex: 1, height: '1px', backgroundColor: '#ddd' }}></div>
        </div>

        {/* Google Sign Up Button */}
        <button 
          type="button" 
          className="btn-google" 
          onClick={() => {
            setGoogleLoading(true);
            const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
            window.location.href = `${apiUrl}/api/auth/google`;
          }}
          disabled={googleLoading}
          title="Sign up with Google"
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#fff',
            border: '1px solid #ddd',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: googleLoading ? 'not-allowed' : 'pointer',
            fontSize: '16px',
            fontWeight: '500',
            transition: 'all 0.3s ease',
            opacity: googleLoading ? 0.6 : 1,
          }}
          onMouseOver={(e) => !googleLoading && (e.currentTarget.style.backgroundColor = '#f8f8f8')}
          onMouseOut={(e) => !googleLoading && (e.currentTarget.style.backgroundColor = '#fff')}
        >
          {googleLoading ? (
            <>
              <i className="fa-solid fa-spinner fa-spin" style={{ marginRight: '12px' }}></i>
              Redirecting to Google...
            </>
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 18 18" style={{ marginRight: '12px' }} aria-label="Google logo">
                <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"/>
                <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z"/>
                <path fill="#FBBC05" d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707s.102-1.167.282-1.707V4.961H.957C.347 6.175 0 7.55 0 9s.348 2.825.957 4.039l3.007-2.332z"/>
                <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z"/>
              </svg>
              <span>Sign up with Google</span>
            </>
          )}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp}>
          <p>An OTP has been sent to <strong>{form.email}</strong>. Enter it below to create your account.</p>
          <div className="input-group">
            <i className="fa-solid fa-shield-halved fa-fw input-icon" aria-hidden="true"></i>
            <input
              type="text"
              name="otp"
              placeholder="Enter 6-digit OTP"
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength={6}
            />
          </div>

          {error && <p className="error">{error}</p>}

          <button type="submit" className="btn-primary" disabled={loading}>
            <i className="fa-solid fa-circle-check fa-fw" style={{ marginRight: 8 }}></i>
            {loading ? "Verifying..." : "Verify OTP"}
          </button>

          <p>
            Entered the wrong email? <button type="button" className="link-btn" onClick={() => setOtpSent(false)}>Go back</button>
          </p>

          <p>
            Already have an account?{" "}
            <button type="button" className="link-btn" onClick={switchToSignIn}>
              Sign in
            </button>
          </p>
        </form>
      )}

      {!otpSent && (
        <p>
          Already have an account?{" "}
          <button type="button" className="link-btn" onClick={switchToSignIn}>
            Sign in
          </button>
        </p>
      )}
    </>
  );
}

export default SignUp;
