import React from "react";
import { useNavigate } from "react-router-dom";
import SignIn from "../pages/SignIn";

// Wrapper route component: wires SignIn's internal callbacks to router navigation.
export default function SignInRoute() {
  const navigate = useNavigate();
  return (
    <SignIn
      switchToSignUp={() => navigate("/signup")}
      switchToForgotPassword={() => navigate("/forgot-password")}
    />
  );
}
