import React from 'react';
import './Skills.css';

/**
 * Skills Component
 * Displays tech stack proficiencies categorized cleanly with custom glowing progress channels
 * and responsive structural columns for modern web interfaces.
 */
function Skills() {
  const frontendSkills = [
    { name: 'HTML5', percentage: '95%', iconClass: 'fab fa-html5 text-orange' },
    { name: 'CSS3 / Tailwind / Bootstrap', percentage: '90%', iconClass: 'fab fa-css3-alt text-blue' },
    { name: 'JavaScript (ES6+)', percentage: '85%', iconClass: 'fab fa-js text-yellow' },
    { name: 'React', percentage: '75%', iconClass: 'fab fa-react text-cyan' }
  ];

  const backendSystemSkills = [
    { name: 'C++ Programming', percentage: '80%', iconClass: 'fas fa-code text-purple' },
    { name: 'Version Control (Git & GitHub)', percentage: '85%', iconClass: 'fab fa-git-alt text-red' },
    { name: 'Basic Node.js', percentage: '60%', iconClass: 'fab fa-node-js text-green' }
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="skills-container container">
        
        {/* Section Title Header Block */}
        <div className="skills-header">
          <span className="skills-subtitle">MY EXPERTISE</span>
          <h2 className="skills-title">Skills & Technologies</h2>
        </div>

        {/* Two-Column Structured Responsive Category Grid */}
        <div className="skills-categories-grid">
          
          {/* Column 1: Core Frontend Architecture */}
          <div className="skills-category-column">
            <h3 className="category-heading">Frontend Architecture</h3>
            <div className="skills-list">
              {frontendSkills.map((skill, index) => (
                <div key={index} className="skill-card">
                  <div className="skill-card-info">
                    <span className="skill-name">
                      <i className={skill.iconClass}></i> {skill.name}
                    </span>
                    <span className="skill-percentage">{skill.percentage}</span>
                  </div>
                  <div className="skill-bar-container">
                    <div 
                      className="skill-bar-progress" 
                      style={{ width: skill.percentage }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Backend & System Control Languages */}
          <div className="skills-category-column">
            <h3 className="category-heading">Backend & Systems</h3>
            <div className="skills-list">
              {backendSystemSkills.map((skill, index) => (
                <div key={index} className="skill-card">
                  <div className="skill-card-info">
                    <span className="skill-name">
                      <i className={skill.iconClass}></i> {skill.name}
                    </span>
                    <span className="skill-percentage">{skill.percentage}</span>
                  </div>
                  <div className="skill-bar-container">
                    <div 
                      className="skill-bar-progress" 
                      style={{ width: skill.percentage }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;