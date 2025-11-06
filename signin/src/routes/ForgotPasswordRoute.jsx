import React from "react";
import { useNavigate } from "react-router-dom";
import ForgotPassword from "../pages/ForgotPassword";

// Wrapper route component: wires ForgotPassword's internal callbacks to router navigation.
export default function ForgotPasswordRoute() {
  const navigate = useNavigate();
  return <ForgotPassword switchToSignIn={() => navigate("/signin")} />;
}
