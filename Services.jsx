import React from 'react';
import './Services.css';

/**
 * Services Component
 * Showcases targeted engineering and development offerings inside an adaptive 
 * premium grid layout with interactive visual highlights.
 */
function Services() {
  const serviceOfferings = [
    {
      icon: 'fas fa-code',
      title: 'Frontend Development',
      description: 'Building semantic, modular web systems using core web architectures, JavaScript (ES6+), and component systems.'
    },
    {
      icon: 'fas fa-crop-alt',
      title: 'Responsive Layout Design',
      description: 'Crafting fully optimized fluid layouts that deliver exceptional UX fluidly across mobile, tablet, and desktop viewports.'
    },
    {
      icon: 'fas fa-layer-group',
      title: 'Full Stack Integration',
      description: 'Progressively mapping backend concepts and standard application layer routes into full stack JavaScript ecosystems.'
    }
  ];

  return (
    <section className="services-section" id="services">
      <div className="services-container container">
        
        {/* Section Heading Setup */}
        <div className="services-header">
          <span className="services-subtitle">WHAT I OFFER</span>
          <h2 className="services-title">Services Provided</h2>
        </div>

        {/* 3-Card Interactive Presentation Grid */}
        <div className="services-grid">
          {serviceOfferings.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-card-icon-box">
                <i className={service.icon}></i>
              </div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-description">{service.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;