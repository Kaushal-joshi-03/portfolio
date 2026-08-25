import React from 'react';
import './Projects.css';

/**
 * Projects Component
 * Renders structured development project cards showcasing custom tech tags,
 * concise contextual information, and action integration paths.
 */
function Projects() {
  const customProjects = [
    {
      title: 'E-Commerce Frontend Console',
      description: 'A responsive storefront interface featuring modular component states, optimized client product filtering, and dynamic cart state routines.',
      tags: ['React', 'Tailwind CSS', 'JavaScript'],
      codeLink: 'https://github.com',
      demoLink: '#'
    },
    {
      title: 'Interactive Management Hub',
      description: 'A dark-themed workspace metrics console dashboard engineered with semantic layouts, structured sorting workflows, and fluid animations.',
      tags: ['HTML5', 'CSS3 Modules', 'Vanilla JS'],
      codeLink: 'https://github.com',
      demoLink: '#'
    }
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container container">
        
        {/* Top Header Block */}
        <div className="projects-header">
          <span className="projects-subtitle">PORTFOLIO</span>
          <h2 className="projects-title">Selected Work</h2>
        </div>

        {/* Modular Grid Display Container */}
        <div className="projects-grid">
          {customProjects.map((project, index) => (
            <article key={index} className="project-card">
              <div className="project-card-image-wrapper">
                <div className="project-card-image-placeholder">
                  <i className="fas fa-code-branch"></i>
                </div>
              </div>
              
              <div className="project-card-content">
                <div className="project-card-tags">
                  {project.tags.map((tag, tIndex) => (
                    <span key={tIndex} className="project-tag-pill">{tag}</span>
                  ))}
                </div>
                
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-description">{project.description}</p>
                
                <div className="project-card-links">
                  <a 
                    href={project.codeLink} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="btn-project-secondary"
                  >
                    <i className="fab fa-github"></i> Code
                  </a>
                  <a 
                    href={project.demoLink} 
                    className="btn-project-primary"
                  >
                    <i className="fas fa-external-link-alt"></i> Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;