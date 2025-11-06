import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { setAuthTokens } from "../utils/auth";

function AuthSuccess() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const dataParam = searchParams.get("data");
    
    if (dataParam) {
      try {
        const authData = JSON.parse(decodeURIComponent(dataParam));
        
        // Store JWT tokens and user data
        setAuthTokens(authData.accessToken, authData.refreshToken, authData.user);
        
        alert(`Welcome ${authData.user.name}! You have successfully signed in with Google.`);
        
        // Redirect to home page
        navigate("/");
      } catch (error) {
        console.error("Error parsing authentication data:", error);
        alert("Authentication successful, but there was an error processing user data.");
        navigate("/");
      }
    } else {
      alert("Authentication failed. Please try again.");
      navigate("/");
    }
  }, [searchParams, navigate]);

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      flexDirection: 'column',
      gap: '20px'
    }}>
      <div style={{ fontSize: '24px', fontWeight: 'bold' }}>Processing authentication...</div>
      <div className="spinner" style={{
        border: '4px solid #f3f3f3',
        borderTop: '4px solid #3498db',
        borderRadius: '50%',
        width: '40px',
        height: '40px',
        animation: 'spin 1s linear infinite'
      }}></div>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default AuthSuccess;
