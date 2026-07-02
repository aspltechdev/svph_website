// FacilitiesSection.jsx
import React from 'react';
import './FacilitiesSection.css';

const FacilitiesSection = () => {
  const facilities = [
    { icon: '🚌', title: 'Tourist & Private Buses', desc: 'Dedicated parking zones' },
    { icon: '🚛', title: 'Trucks & Lorries', desc: 'Logistics support & loading' },
    { icon: '🚗', title: 'New Car Stock Yard', desc: 'Vehicle dispatch area' },
    { icon: '🚐', title: 'Fleet Parking', desc: 'Fleet management support' },
    { icon: '🛏️', title: 'Driver Rest Area', desc: 'Comfortable stop for drivers' },
    { icon: '📦', title: 'Loading & Unloading', desc: 'Spacious bays' },
  ];

  return (
    <section className="facilities-section">
      <h2 className="section-title">INTEGRATED TRANSPORT HUB</h2>
      <div className="facilities-grid">
        {facilities.map((item, idx) => (
          <div key={idx} className="facility-card">
            <div className="facility-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FacilitiesSection;