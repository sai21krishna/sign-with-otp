# Google Authentication Setup Guide

This guide will help you set up Google OAuth authentication for your application.

## Prerequisites

- A Google account
- Your application running locally or deployed

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click on the project dropdown at the top
3. Click "New Project"
4. Enter a project name (e.g., "Sign In App")
5. Click "Create"

## Step 2: Enable Google+ API

1. In your project, go to "APIs & Services" > "Library"
2. Search for "Google+ API"
3. Click on it and press "Enable"

## Step 3: Create OAuth 2.0 Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth client ID"
3. If prompted, configure the OAuth consent screen:
   - Choose "External" user type
   - Fill in the required fields:
     - App name: Your app name
     - User support email: Your email
     - Developer contact email: Your email
   - Click "Save and Continue"
   - Skip the "Scopes" section (click "Save and Continue")
   - Add test users if needed (your email)
   - Click "Save and Continue"

4. Back to creating OAuth client ID:
   - Application type: "Web application"
   - Name: "Sign In App Web Client"
   - Authorized JavaScript origins:
     - `http://localhost:5173` (your frontend URL)
     - Add your production URL when deploying
   - Authorized redirect URIs:
     - `http://localhost:5000/api/auth/google/callback`
     - Add your production callback URL when deploying
   - Click "Create"

5. Copy the **Client ID** and **Client Secret** that appear

## Step 4: Configure Your Backend

1. Open your backend `.env` file (create one from `.env.example` if needed)
2. Add the following variables:

```env
GOOGLE_CLIENT_ID=your-client-id-here
GOOGLE_CLIENT_SECRET=your-client-secret-here
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
SESSION_SECRET=generate-a-random-secret-key
FRONTEND_URL=http://localhost:5173
```

3. For `SESSION_SECRET`, generate a random string. You can use:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

## Step 5: Test the Integration

1. Start your backend server:
   ```bash
   cd backend
   npm start
   ```

2. Start your frontend:
   ```bash
   cd signin
   npm run dev
   ```

3. Navigate to the sign-in page
4. Click "Continue with Google"
5. You should be redirected to Google's login page
6. After successful authentication, you'll be redirected back to your app

## How It Works

### Backend Flow

1. User clicks "Continue with Google" button
2. Frontend redirects to `/api/auth/google`
3. Passport.js redirects to Google's OAuth page
4. User authenticates with Google
5. Google redirects back to `/api/auth/google/callback`
6. Passport.js verifies the authentication
7. User data is saved to MongoDB
8. User is redirected to frontend with success message

### User Model

The User model has been updated to support both local and Google authentication:

- `googleId`: Stores the Google user ID
- `profilePicture`: Stores the Google profile picture URL
- `authProvider`: Tracks whether user signed up via 'local' or 'google'
- `password`, `mobile`, `countryCode`: Optional for Google users

### Session Management

- Sessions are stored in memory (for development)
- For production, use a session store like Redis or MongoDB
- Sessions last 24 hours by default

## Production Deployment

When deploying to production:

1. Update OAuth credentials in Google Cloud Console:
   - Add production URLs to authorized origins
   - Add production callback URL to redirect URIs

2. Update environment variables:
   ```env
   GOOGLE_CALLBACK_URL=https://yourdomain.com/api/auth/google/callback
   FRONTEND_URL=https://yourdomain.com
   SESSION_SECRET=use-a-strong-random-secret
   ```

3. Enable secure cookies:
   - Set `NODE_ENV=production`
   - Cookies will automatically use `secure: true`

4. Consider using a session store:
   ```bash
   npm install connect-mongo
   ```
   
   Then update `server.js` to use MongoDB session store.

## Troubleshooting

### "Redirect URI mismatch" error
- Ensure the callback URL in Google Console exactly matches your backend route
- Check for http vs https
- Verify the port number

### "Access blocked: This app's request is invalid"
- Complete the OAuth consent screen configuration
- Add your email as a test user
- Ensure Google+ API is enabled

### Session not persisting
- Check that cookies are enabled in your browser
- Verify CORS configuration allows credentials
- Ensure frontend makes requests with `credentials: 'include'`

### User not being created in database
- Check MongoDB connection
- Verify User model schema
- Check backend console for errors

## Security Best Practices

1. **Never commit `.env` files** - Keep credentials secret
2. **Use HTTPS in production** - Protect data in transit
3. **Rotate secrets regularly** - Change SESSION_SECRET periodically
4. **Limit OAuth scopes** - Only request profile and email
5. **Validate redirect URIs** - Only allow trusted domains
6. **Use session store in production** - Don't rely on memory storage

## Additional Features

### Logout

Users can logout by calling:
```javascript
fetch(`${API_URL}/api/auth/logout`, {
  method: 'POST',
  credentials: 'include'
});
```

### Get Current User

Check if user is authenticated:
```javascript
fetch(`${API_URL}/api/auth/current-user`, {
  credentials: 'include'
})
  .then(res => res.json())
  .then(data => console.log(data.user));
```

## Support

For issues or questions:
- Check the [Google OAuth documentation](https://developers.google.com/identity/protocols/oauth2)
- Review the [Passport.js Google Strategy docs](http://www.passportjs.org/packages/passport-google-oauth20/)
