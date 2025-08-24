import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    document.body.style.overflow = isMenuOpen ? 'auto' : 'hidden';
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = 'auto';
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest('.header')) {
        closeMenu();
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMenuOpen]);

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <Link to="/" onClick={closeMenu}>Elite<span>Coaching</span></Link>
        </div>
        
        <button 
          className={`hamburger-menu ${isMenuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
          aria-controls="navbar"
        >
          <span className="line line1"></span>
          <span className="line line2"></span>
          <span className="line line3"></span>
        </button>
        
        <nav id="navbar" className={`navbar ${isMenuOpen ? 'open' : ''}`}>
          <ul>
            <li><Link to="/" className={window.location.pathname === '/' ? 'active' : ''} onClick={closeMenu}>Home</Link></li>
            <li><Link to="/about" className={window.location.pathname === '/about' ? 'active' : ''} onClick={closeMenu}>About</Link></li>
            <li><Link to="/courses" className={window.location.pathname === '/courses' ? 'active' : ''} onClick={closeMenu}>Courses</Link></li>
            <li><Link to="/contact" className={window.location.pathname === '/contact' ? 'active' : ''} onClick={closeMenu}>Contact</Link></li>
          </ul>
        </nav>
        
        <div className={`auth-buttons ${isMenuOpen ? 'open' : ''}`}>
          <Link to="/login" className="login-btn" onClick={closeMenu}>Login</Link>
          <Link to="/register" className="register-btn" onClick={closeMenu}>Register</Link>
        </div>
      </div>

      {isMenuOpen && (
        <div className="mobile-menu-overlay" onClick={closeMenu}></div>
      )}
    </header>
  );
};

export default Header;