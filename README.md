# 🔐 Authentication System with JWT & Google OAuth

A full-stack authentication system built with **React**, **Node.js**, **Express**, **MongoDB**, featuring **JWT token authentication** and **Google OAuth 2.0** integration.

## ✨ Features

- 🔑 **Email/Password Authentication** with OTP verification
- 🔐 **JWT Token Authentication** (Access & Refresh tokens)
- 🌐 **Google OAuth 2.0** Sign-in
- 📧 **Email OTP Verification** for signup
- 🔄 **Automatic Token Refresh**
- 🛡️ **Protected Routes** with JWT middleware
- 📱 **Responsive UI** with modern design
- 🔒 **Secure Password Requirements**
- 🌍 **Multi-country Support** with country codes

## 🏗️ Tech Stack

### Frontend
- React 19
- React Router DOM
- Vite (Rolldown)
- CSS3 with modern styling

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- Passport.js (Google OAuth)
- JWT (jsonwebtoken)
- Bcrypt.js (password hashing)
- Nodemailer / SendGrid (email)

## 📁 Project Structure

```
sign-in-clone/
├── backend/                 # Backend server
│   ├── config/             # Configuration files
│   │   └── passport.js     # Passport Google OAuth config
│   ├── middleware/         # Custom middleware
│   │   └── auth.js         # JWT authentication middleware
│   ├── models/             # MongoDB models
│   │   ├── User.js         # User model
│   │   └── Otp.js          # OTP model
│   ├── routes/             # API routes
│   │   └── auth.js         # Authentication routes
│   ├── utils/              # Utility functions
│   │   └── jwt.js          # JWT token utilities
│   ├── .env.example        # Environment variables template
│   ├── server.js           # Express server entry point
│   └── package.json
│
├── signin/                  # Frontend React app
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   │   ├── SignIn.jsx
│   │   │   ├── SignUp.jsx
│   │   │   ├── AuthSuccess.jsx
│   │   │   └── ForgotPassword.jsx
│   │   ├── routes/         # Route components
│   │   ├── styles/         # CSS files
│   │   ├── utils/          # Utility functions
│   │   │   └── auth.js     # Frontend auth utilities
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── README.md
├── JWT_OAUTH_GUIDE.md      # Detailed JWT & OAuth guide
├── GOOGLE_AUTH_SETUP.md    # Google OAuth setup guide
└── TROUBLESHOOTING.md      # Troubleshooting guide

```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- Google Cloud Console account (for OAuth)
- Gmail account (for email OTP)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd sign-in-clone
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../signin
   npm install
   ```

### Configuration

#### Backend Configuration

1. Create `.env` file in `backend/` directory:
   ```bash
   cd backend
   cp .env.example .env
   ```

2. Update `backend/.env` with your credentials:
   ```env
   PORT=5000
   MONGO_URI=your-mongodb-connection-string
   
   # Email Configuration (Gmail)
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-gmail-app-password
   
   # Google OAuth
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
   
   # JWT Configuration
   JWT_SECRET=your-secure-random-secret
   JWT_EXPIRES_IN=7d
   JWT_REFRESH_EXPIRES_IN=30d
   
   # Other
   SESSION_SECRET=your-session-secret
   FRONTEND_URL=http://localhost:5173
   ```

3. **Generate JWT Secret:**
   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```

#### Frontend Configuration

1. Create `.env` file in `signin/` directory:
   ```bash
   cd signin
   cp .env.example .env
   ```

2. Update `signin/.env`:
   ```env
   VITE_API_URL=http://localhost:5000
   ```

### Google OAuth Setup

Follow the detailed guide in `GOOGLE_AUTH_SETUP.md` or:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized origins: `http://localhost:5173`
6. Add redirect URI: `http://localhost:5000/api/auth/google/callback`
7. Copy Client ID and Client Secret to `.env`

### Running the Application

1. **Start Backend Server**
   ```bash
   cd backend
   npm start
   ```
   Server runs on: http://localhost:5000

2. **Start Frontend (in new terminal)**
   ```bash
   cd signin
   npm run dev
   ```
   App runs on: http://localhost:5173

3. **Open in Browser**
   ```
   http://localhost:5173
   ```

## 📚 API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/signup` | Send OTP for signup | No |
| POST | `/api/auth/verify-otp` | Verify OTP & create account | No |
| POST | `/api/auth/signin` | Sign in with email/password | No |
| POST | `/api/auth/forgot-password` | Send OTP for password reset | No |
| POST | `/api/auth/verify-reset-otp` | Verify reset OTP | No |
| POST | `/api/auth/reset-password` | Reset password | No |
| GET | `/api/auth/google` | Initiate Google OAuth | No |
| GET | `/api/auth/google/callback` | Google OAuth callback | No |
| GET | `/api/auth/current-user` | Get current user | Yes (JWT) |
| POST | `/api/auth/refresh-token` | Refresh access token | No |
| POST | `/api/auth/logout` | Logout user | No |

### Example Request

**Sign In:**
```javascript
POST /api/auth/signin
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "Password123!"
}
```

**Response:**
```json
{
  "message": "SignIn successful",
  "accessToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc...",
  "user": {
    "id": "123",
    "name": "John Doe",
    "email": "user@example.com",
    "authProvider": "local"
  }
}
```

## 🔐 JWT Authentication

### How It Works

1. User signs in → Backend generates JWT tokens
2. Frontend stores tokens in localStorage
3. Subsequent requests include `Authorization: Bearer <token>` header
4. Backend verifies token using middleware
5. If token expires, frontend automatically refreshes using refresh token

### Using Protected Routes

**Backend:**
```javascript
const { authenticateToken } = require('./middleware/auth');

router.get('/protected', authenticateToken, (req, res) => {
  // req.user is available here
  res.json({ user: req.user });
});
```

**Frontend:**
```javascript
import { authenticatedFetch } from './utils/auth';

const response = await authenticatedFetch(
  `${API_URL}/api/protected`,
  { method: 'GET' }
);
```

## 🎨 Frontend Features

- **Sign In Page** - Email/password login with Google OAuth button
- **Sign Up Page** - Registration with OTP verification
- **Forgot Password** - Password reset with OTP
- **Auth Success** - Google OAuth callback handler
- **Password Strength Indicator** - Real-time password validation
- **Auto-hide Password** - Security feature
- **Responsive Design** - Mobile-friendly UI

## 🛡️ Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ Token expiration and refresh
- ✅ OTP verification for signup
- ✅ Secure password requirements
- ✅ CORS protection
- ✅ Environment variable protection
- ✅ SQL injection prevention (MongoDB)

## 📖 Documentation

- **[JWT_OAUTH_GUIDE.md](./JWT_OAUTH_GUIDE.md)** - Complete JWT & OAuth implementation guide
- **[GOOGLE_AUTH_SETUP.md](./GOOGLE_AUTH_SETUP.md)** - Step-by-step Google OAuth setup
- **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** - Common issues and solutions

## 🧪 Testing

A test page is included for testing JWT endpoints:

```bash
# Open in browser
file:///path/to/test-jwt.html
```

Tests include:
- Backend connection
- Sign in with JWT
- Token storage
- Protected routes
- Token refresh
- Google OAuth

## 🚢 Deployment

### Backend Deployment

1. Update environment variables for production
2. Set `NODE_ENV=production`
3. Use secure JWT secrets
4. Enable HTTPS
5. Update CORS origins
6. Use production MongoDB

### Frontend Deployment

1. Build the frontend:
   ```bash
   cd signin
   npm run build
   ```

2. Deploy `dist/` folder to hosting service

3. Update `VITE_API_URL` to production backend URL

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Your Name

## 🙏 Acknowledgments

- Passport.js for OAuth integration
- JWT for token authentication
- MongoDB for database
- React for frontend framework

## 📞 Support

For issues and questions, please check:
1. [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
2. [JWT_OAUTH_GUIDE.md](./JWT_OAUTH_GUIDE.md)
3. Open an issue on GitHub

---

**⭐ If you find this project helpful, please give it a star!**
