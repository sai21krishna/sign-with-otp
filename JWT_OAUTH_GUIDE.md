# JWT Token & Google OAuth Authentication Guide

This guide explains the JWT token authentication and Google OAuth integration implemented in your application.

## 🎯 Overview

Your application now supports:
- **JWT Token Authentication** - Secure, stateless authentication using access and refresh tokens
- **Google OAuth 2.0** - Sign in with Google using OAuth
- **Dual Authentication** - Both traditional email/password and Google OAuth

## 🔑 JWT Token System

### How It Works

1. **Access Token** (7 days validity)
   - Used for authenticating API requests
   - Sent in Authorization header: `Bearer <token>`
   - Short-lived for security

2. **Refresh Token** (30 days validity)
   - Used to get new access tokens when they expire
   - Stored securely in localStorage
   - Longer-lived for better UX

### Token Structure

```javascript
{
  id: "user_id",
  email: "user@example.com",
  name: "User Name",
  authProvider: "local" | "google"
}
```

## 🚀 Backend Implementation

### Files Created

1. **`backend/utils/jwt.js`** - JWT utility functions
   - `generateAccessToken()` - Create access token
   - `generateRefreshToken()` - Create refresh token
   - `generateTokens()` - Create both tokens
   - `verifyToken()` - Verify token validity

2. **`backend/middleware/auth.js`** - Authentication middleware
   - `authenticateToken()` - Protect routes requiring authentication
   - `optionalAuth()` - Optional authentication for public routes

### Updated Routes

#### POST `/api/auth/signin`
**Response:**
```json
{
  "message": "SignIn successful",
  "accessToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc...",
  "user": {
    "id": "123",
    "name": "John Doe",
    "email": "john@example.com",
    "authProvider": "local"
  }
}
```

#### POST `/api/auth/verify-otp` (Signup completion)
**Response:**
```json
{
  "message": "Signup successful. Account created.",
  "accessToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc...",
  "user": {
    "id": "123",
    "name": "John Doe",
    "email": "john@example.com",
    "authProvider": "local"
  }
}
```

#### GET `/api/auth/google/callback` (Google OAuth)
**Redirects to:**
```
http://localhost:5173/auth/success?data={encodedAuthData}
```

**Auth Data Structure:**
```json
{
  "accessToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc...",
  "user": {
    "id": "123",
    "name": "John Doe",
    "email": "john@example.com",
    "profilePicture": "https://...",
    "authProvider": "google"
  }
}
```

#### POST `/api/auth/refresh-token`
**Request:**
```json
{
  "refreshToken": "eyJhbGc..."
}
```

**Response:**
```json
{
  "accessToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc..."
}
```

#### GET `/api/auth/current-user` (Protected)
**Headers:**
```
Authorization: Bearer <accessToken>
```

**Response:**
```json
{
  "user": {
    "id": "123",
    "name": "John Doe",
    "email": "john@example.com",
    "profilePicture": "https://...",
    "authProvider": "google"
  }
}
```

## 🎨 Frontend Implementation

### Files Created

1. **`signin/src/utils/auth.js`** - Authentication utilities
   - `setAuthTokens()` - Store tokens in localStorage
   - `getAccessToken()` - Retrieve access token
   - `getRefreshToken()` - Retrieve refresh token
   - `getUser()` - Get user data
   - `isAuthenticated()` - Check if user is logged in
   - `clearAuth()` - Clear all auth data
   - `authenticatedFetch()` - Make authenticated API calls with auto-refresh
   - `logout()` - Logout user

### Updated Components

1. **`SignIn.jsx`** - Now stores JWT tokens after successful login
2. **`SignUp.jsx`** - Stores JWT tokens after OTP verification
3. **`AuthSuccess.jsx`** - Handles Google OAuth callback with JWT tokens

### Using Authentication in Your App

#### Check if User is Authenticated
```javascript
import { isAuthenticated, getUser } from '../utils/auth';

function MyComponent() {
  const isLoggedIn = isAuthenticated();
  const user = getUser();
  
  return (
    <div>
      {isLoggedIn ? (
        <p>Welcome, {user.name}!</p>
      ) : (
        <p>Please sign in</p>
      )}
    </div>
  );
}
```

#### Make Authenticated API Calls
```javascript
import { authenticatedFetch } from '../utils/auth';

async function fetchUserData() {
  try {
    const response = await authenticatedFetch(
      `${import.meta.env.VITE_API_URL}/api/user/profile`,
      {
        method: 'GET',
      }
    );
    
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error:', error);
  }
}
```

#### Logout User
```javascript
import { logout } from '../utils/auth';

function LogoutButton() {
  return (
    <button onClick={() => logout()}>
      Logout
    </button>
  );
}
```

## 🔐 Environment Variables

Add these to your `backend/.env` file:

```env
# JWT Configuration
JWT_SECRET=your-jwt-secret-change-this-in-production
JWT_EXPIRES_IN=7d
JWT_REFRESH_EXPIRES_IN=30d

# Google OAuth (already configured)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
```

### Generate a Strong JWT Secret

Run this command to generate a secure secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## 🔄 Authentication Flow

### Local Authentication (Email/Password)

1. User enters email and password
2. Backend validates credentials
3. Backend generates JWT tokens
4. Frontend stores tokens in localStorage
5. Frontend redirects to home page
6. Subsequent requests include access token in Authorization header

### Google OAuth Flow

1. User clicks "Continue with Google"
2. Frontend redirects to `/api/auth/google`
3. Backend redirects to Google OAuth page
4. User authenticates with Google
5. Google redirects to `/api/auth/google/callback`
6. Backend generates JWT tokens
7. Backend redirects to frontend with tokens
8. Frontend stores tokens and redirects to home

### Token Refresh Flow

1. Frontend makes API request with access token
2. If token expired (401/403 response):
   - Frontend automatically calls `/api/auth/refresh-token`
   - Backend validates refresh token
   - Backend generates new tokens
   - Frontend stores new tokens
   - Frontend retries original request
3. If refresh fails, user is logged out

## 🛡️ Security Features

1. **Stateless Authentication** - No server-side session storage needed
2. **Token Expiration** - Access tokens expire after 7 days
3. **Automatic Refresh** - Seamless token renewal without user interaction
4. **Secure Storage** - Tokens stored in localStorage (consider httpOnly cookies for production)
5. **Password Validation** - OAuth users can't use password login
6. **CORS Protection** - Configured CORS for frontend domain

## 🚀 Testing the Implementation

### Test Local Authentication

1. Start backend: `cd backend && npm start`
2. Start frontend: `cd signin && npm run dev`
3. Go to sign-in page
4. Enter email and password
5. Check browser console for stored tokens
6. Check localStorage in DevTools

### Test Google OAuth

1. Ensure Google OAuth credentials are configured
2. Click "Continue with Google" button
3. Authenticate with Google
4. Verify redirect to home page
5. Check localStorage for tokens

### Test Token Refresh

1. Sign in to get tokens
2. Wait for access token to expire (or manually expire it)
3. Make an authenticated API call
4. Verify automatic token refresh in Network tab

## 📝 Protected Route Example

Create a protected route in your backend:

```javascript
const { authenticateToken } = require('../middleware/auth');

// Protected route
router.get('/api/user/profile', authenticateToken, async (req, res) => {
  // req.user is available here
  res.json({
    user: req.user
  });
});
```

## 🔧 Troubleshooting

### "Invalid or expired token" error
- Check if JWT_SECRET is set correctly
- Verify token hasn't expired
- Ensure Authorization header format: `Bearer <token>`

### Google OAuth not working
- Verify GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET
- Check authorized redirect URIs in Google Console
- Ensure callback URL matches exactly

### Tokens not persisting
- Check localStorage in browser DevTools
- Verify setAuthTokens() is called after login
- Check for browser localStorage restrictions

## 🎯 Next Steps

1. **Add Protected Routes** - Use `authenticateToken` middleware
2. **Implement Logout** - Clear tokens and redirect
3. **Add User Profile Page** - Display authenticated user data
4. **Consider httpOnly Cookies** - More secure than localStorage for production
5. **Add Token Blacklist** - For logout functionality
6. **Implement Remember Me** - Longer refresh token expiry

## 📚 Additional Resources

- [JWT.io](https://jwt.io/) - JWT debugger and documentation
- [Google OAuth 2.0](https://developers.google.com/identity/protocols/oauth2)
- [Passport.js Documentation](http://www.passportjs.org/)
