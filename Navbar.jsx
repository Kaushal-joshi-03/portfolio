import React, { useState, useEffect } from 'react';
import './Navbar.css';

/**
 * Navbar Component
 * Features a sticky frosted-glass navigation bar with an active-state tracker,
 * smooth anchor transitions, and a mobile responsive slide-out drawer.
 */
function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scroll behavior to add structural density/blur effects to header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'navbar-header--scrolled' : ''}`}>
      <nav className="navbar-container">
        <a href="#home" className="navbar-logo" onClick={closeMobileMenu}>
          Kaushal<span className="logo-accent">.</span>
        </a>

        {/* Hamburger Trigger Menu */}
        <button 
          className={`navbar-toggle ${isMobileMenuOpen ? 'navbar-toggle--active' : ''}`} 
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        {/* Navigation Link Items */}
        <ul className={`navbar-links ${isMobileMenuOpen ? 'navbar-links--open' : ''}`}>
          <li className="navbar-item">
            <a href="#home" className="navbar-link" onClick={closeMobileMenu}>Home</a>
          </li>
          <li className="navbar-item">
            <a href="#about" className="navbar-link" onClick={closeMobileMenu}>About</a>
          </li>
          <li className="navbar-item">
            <a href="#skills" className="navbar-link" onClick={closeMobileMenu}>Skills</a>
          </li>
          <li className="navbar-item">
            <a href="#services" className="navbar-link" onClick={closeMobileMenu}>Services</a>
          </li>
          <li className="navbar-item">
            <a href="#projects" className="navbar-link" onClick={closeMobileMenu}>Projects</a>
          </li>
          <li className="navbar-item">
            <a href="#experience" className="navbar-link" onClick={closeMobileMenu}>Experience</a>
          </li>
          <li className="navbar-item">
            <a href="#contact" className="navbar-link" onClick={closeMobileMenu}>Contact</a>
          </li>
          <li className="navbar-item navbar-item--action">
            <a href="#resume" className="navbar-resume-btn" onClick={closeMobileMenu}>
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;