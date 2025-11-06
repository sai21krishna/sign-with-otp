import React from "react";
import { useNavigate } from "react-router-dom";
import SignUp from "../pages/SignUp";

// Wrapper route component: wires SignUp's internal callbacks to router navigation.
export default function SignUpRoute() {
  const navigate = useNavigate();
  return <SignUp switchToSignIn={() => navigate("/signin")} />;
}
