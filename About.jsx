import React from 'react';
import './About.css';


function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container container">
        
        {/* Left Column: Visual Brand Box */}
        <div className="about-graphic-box">
          <div className="about-image-frame">
            <div className="about-image-overlay"></div>
            
            
            <img 
              src="/pfp2.jpg" 
              className="about-profile-img" 
            />

           
          </div>
          <div className="about-accent-glow"></div>
        </div>

        {/* Right Column: Editorial Text Content */}
        <div className="about-text-content">
          <span className="about-pre-title">ABOUT ME</span>
          <h2 className="about-main-heading">A bit about who I am</h2>
          
          <p className="about-paragraph">
            I am currently pursuing my B.Tech degree in Computer Science Engineering. My focus centers around linking structured algorithmic engineering with clean, intuitive user interface design frameworks.
          </p>
          
          <p className="about-paragraph">
            I thrive at the intersection of creating production-ready frontend architectures and dive deep into studying advanced object-oriented layouts while learning modern MERN stack strategies.
          </p>

          {/* Structured Mini Information Grid */}
          <div className="about-info-grid">
            <div className="info-grid-item">
              <span className="info-item-label">Academic Stream:</span>
              <span className="info-item-value">B.Tech CSE Student</span>
            </div>
            <div className="info-grid-item">
              <span className="info-item-label">Core Interest:</span>
              <span className="info-item-value">Frontend & MERN Development</span>
            </div>
          </div>

          <div className="about-action-wrapper">
            <a href="#resume" className="btn-about-cv" download>
              Download Resume
              <i className="fas fa-download download-icon"></i>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;