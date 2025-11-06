# Home Page Structure Documentation

## 📁 File Organization

The Home page has been refactored into a modular component structure:

```
src/
├── components/
│   ├── Header.jsx          # Navigation header component
│   ├── Footer.jsx          # Footer component with links
│   └── index.js            # Component exports
├── pages/
│   └── Home.jsx            # Main home page (uses Header & Footer)
└── styles/
    └── home.css            # Dedicated CSS for home page
```

## 🧩 Component Breakdown

### 1. **Header Component** (`src/components/Header.jsx`)
**Purpose:** Navigation bar at the top of the page

**Features:**
- Logo with gradient background
- Brand name "Student Activity Hub"
- Login button with hover effects
- Sticky positioning
- Glass-morphism effect (backdrop blur)

**CSS Classes:**
- `.header-nav` - Main navigation container
- `.header-container` - Content wrapper
- `.header-left` - Logo and brand section
- `.header-logo` - Logo icon wrapper
- `.brand-name` - Site title
- `.login-button` - Login button

---

### 2. **Main Content** (`src/pages/Home.jsx`)
**Purpose:** Middle section with hero, activities, and cultural content

**Sections:**
1. **Hero Section**
   - Large banner image
   - Welcome message
   - Gradient overlay

2. **Activities Section**
   - Section header with title
   - Grid of 4 activity cards (SAC, IEDC, NCC, E-Cell)
   - Each card has:
     - Colored header with logo
     - Description
     - Visit button

3. **Cultural Section**
   - Featured image
   - Description overlay

**CSS Classes:**
- `.home-container` - Main wrapper
- `.hero-section` - Hero banner
- `.activities-section` - Activities container
- `.activities-grid` - Card grid layout
- `.activity-card` - Individual activity card
- `.cultural-section` - Cultural content

---

### 3. **Footer Component** (`src/components/Footer.jsx`)
**Purpose:** Bottom section with links and contact info

**Features:**
- 4-column grid layout:
  1. Social media icons
  2. Quick navigation links
  3. Contact information
  4. About developers button
- Copyright notice
- Tagline

**CSS Classes:**
- `.footer` - Main footer container
- `.footer-container` - Content wrapper
- `.footer-grid` - 4-column grid
- `.footer-section` - Individual column
- `.social-icons` - Social media links
- `.footer-links` - Navigation links
- `.contact-list` - Contact info
- `.about-button` - About team button

---

## 🎨 CSS File (`src/styles/home.css`)

### Structure:
1. **Main Container Styles** - Background gradients
2. **Header Styles** - Navigation bar styling
3. **Hero Section** - Banner and overlay
4. **Activities Section** - Cards and grid
5. **Cultural Section** - Featured content
6. **Footer Styles** - Footer layout and links
7. **Responsive Design** - Mobile breakpoints

### Key Features:
- ✅ All styles are scoped to home page
- ✅ No conflicts with other pages
- ✅ Organized by component section
- ✅ Responsive breakpoints included
- ✅ Hover effects and transitions
- ✅ Gradient backgrounds and shadows

---

## 🔄 How Components Work Together

```jsx
Home.jsx
├── <Header />              // Top navigation
├── <Hero Section>          // Welcome banner
├── <Activities Section>    // Main content
│   ├── Activity Cards
│   └── Cultural Section
└── <Footer />              // Bottom links
```

---

## 🎯 Benefits of This Structure

1. **Modularity** - Components can be reused across pages
2. **Maintainability** - Easy to update individual sections
3. **Separation of Concerns** - Each component has one responsibility
4. **Clean Code** - Easier to read and understand
5. **Scalability** - Easy to add new components
6. **Dedicated CSS** - No style conflicts with other pages

---

## 📝 Usage Example

```jsx
// Import components
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/home.css';

// Use in page
function Home() {
  return (
    <div className="home-container">
      <Header />
      {/* Your content here */}
      <Footer />
    </div>
  );
}
```

---

## 🛠️ Customization

### To modify the Header:
Edit `src/components/Header.jsx`

### To modify the Footer:
Edit `src/components/Footer.jsx`

### To modify styles:
Edit `src/styles/home.css`

### To modify main content:
Edit `src/pages/Home.jsx`

---

## 📱 Responsive Design

The layout adapts to different screen sizes:

- **Desktop (≥768px):** 2-column activity grid, 4-column footer
- **Mobile (<768px):** 1-column layout, stacked sections

Breakpoints are defined in `home.css` using `@media` queries.

---

## ✨ Next Steps

You can now:
1. Reuse Header/Footer in other pages
2. Create more reusable components
3. Customize styles in `home.css`
4. Add new sections to Home.jsx
5. Extend functionality with new features

Enjoy your modular, maintainable code structure! 🚀
