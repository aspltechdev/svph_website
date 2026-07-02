// HeroSection.jsx
import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1 className="hero-title">SVPH</h1>
          <p className="hero-subtitle">PREMIUM PARKING HUB</p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">1,000+</span>
              <span className="stat-label">PARKING CAPACITY</span>
            </div>
            <div className="stat-divider">|</div>
            <div className="stat-item">
              <span className="stat-number">18</span>
              <span className="stat-label">ACRES</span>
            </div>
          </div>
          <p className="hero-description">
            MORE THAN JUST A PARKING FACILITY...<br />
            Strategically located on Hosur Main Road with excellent road connectivity.
          </p>
          <button className="hero-cta">BOOK YOUR SPACE TODAY</button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;