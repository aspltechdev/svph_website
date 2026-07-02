// WhyChooseSection.jsx
import React from 'react';
import './WhyChooseSection.css';

const WhyChooseSection = () => {
  const reasons = [
    '24/7 Security & Surveillance',
    'Spacious & Well-Maintained Parking Bays',
    'Truck Parking & Logistics Support',
    'Automobile Stock Yard',
    'Mechanical & Greasing Services',
    'Restaurant & Canteen',
    'Safe & Secure Environment',
    'Excellent Road Connectivity',
  ];

  return (
    <section className="why-section">
      <h2>WHY CHOOSE SVPH?</h2>
      <div className="why-grid">
        {reasons.map((item, idx) => (
          <div key={idx} className="why-item">
            <span className="why-check">✓</span> {item}
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseSection;