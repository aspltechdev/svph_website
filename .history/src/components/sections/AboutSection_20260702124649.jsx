import React from "react";
import "./AboutSection.css"; // We'll define styles below

const AboutSection = () => {
  return (
    <section className="about-section">
      {/* Left Content */}
      <div className="about-content">
        <h2 className="about-title">PARKING CAPACITY</h2>
        <h1 className="about-highlight">1,000+</h1>
        <p className="about-sub">PREMIUM PARKING HUB</p>

        <div className="about-stats">
          <div className="stat-item">
            <span className="stat-number">18</span>
            <span className="stat-label">ACRES OF PREMIUM PARKING SPACE</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">24/7</span>
            <span className="stat-label">SURVEILLANCE FOR YOUR SAFETY</span>
          </div>
        </div>

        <div className="about-features">
          <div className="feature">
            <span className="feature-icon">🔒</span>
            <span>SECURE</span>
          </div>
          <div className="feature">
            <span className="feature-icon">🌍</span>
            <span>WORLD-CLASS INFRASTRUCTURE</span>
          </div>
          <div className="feature">
            <span className="feature-icon">🚛</span>
            <span>FLEET-FRIENDLY FACILITIES</span>
          </div>
        </div>

        <p className="about-description">
          MORE THAN JUST A PARKING FACILITY... <br />
          SVPH brings together multiple transport support services in one destination. 
          Strategically located on Hosur Main Road with excellent road connectivity.
        </p>

        <div className="about-cta">
          <button className="btn-primary">BOOK YOUR SPACE TODAY!</button>
          <div className="contact-info">
            <span>📞 9741379993</span>
            <span>📞 98458 39992</span>
          </div>
        </div>
      </div>

      {/* Right Image with overlay road */}
      <div className="about-image-wrapper">
        <img
          src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&auto=format&fit=crop"
          alt="Car on road"
          className="about-car-image"
        />
        <div className="road-overlay">
          <div className="road-line"></div>
          <div className="road-line"></div>
        </div>
        <div className="floating-badge">
          <span>⭐ KHAMSA TRAVELS</span>
          <span>🚌 hyBus</span>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;