import React, { useEffect, useRef, useState } from "react";
import "../styles/signin.css";
import { setAuthTokens } from "../utils/auth";

function SignIn({ switchToSignUp, switchToForgotPassword }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const hideTimer = useRef(null);
  const [error, setError] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);

  // Handle Sign In
  const handleSignIn = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/signin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Store JWT tokens and user data
        setAuthTokens(data.accessToken, data.refreshToken, data.user);
        
        alert(`Sign In successful. Welcome ${data.user.name}!`);
        
        // Redirect to home page
        window.location.href = '/';
      } else {
        setError(data.message || "Sign In failed!");
      }
    } catch (err) {
      console.error(err);
      setError("Server error. Please try again later.");
    }
  };

  // Auto-hide password after 5 seconds when shown
  useEffect(() => {
    if (showPassword) {
      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
      }
      hideTimer.current = setTimeout(() => {
        setShowPassword(false);
        hideTimer.current = null;
      }, 2000);
    }
    return () => {
      if (hideTimer.current && !showPassword) {
        clearTimeout(hideTimer.current);
        hideTimer.current = null;
      }
    };
  }, [showPassword]);

  // Handle Forgot Password: navigate to dedicated page
  const handleForgotPassword = async () => {
    if (!email) {
      alert("Please enter your email to reset password.");
      return;
    }
    // Persist email for prefill on Forgot page
    try { localStorage.setItem("fp_email", email); } catch {}
    // Navigate; Forgot page will handle sending OTP
    switchToForgotPassword();
  };

  // Handle Google Sign In
  const handleGoogleSignIn = () => {
    setGoogleLoading(true);
    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
    window.location.href = `${apiUrl}/api/auth/google`;
  };

  return (
    <>
      <form onSubmit={handleSignIn}>
        <div className="input-group">
          <i className="fa-solid fa-envelope input-icon" aria-hidden="true"></i>
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group has-trailing">
          <i className="fa-solid fa-lock input-icon" aria-hidden="true"></i>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
        {/* Forgot Password Link */}
        <p className="forgot-password" onClick={handleForgotPassword}>
          Forgot Password?
        </p>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn-primary">
          <i className="fa-solid fa-right-to-bracket" style={{ marginRight: 8 }}></i>
          Sign In
        </button>
      </form>

      {/* Divider */}
      <div style={{ display: 'flex', alignItems: 'center', margin: '20px 0' }}>
        <div style={{ flex: 1, height: '1px', backgroundColor: '#ddd' }}></div>
        <span style={{ padding: '0 10px', color: '#666', fontSize: '14px' }}>OR</span>
        <div style={{ flex: 1, height: '1px', backgroundColor: '#ddd' }}></div>
      </div>

      {/* Google Sign In Button */}
      <button 
        type="button" 
        className="btn-google" 
        onClick={handleGoogleSignIn}
        disabled={googleLoading}
        title="Sign in with Google"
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
            <span>Sign in with Google</span>
          </>
        )}
      </button>

      <p>
        Don&apos;t have an account?{" "}
        <button className="link-btn" type="button" onClick={switchToSignUp}>
          Sign up
        </button>
      </p>
    </>
  );
}

export default SignIn;
