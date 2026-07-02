// src/components/Footer.jsx
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h3>SVPH</h3>
          <p>Premium Parking Hub</p>
        </div>
        <div className="footer-links">
          <div>
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#facilities">Facilities</a>
            <a href="#parking">Parking</a>
          </div>
          <div>
            <h4>Contact</h4>
            <a href="tel:9741379993">9741379993</a>
            <a href="tel:9845839992">98458 39992</a>
            <a href="tel:9448562337">9448562337</a>
          </div>
          <div>
            <h4>Location</h4>
            <p>Biotech Park, Chandapura</p>
            <p>Bengaluru, Karnataka 562107</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 SVPH. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;