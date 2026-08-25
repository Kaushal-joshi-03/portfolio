import React, { useState } from 'react';
import './Contact.css';

/**
 * Contact Component
 * Features an integrated reactive inquiry form layout backed by input state tracking
 * and descriptive methods for handling visitor outreach communication.
 */
function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Integrated action hook anchor for real API processors
    console.log('Dispatched form values payload:', formData);
    alert('Thank you for reaching out! Your message has been logged.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container container">
        
        {/* Left Info Column Column */}
        <div className="contact-info-block">
          <span className="contact-subtitle">GET IN TOUCH</span>
          <h2 className="contact-title">Let's work together</h2>
          <p className="contact-description">
            I am open to discussing frontend architectures, technical projects, or potential engineering internship collaborations. Let's start the conversation!
          </p>
          
          <div className="contact-channels">
            <div className="channel-item">
              <div className="channel-icon-wrapper">
                <i className="fas fa-envelope"></i>
              </div>
              <div className="channel-details">
                <span className="channel-label">Email</span>
                <a href="mailto:kaushaljoshi311@gmail.com" className="channel-link">kaushaljoshi311@gmail.com</a>
              </div>
            </div>

            <div className="channel-item">
              <div className="channel-icon-wrapper">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div className="channel-details">
                <span className="channel-label">Location</span>
                <span className="channel-text">Udaipur, Rajasthan, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Active Interactive Form Input Box Column */}
        <div className="contact-form-block">
          <form className="contact-form" onSubmit={handleFormSubmit}>
            <div className="form-row-split">
              <div className="form-group-box">
                <label htmlFor="name" className="input-field-label">Name *</label>
                <input 
                  type="text" 
                  id="name" 
                  required 
                  placeholder="Your name" 
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input-control" 
                />
              </div>
              <div className="form-group-box">
                <label htmlFor="email" className="input-field-label">Email *</label>
                <input 
                  type="email" 
                  id="email" 
                  required 
                  placeholder="Your email" 
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input-control" 
                />
              </div>
            </div>

            <div className="form-group-box">
              <label htmlFor="subject" className="input-field-label">Subject</label>
              <input 
                type="text" 
                id="subject" 
                placeholder="Project inquiry" 
                value={formData.subject}
                onChange={handleInputChange}
                className="form-input-control" 
              />
            </div>

            <div className="form-group-box">
              <label htmlFor="message" className="input-field-label">Message *</label>
              <textarea 
                id="message" 
                rows="5" 
                required 
                placeholder="Tell me about your project..." 
                value={formData.message}
                onChange={handleInputChange}
                className="form-input-control form-textarea-control"
              ></textarea>
            </div>

            <button type="submit" className="btn-form-submit">
              Send Message &rarr;
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;