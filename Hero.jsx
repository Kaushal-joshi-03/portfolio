import React, { useState, useEffect } from 'react';
import './Hero.css';

function Hero() {
  const words = ["B.Tech CSE Student", "MERN Stack Learner", "Frontend Developer"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const handleTyping = () => {
      const fullWord = words[currentWordIndex];
      
      if (!isDeleting) {
        // Appending characters
        setCurrentText(fullWord.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullWord) {
          // Pause execution at full word completion before backspacing
          setTypingSpeed(2000);
          setIsDeleting(true);
        }
      } else {
        
        setCurrentText(fullWord.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
        }
      }
    };

    const typingTimeout = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(typingTimeout);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed]);

  return (
    <section className="hero-section" id="home">
      <div className="hero-bg-glow-layer"></div>
      
      <div className="hero-grid container">
        {/* Left Column Text Portfolio Framework */}
        <div className="hero-text-content">
         
          
          <h1 className="hero-main-title">
            Hi, I'm <span className="hero-highlight-name">Kaushal Joshi</span>
          </h1>
          
          <div className="hero-typing-wrapper">
            <span className="hero-typing-output">{currentText}</span>
            <span className="hero-typing-cursor">|</span>
          </div>
          
          <p className="hero-summary">
            Building responsive frontend web architectures and clean interactive layouts while engineering functional solutions across the MERN technology stack.
          </p>
          
          <div className="hero-actions">
            <a href="#projects" className="btn-hero-primary">
              View My Work
              <svg className="arrow-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.33334 8H12.6667" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M8 3.33334L12.6667 8L8 12.6667" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#contact" className="btn-hero-secondary">Get In Touch</a>
          </div>

          <div className="hero-socials-row">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>

        <div className="hero-graphics-content">
          <div className="hero-avatar-card">
            <div className="hero-image-placeholder">
              <img
                src="/pfp.jpg"
                className="hero-profile-image"
              />
            </div>

       
             
            </div>
          </div>
        </div>
     
    </section>
    );
}

export default Hero;