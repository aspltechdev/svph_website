// InfrastructureSection.jsx
import React from 'react';
import './InfrastructureSection.css';

const InfrastructureSection = () => {
  return (
    <section className="infra-section">
      <h2 className="section-title">WORLD-CLASS INFRASTRUCTURE</h2>
      <div className="infra-grid">
        <div className="infra-item">
          <span className="infra-icon">🅿️</span>
          <h3>Spacious Parking Bays</h3>
          <p>Well-maintained & ample space</p>
        </div>
        <div className="infra-item">
          <span className="infra-icon">🔒</span>
          <h3>Safe & Secure</h3>
          <p>24/7 Security & Surveillance</p>
        </div>
        <div className="infra-item">
          <span className="infra-icon">🧰</span>
          <h3>Mechanical & Greasing</h3>
          <p>On-site services available</p>
        </div>
        <div className="infra-item">
          <span className="infra-icon">🧹</span>
          <h3>Clean & Well Maintained</h3>
          <p>Hygienic environment</p>
        </div>
      </div>
    </section>
  );
};

export default InfrastructureSection;