// src/components/Navbar.jsx
import React, { useState } from 'react';
import { Link } from "react-router-dom";
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">SVPH</div>
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
         <Link to="/">Home</Link>
<Link to="/about">About</Link>
<Link to="/facilities">Facilities</Link>
<Link to="/parking">Parking</Link>
<Link to="/location">Location</Link>
<Link to="/contact" className="nav-cta">
  Book Now
</Link>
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