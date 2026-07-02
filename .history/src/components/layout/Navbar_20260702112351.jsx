// components/Navbar.jsx (with Link from react-router-dom)
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">SVPH</Link>
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
          <Link to="/facilities" onClick={() => setIsOpen(false)}>Facilities</Link>
          <Link to="/parking" onClick={() => setIsOpen(false)}>Parking</Link>
          <Link to="/location" onClick={() => setIsOpen(false)}>Location</Link>
          <Link to="/contact" className="nav-cta" onClick={() => setIsOpen(false)}>Book Now</Link>
        </div>
        <div className="nav-hamburger" onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;