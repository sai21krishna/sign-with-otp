import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/header.css';

const Header = () => {
  const navigate = useNavigate();

  const navItems = [
    { name: 'SAC', path: '/sac' },
    { name: 'UEAC', path: '/about' },
    { name: 'NSS', path: '/ncc' },
    { name: 'E-CELL', path: '/ecell' }
  ];

  return (
    <nav className="header-nav">
      <div className="header-container">
        <div className="header-left" onClick={() => navigate('/')}>
          <div className="header-logo">
            <span className="logo-icon">🎓</span>
          </div>
          <span className="brand-name">Student Activity Hub</span>
        </div>
        
        <div className="header-right">
          <ul className="nav-links">
            {navItems.map((item, index) => (
              <li key={index}>
                <button
                  onClick={() => navigate(item.path)}
                  className="nav-link"
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
          
          <button
            onClick={() => navigate('/signin')}
            className="login-button"
          >
            Login
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
