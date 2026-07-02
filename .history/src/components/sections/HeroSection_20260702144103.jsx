// HeroSection.jsx
import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section" id="home">
      <div className="hero-bg" />
      <div className="hero-scrim" />
      <div className="hero-grain" />

      <div className="hero-accent-line" />

      <div className="hero-container">
        {/* LEFT — headline + CTAs */}
        <div className="hero-main">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dash" />
            SVPH — Premium Parking Hub
          </div>

          <h1 className="hero-title">
            Where every vehicle
            <br />
            <span className="hero-title-accent">finds its place.</span>
          </h1>

          <p className="hero-description">
            18 acres of secured, AI-monitored parking infrastructure on Hosur
            Main Road — built for fleets, families, and everything in
            between.
          </p>

          <div className="hero-actions">
            <button className="hero-btn hero-btn-primary">
              Book Your Space
            </button>
            <button className="hero-btn hero-btn-secondary">
              Explore Facility
            </button>
          </div>
        </div>

        {/* RIGHT — floating glass stat panel */}
        {/* <div className="hero-panel"> */}
          {/* <div className="hero-panel-stat"> */}
            {/* <span className="hero-panel-number">1,000+</span>
            <span className="hero-panel-label">Vehicle Capacity</span> */}
          {/* </div> */}
          {/* <div className="hero-panel-divider" /> */}
          {/* <div className="hero-panel-stat"> */}
            {/* <span className="hero-panel-number">18</span>
            <span className="hero-panel-label">Acres Campus</span> */}
          {/* </div> */}
          {/* <div className="hero-panel-divider" /> */}
          {/* <div className="hero-panel-stat"> */}
            {/* <span className="hero-panel-number">24/7</span>
            <span className="hero-panel-label">AI Surveillance</span> */}
          {/* </div> */}
        {/* </div> */}
      </div>

      {/* <div className="hero-scroll-cue">
        <span>Scroll</span>
        <div className="hero-scroll-line" />
      </div> */}
    </section>
  );
};

export default HeroSection;