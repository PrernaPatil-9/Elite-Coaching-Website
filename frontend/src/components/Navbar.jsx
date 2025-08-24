import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <Link to="/" onClick={closeMenu}>
            Elite<span>Coaching</span>
          </Link>
        </div>

        {/* The mobile overlay that appears behind the menu */}
        <div 
          className={isMenuOpen ? 'mobile-overlay open' : 'mobile-overlay'} 
          onClick={toggleMenu}
        ></div>

        {/* Main navigation now includes special list items for mobile auth */}
        <nav className={isMenuOpen ? 'navbar open' : 'navbar'}>
          <ul>
            <li><NavLink to="/" onClick={closeMenu}>Home</NavLink></li>
            <li><NavLink to="/about" onClick={closeMenu}>About</NavLink></li>
            <li><NavLink to="/courses" onClick={closeMenu}>Courses</NavLink></li>
            <li><NavLink to="/contact" onClick={closeMenu}>Contact</NavLink></li>
            
            {/* These list items will ONLY appear inside the mobile menu */}
            <li className="auth-links-mobile">
              <Link to="/login" className="login-btn" onClick={closeMenu}>Login</Link>
              <Link to="/register" className="register-btn" onClick={closeMenu}>Register</Link>
            </li>
          </ul>
        </nav>
        
        {/* This container is ONLY for the desktop auth buttons */}
        <div className="auth-buttons-desktop">
            <Link to="/login" className="login-btn">Login</Link>
            <Link to="/register" className="register-btn">Register</Link>
        </div>

        {/* The hamburger button */}
        <button 
          className={isMenuOpen ? 'hamburger-menu open' : 'hamburger-menu'} 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className="line line1"></span>
          <span className="line line2"></span>
          <span className="line line3"></span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;