// AboutSection.jsx
import React from 'react';
import './AboutSection.css';

const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-text">
          <h2>MORE THAN JUST A PARKING FACILITY...</h2>
          <p>
            <strong>SVPH</strong> brings together multiple transport support services in one destination. 
            Strategically located on <strong>Hosur Main Road</strong> with excellent road connectivity.
          </p>
          <ul className="about-features">
            <li>✦ 18 Acres of Premium Parking Space</li>
            <li>✦ World-Class Infrastructure</li>
            <li>✦ AI-Powered 24/7 Surveillance</li>
            <li>✦ Integrated Transport Hub</li>
          </ul>
        </div>
        <div className="about-highlight">
          <span className="highlight-badge">KHAMSA TRAVELS</span>
          <span className="highlight-badge">hyBus</span>
          <span className="highlight-badge">KA01AC2013</span>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;