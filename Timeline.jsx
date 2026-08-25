import React from 'react';
import './Timeline.css';

/**
 * Timeline Component
 * Manages chronological milestones like academic pathways and professional preparation tracks
 * inside a high-contrast dark timeline component.
 */
function Timeline() {
  const educationTimeline = [
    {
      dateString: '2023 - Present',
      title: 'B.Tech - Computer Science Engineering',
      institution: 'Techno NJR Institute of Technology (RTU)',
      description: 'Developing engineering frameworks, object-oriented software engineering principles, core math algorithms, and responsive frontend structures.'
    },
    {
      dateString: '2024 (Upskilling Focus)',
      title: 'MERN Stack & Frontend Architecture',
      institution: 'Independent Tech Studies',
      description: 'Deep dive into asynchronous JavaScript design, modular component architecture, package controllers, and source tracking systems.'
    }
  ];

  return (
    <section className="timeline-section" id="experience">
      <div className="timeline-container container">
        
        {/* Section Heading */}
        <div className="timeline-header">
          <span className="timeline-subtitle">MY JOURNEY</span>
          <h2 className="timeline-title">Education & Timeline</h2>
        </div>

        {/* Central Vertical Structural Layout */}
        <div className="timeline-rail-wrapper">
          <div className="timeline-central-spine"></div>

          {educationTimeline.map((item, index) => (
            <div key={index} className="timeline-milestone-item">
              <div className="timeline-indicator-node"></div>
              
              <div className="timeline-date-label">{item.dateString}</div>
              
              <div className="timeline-milestone-card">
                <h3 className="milestone-card-title">{item.title}</h3>
                <h4 className="milestone-card-institution">{item.institution}</h4>
                <p className="milestone-card-body">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Timeline;