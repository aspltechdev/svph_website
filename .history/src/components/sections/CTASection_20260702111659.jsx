// CTASection.jsx
import React from 'react';
import './CTASection.css';

const CTASection = () => {
  return (
    <section className="cta-section">
      <h2>BOOK YOUR SPACE TODAY!</h2>
      <div className="cta-numbers">
        <a href="tel:9741379993">9741379993</a>
        <a href="tel:9845839992">98458 39992</a>
        <a href="tel:9448562337">9448562337</a>
        <a href="tel:9845149997">98451 49997</a>
      </div>
      <div className="cta-brand">
        <span>VENKATESHWARA PARKING HUB</span>
        <span>YOUR TRUSTED PARTNER FOR PARKING & LOGISTICS</span>
      </div>
    </section>
  );
};

export default CTASection;