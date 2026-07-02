// src/components/Footer.jsx
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top-line"></div>

      <div className="footer-container">
        {/* Brand column */}
        <div className="footer-brand">
          <div className="footer-logo">SVPH</div>
          <p className="footer-tagline">
            SVPH Premium Parking Hub empowers fleets, families, and every
            vehicle in between with secure, AI-monitored parking
            infrastructure across 18 acres in Bengaluru.
          </p>
          <div className="footer-socials">
            <a href="#" aria-label="Facebook" className="social-icon fb">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 9H15V6.5h-1.5C11.6 6.5 10.5 7.6 10.5 9.5V11H9v2.5h1.5V19H13v-5.5h1.8l.4-2.5H13V9.7c0-.5.2-.7.7-.7Z"/></svg>
            </a>
            <a href="#" aria-label="Instagram" className="social-icon ig">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm0 5.8a2.3 2.3 0 1 1 0-4.6 2.3 2.3 0 0 1 0 4.6ZM16 5H8a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3Zm1.8 11a1.8 1.8 0 0 1-1.8 1.8H8A1.8 1.8 0 0 1 6.2 16V8A1.8 1.8 0 0 1 8 6.2h8A1.8 1.8 0 0 1 17.8 8v8ZM16.3 7.2a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Z"/></svg>
            </a>
            <a href="#" aria-label="LinkedIn" className="social-icon li">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 8.5H4.56V19h2.38V8.5ZM5.75 4.5a1.38 1.38 0 1 0 0 2.76 1.38 1.38 0 0 0 0-2.76ZM19.44 19h-2.38v-5.4c0-1.29-.02-2.94-1.79-2.94-1.8 0-2.08 1.4-2.08 2.85V19h-2.38V8.5h2.28v1.43h.03c.32-.6 1.1-1.24 2.27-1.24 2.43 0 2.88 1.6 2.88 3.68V19Z"/></svg>
            </a>
            <a href="#" aria-label="YouTube" className="social-icon yt">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 8.2a2.7 2.7 0 0 0-1.9-1.9C18 6 12 6 12 6s-6 0-7.7.3A2.7 2.7 0 0 0 2.4 8.2 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .4 3.8 2.7 2.7 0 0 0 1.9 1.9C6 18 12 18 12 18s6 0 7.7-.3a2.7 2.7 0 0 0 1.9-1.9A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.4-3.8ZM10 14.7V9.3l5 2.7-5 2.7Z"/></svg>
            </a>
          </div>
        </div>

        {/* Navigation column */}
        <div className="footer-col">
          <h4>Navigation</h4>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#facilities">Facilities</a>
          <a href="#gallery">Gallery</a>
          <a href="#parking">Parking</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Quick Links column */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <a href="#booking">Book Now</a>
          <a href="#facilities">Covered Parking</a>
          <a href="#facilities">EV Charging</a>
          <a href="#facilities">Fleet Bays</a>
          <a href="#about">Surveillance</a>
        </div>

        {/* Contact card */}
        <div className="footer-contact-card">
          <span className="footer-contact-eyebrow">Head Office</span>
          <h3>Contact Information</h3>

          <div className="footer-contact-row">
            <span className="footer-icon-box loc">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>
            </span>
            <p>Biotech Park, Chandapura, Hosur Main Road, Bengaluru, Karnataka 562107</p>
          </div>

          <div className="footer-contact-row">
            <span className="footer-icon-box phone">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8 9.9a16 16 0 0 0 6 6l1.4-1.4a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.8 2Z"/></svg>
            </span>
            <div>
              <a href="tel:9741379993">97413 79993</a>
              <a href="tel:9845839992">98458 39992</a>
              <a href="tel:9448562337">94485 62337</a>
            </div>
          </div>

          <div className="footer-contact-row">
            <span className="footer-icon-box mail">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"/><path d="m3.5 6.5 8.5 6 8.5-6"/></svg>
            </span>
            <p>info@svph.in</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 SVPH — Premium Parking Hub. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;