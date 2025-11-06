# Routing Structure - App.jsx Based

## 📋 Overview

All routing is now centralized in **`App.jsx`**. The `main.jsx` file simply renders the App component wrapped in BrowserRouter.

## 🔄 How It Works

### **main.jsx** (Entry Point)
```jsx
import App from "./App";
import { BrowserRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
```

### **App.jsx** (All Routes)
```jsx
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import SAC from "./pages/SAC";
// ... other imports

function App() {
  const location = useLocation();
  const isAuthPage = ["/signin", "/signup", "/forgot-password"].includes(location.pathname);
  
  // Non-auth pages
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
  
  // Auth pages (signin, signup, forgot-password)
  return (
    <div className="app-container">
      {/* Auth UI */}
    </div>
  );
}
```

## 🗺️ Route Map

| Path | Component | Description |
|------|-----------|-------------|
| `/` | Home | Landing page with activities |
| `/signin` | App (Auth) | Sign in form |
| `/signup` | App (Auth) | Sign up form |
| `/forgot-password` | App (Auth) | Password reset |
| `/sac` | SAC | Student Activities Committee |
| `/iedc` | IEDC | Innovation & Entrepreneurship |
| `/ncc` | NCC | National Cadet Corps |
| `/ecell` | ECell | Entrepreneurship Cell |
| `/about` | About | About Developers |

## 📁 File Structure

```
src/
├── main.jsx              # Entry point (renders App)
├── App.jsx               # ALL ROUTES defined here
├── components/
│   ├── Header.jsx        # Reusable header
│   └── Footer.jsx        # Reusable footer
├── pages/
│   ├── Home.jsx          # Home page
│   ├── SignIn.jsx        # Sign in page
│   ├── SignUp.jsx        # Sign up page
│   ├── ForgotPassword.jsx
│   ├── SAC.jsx
│   ├── IEDC.jsx
│   ├── NCC.jsx
│   ├── ECell.jsx
│   └── About.jsx
└── styles/
    ├── home.css          # Home page styles
    └── globals.css       # Global styles
```

## ✅ Benefits

1. **Single Source of Truth** - All routes in one file (App.jsx)
2. **Easy to Maintain** - Add/remove routes in one place
3. **Clear Logic** - Auth vs non-auth pages separated
4. **No index.js** - Direct imports from component files

## 🔧 How to Add a New Page

1. Create your page component in `src/pages/`
2. Import it in `App.jsx`
3. Add a route in the Routes section

Example:
```jsx
// In App.jsx
import NewPage from "./pages/NewPage";

// In the Routes section
<Route path="/new-page" element={<NewPage />} />
```

## 🎯 Navigation

Use React Router's navigation:
```jsx
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();
navigate('/sac');  // Navigate to SAC page
```

Or use regular links:
```jsx
<a href="/sac">Go to SAC</a>
```

---

**Everything is now connected through App.jsx!** 🚀
