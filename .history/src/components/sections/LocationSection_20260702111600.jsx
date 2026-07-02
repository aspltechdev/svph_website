// LocationSection.jsx
import React from 'react';
import './LocationSection.css';

const LocationSection = () => {
  return (
    <section className="location-section">
      <h2>STRATEGIC LOCATION</h2>
      <div className="location-details">
        <p>
          <strong>Biotech Park, Chandapura,</strong><br />
          8 Thirumagondanahalli Service Rd,<br />
          Bengaluru, Karnataka 562107
        </p>
        <div className="location-highlights">
          <span>📍 Hosur Main Road</span>
          <span>🛣️ Excellent Road Connectivity</span>
          <span>🗺️ All Routes Access</span>
        </div>
        <div className="scan-box">
          <span>📱 SCAN FOR LOCATION</span>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;