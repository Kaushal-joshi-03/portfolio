import React from 'react';
import './Footer.css';

/**
 * Footer Component
 * Renders the primary semantic footer containing standard copyright information,
 * quick page layout link hooks, and interactive social resource buttons.
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-container">
      <div className="footer-grid container">
        
        {/* Left Side: Brand Credits & Dynamic Timestamp Label */}
        <div className="footer-credits">
          <a href="#home" className="footer-logo">
            Kaushal<span className="footer-logo-accent">.</span>
          </a>
          <p className="footer-copyright-text">
            &copy; {currentYear} Kaushal Joshi. All rights reserved.
          </p>
          <p className="footer-tech-stack-label">
            Engineered using React + Vite + Vanilla CSS.
          </p>
        </div>

        {/* Center: Structured Quick Links Index Directory Map */}
        <div className="footer-links-directory">
          <ul className="footer-links-list">
            <li><a href="#home" className="footer-link-item">Home</a></li>
            <li><a href="#about" className="footer-link-item">About</a></li>
            <li><a href="#projects" className="footer-link-item">Projects</a></li>
            <li><a href="#contact" className="footer-link-item">Contact</a></li>
          </ul>
        </div>

        {/* Right Side: Horizontal Social Matrix Hooks */}
        <div className="footer-social-matrix">
          <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="footer-social-box">
            <i className="fab fa-github"></i>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="footer-social-box">
            <i className="fab fa-linkedin-in"></i>
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;