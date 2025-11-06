import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/footer.css';

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Follow Us */}
          <div className="footer-section">
            <h4 className="footer-heading">FOLLOW US</h4>
            <div className="social-icons">
              <a href="#" className="social-icon">
                <span>📷</span>
              </a>
              <a href="#" className="social-icon">
                <span>🐦</span>
              </a>
              <a href="#" className="social-icon">
                <span>📘</span>
              </a>
              <a href="#" className="social-icon">
                <span>📺</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-heading">QUICK LINKS</h4>
            <ul className="footer-links">
              <li><a href="/">→ Home</a></li>
              <li><a href="/sac">→ SAC</a></li>
              <li><a href="/ncc">→ NCC</a></li>
              <li><a href="/iedc">→ IEDC</a></li>
              <li><a href="/ecell">→ E-Cell</a></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="footer-section">
            <h4 className="footer-heading">CONTACT US</h4>
            <ul className="contact-list">
              <li className="contact-item">
                <span className="contact-icon">📧</span>
                <span>events@studenthub.edu.com</span>
              </li>
              <li className="contact-item">
                <span className="contact-icon">📞</span>
                <span>+91 98765 43210</span>
              </li>
              <li className="contact-item">
                <span className="contact-icon">📍</span>
                <span>University Campus, India</span>
              </li>
            </ul>
          </div>

          {/* About Developers */}
          <div className="footer-section">
            <h4 className="footer-heading">ABOUT</h4>
            <button
              onClick={() => navigate('/about')}
              className="about-button"
            >
              Meet the Team
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            &copy; 2025 Student Activity Hub - All Rights Reserved
          </p>
          <p className="footer-tagline">
            Built with ❤️ for students, by students
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
