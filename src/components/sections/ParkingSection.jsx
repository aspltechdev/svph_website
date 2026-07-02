// ParkingSection.jsx
import React from 'react';
import './ParkingSection.css';

const ParkingSection = () => {
  return (
    <section className="parking-section">
      <h2>PARKING CAPACITY</h2>
      <div className="parking-stats">
        <div><span>1,000+</span> VEHICLES</div>
        <div><span>18</span> ACRES</div>
      </div>
      <p className="parking-tag">PREMIUM PARKING HUB</p>
      <div className="parking-types">
        <span>Tourist Buses</span>
        <span>Private Buses</span>
        <span>Trucks</span>
        <span>Lorries</span>
        <span>Fleet</span>
        <span>New Cars</span>
      </div>
    </section>
  );
};

export default ParkingSection;