import React, { useEffect } from 'react';
import Header from '../components/Header';
import HomeMain from '../components/HomeMain';
import Footer from '../components/Footer';

const Home = () => {
  // Enable scrolling on mount and cleanup on unmount
  useEffect(() => {
    // Store original styles
    const originalOverflow = document.body.style.overflow;
    const originalHeight = document.body.style.height;
    
    // Enable scrolling for home page
    document.body.style.overflow = 'auto';
    document.body.style.height = 'auto';
    
    // Cleanup: restore original styles when component unmounts
    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.height = originalHeight;
    };
  }, []);

  return (
    <div className="home-container">
      {/* Header Component */}
      <Header />

      {/* Main Content Component */}
      <HomeMain />

      {/* Footer Component */}
      <Footer />
    </div>
  );
};

export default Home;
