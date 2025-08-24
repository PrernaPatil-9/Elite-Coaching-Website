// src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-main">
            {/* Brand & Newsletter */}
            <div className="footer-brand">
              <h2 className="footer-logo">
                <span className="logo-primary">Elite</span>
                <span className="logo-secondary">Coaching</span>
              </h2>
              <p className="footer-description">
                Your pathway to academic excellence and career success through personalized mentorship and industry-leading education.
              </p>

              {/* Newsletter Section */}
              <div className="footer-newsletter">
                <h4>Subscribe to our newsletter</h4>
                <form className="newsletter-form">
                  <input type="email" placeholder="Your email address" />
                  <button type="submit">Subscribe</button>
                </form>
              </div>
            </div>

            {/* Links */}
            <div className="footer-links-container">
              <div className="footer-links quick-links">
                <h3>Quick Links</h3>
                <ul>
                  <li><Link to="/">Home</Link></li>
                  <li><Link to="/about">About Us</Link></li>
                  <li><Link to="/courses">Courses</Link></li>
                  <li><Link to="/contact">Contact</Link></li>
                  <li><Link to="/blog">Blog</Link></li>
                </ul>
              </div>

              <div className="footer-links courses-section">
                <h3>Courses</h3>
                <ul>
                  <li><Link to="/courses">Civil Services</Link></li>
                  <li><Link to="/courses">Banking</Link></li>
                  <li><Link to="/courses">Railways</Link></li>
                  <li><Link to="/courses">Defense</Link></li>
                  <li><Link to="/courses">SSC</Link></li>
                </ul>
              </div>

              <div className="footer-links">
                <h3>Support</h3>
                <ul>
                  <li><Link to="/faq">FAQ</Link></li>
                  <li><Link to="/privacy">Privacy Policy</Link></li>
                  <li><Link to="/terms">Terms of Service</Link></li>
                  <li><Link to="/refund">Refund Policy</Link></li>
                  <li><Link to="/support">Help Center</Link></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="footer-bottom">
            <div className="copyright">
              &copy; {new Date().getFullYear()} Elite Coaching. All rights reserved.
            </div>
            <div className="social-links">
              <a href="https://www.facebook.com/" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="https://x.com/" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="https://www.instagram.com/" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="https://in.linkedin.com/" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
              <a href="https://www.youtube.com/" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
