# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### Issue: "It's not working"

Let's diagnose the specific problem:

## ✅ Step 1: Check Servers Are Running

### Backend Server
```bash
cd backend
npm start
```

**Expected output:**
```
✅ MongoDB connected successfully
🚀 Server running on: http://192.168.160.221:5000
```

### Frontend Server
```bash
cd signin
npm run dev
```

**Expected output:**
```
ROLLDOWN-VITE v7.1.12 ready in XXXms
➜ Local: http://localhost:5173/
```

---

## ✅ Step 2: Test Backend Endpoints

### Test 1: Server Health Check
Open browser and go to: `http://localhost:5000/`

**Expected:** "🚀 Backend server is running successfully on local network!"

### Test 2: Test Sign In Endpoint (with existing user)
Open browser console (F12) and run:

```javascript
fetch('http://localhost:5000/api/auth/signin', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'your-email@example.com',
    password: 'your-password'
  })
})
.then(res => res.json())
.then(data => console.log('Response:', data))
.catch(err => console.error('Error:', err));
```

**Expected successful response:**
```json
{
  "message": "SignIn successful",
  "accessToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc...",
  "user": {
    "id": "...",
    "name": "...",
    "email": "...",
    "authProvider": "local"
  }
}
```

---

## ✅ Step 3: Check Frontend Integration

### Test localStorage After Sign In

1. Go to sign-in page: `http://localhost:5173/`
2. Sign in with valid credentials
3. Open DevTools (F12) → Application → Local Storage
4. Check for these keys:
   - `accessToken`
   - `refreshToken`
   - `user`

### Test Google OAuth

1. Click "Continue with Google" button
2. Should redirect to Google login
3. After authentication, should redirect back to your app
4. Check localStorage for tokens

---

## 🐛 Common Problems

### Problem 1: "Cannot find module '../utils/jwt'"

**Solution:** Make sure the files were created:
```bash
# Check if files exist
ls backend/utils/jwt.js
ls backend/middleware/auth.js
ls signin/src/utils/auth.js
```

If missing, the files need to be created again.

---

### Problem 2: "Invalid or expired token"

**Causes:**
- JWT_SECRET not set in `.env`
- Token expired
- Wrong token format

**Solution:**
1. Check `backend/.env` has:
   ```env
   JWT_SECRET=your-jwt-secret-here
   JWT_EXPIRES_IN=7d
   JWT_REFRESH_EXPIRES_IN=30d
   ```

2. Restart backend server:
   ```bash
   cd backend
   npm start
   ```

---

### Problem 3: Google OAuth Not Working

**Symptoms:**
- Redirect URI mismatch error
- "Access blocked" error

**Solution:**
1. Check Google Console settings:
   - Authorized JavaScript origins: `http://localhost:5173`
   - Authorized redirect URIs: `http://localhost:5000/api/auth/google/callback`

2. Check `.env` file:
   ```env
   GOOGLE_CLIENT_ID=your-client-id
   GOOGLE_CLIENT_SECRET=your-client-secret
   GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
   ```

---

### Problem 4: Tokens Not Storing in Frontend

**Symptoms:**
- Sign in successful but no tokens in localStorage
- Page doesn't redirect after login

**Solution:**

1. Check browser console for errors (F12)

2. Verify `signin/src/utils/auth.js` exists

3. Check if SignIn.jsx imports auth utils:
   ```javascript
   import { setAuthTokens } from "../utils/auth";
   ```

4. Clear browser cache and try again

---

### Problem 5: CORS Errors

**Symptoms:**
- "Access to fetch blocked by CORS policy"
- Network errors in console

**Solution:**

1. Check `backend/server.js` CORS config:
   ```javascript
   app.use(cors({
     origin: [
       process.env.FRONTEND_URL || "http://localhost:5173",
       // ... other origins
     ],
     credentials: true,
   }));
   ```

2. Check `.env` files:
   - Backend: `FRONTEND_URL=http://localhost:5173`
   - Frontend: `VITE_API_URL=http://localhost:5000`

---

### Problem 6: "User not found" After Token Refresh

**Cause:** User ID in token doesn't match database

**Solution:**
1. Clear localStorage
2. Sign in again
3. Check MongoDB for user records

---

## 🧪 Manual Testing Steps

### Test Complete Flow

1. **Sign Up New User:**
   ```
   - Go to sign-up page
   - Fill in details
   - Verify OTP
   - Check if tokens are stored
   - Check if redirected to home
   ```

2. **Sign In Existing User:**
   ```
   - Go to sign-in page
   - Enter credentials
   - Check if tokens are stored
   - Check if redirected to home
   ```

3. **Google OAuth:**
   ```
   - Click "Continue with Google"
   - Authenticate with Google
   - Check if tokens are stored
   - Check if redirected to home
   ```

4. **Protected Route:**
   ```javascript
   // In browser console
   fetch('http://localhost:5000/api/auth/current-user', {
     headers: {
       'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
     }
   })
   .then(res => res.json())
   .then(data => console.log(data));
   ```

---

## 📋 Debugging Checklist

- [ ] Backend server is running on port 5000
- [ ] Frontend server is running on port 5173
- [ ] MongoDB is connected
- [ ] `.env` files are configured correctly
- [ ] JWT_SECRET is set
- [ ] Google OAuth credentials are set (if using Google login)
- [ ] Browser console shows no errors
- [ ] Network tab shows successful API calls
- [ ] localStorage contains tokens after login

---

## 🔍 Check Backend Logs

Look for these in backend console:

**Good signs:**
```
✅ MongoDB connected successfully
✅ SendGrid configured (HTTP API) [if using SendGrid]
✅ Nodemailer SMTP connection ready [if using SMTP]
🚀 Server running on: http://...
```

**Bad signs:**
```
❌ MongoDB connection error
❌ Error: GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET must be set
Error: Cannot find module '../utils/jwt'
```

---

## 🆘 Still Not Working?

### Get Detailed Error Information

1. **Check Backend Console** - Look for error messages

2. **Check Browser Console (F12)** - Look for JavaScript errors

3. **Check Network Tab (F12)** - Look at API request/response

4. **Test Individual Endpoints:**

```javascript
// Test health
fetch('http://localhost:5000/').then(r => r.text()).then(console.log);

// Test signin (replace with real credentials)
fetch('http://localhost:5000/api/auth/signin', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'test@test.com', password: 'Test123!' })
})
.then(r => r.json())
.then(console.log)
.catch(console.error);
```

---

## 📞 What to Report

If you need help, provide:

1. **Exact error message** from console
2. **What you were trying to do** (sign in, sign up, Google OAuth)
3. **Backend console output**
4. **Browser console errors**
5. **Network tab screenshot** (if API call failing)

---

## 🔄 Quick Reset

If everything is broken, try this:

```bash
# Stop all servers
# Ctrl+C in both terminal windows

# Backend
cd backend
rm -rf node_modules
npm install
npm start

# Frontend (in new terminal)
cd signin
rm -rf node_modules
npm install
npm run dev

# Clear browser data
# F12 → Application → Clear storage → Clear site data
```
