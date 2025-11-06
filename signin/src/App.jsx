import React from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import ForgotPassword from "./pages/ForgotPassword";
import AuthSuccess from "./pages/AuthSuccess";
import Home from "./pages/Home";
import SAC from "./pages/SAC";
import IEDC from "./pages/IEDC";
import NCC from "./pages/NCC";
import ECell from "./pages/ECell";
import About from "./pages/About";

// Global styles are now imported in main.jsx via ./styles/globals.css
function App() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Check if we're on an auth page
  const isAuthPage = ["/signin", "/signup", "/forgot-password", "/auth/success"].includes(location.pathname);
  
  // Handle auth success page separately
  if (location.pathname === "/auth/success") {
    return <AuthSuccess />;
  }

  // If not on auth page, render the routes
  if (!isAuthPage) {
    return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sac" element={<SAC />} />
        <Route path="/iedc" element={<IEDC />} />
        <Route path="/ncc" element={<NCC />} />
        <Route path="/ecell" element={<ECell />} />
        <Route path="/about" element={<About />} />
      </Routes>
    );
  }

  // Auth pages logic
  const path = location.pathname || "/";
  const view = path.includes("forgot-password")
    ? "forgot"
    : path.includes("signup")
    ? "signup"
    : "signin";

  return (
    <div className="app-container">
      <div className="form-container auth-fixed">
        <h2>Welcome to Our App 👏</h2>
        {view !== "forgot" && (
          <div className="tabs" role="tablist" aria-label="Auth tabs">
            <button
              className={`tab ${view === "signin" ? "active" : ""}`}
              role="tab"
              aria-selected={view === "signin"}
              onClick={() => navigate("/signin")}
            >
              Login
            </button>
            <button
              className={`tab ${view === "signup" ? "active" : ""}`}
              role="tab"
              aria-selected={view === "signup"}
              onClick={() => navigate("/signup")}
            >
              Signup
            </button>
          </div>
        )}
        {view === "signin" && (
          <SignIn
            switchToSignUp={() => navigate("/signup")}
            switchToForgotPassword={() => navigate("/forgot-password")}
          />
        )}
        {view === "signup" && (
          <SignUp switchToSignIn={() => navigate("/signin")} />
        )}
        {view === "forgot" && (
          <ForgotPassword switchToSignIn={() => navigate("/signin")} />
        )}
      </div>
    </div>
  );
}

export default App;
