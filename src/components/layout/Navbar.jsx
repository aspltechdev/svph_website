import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="logo">
          <NavLink to="/">SVPH</NavLink>
        </div>

        {/* Navigation Links */}
        <nav className="nav-links">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            About
          </NavLink>

          <NavLink
            to="/facilities"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Facilities
          </NavLink>

          <NavLink
            to="/gallery"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Gallery
          </NavLink>

          <NavLink
            to="/parking"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Parking
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Contact
          </NavLink>
        </nav>

        {/* Book Now Button */}
        <div className="book-btn">
          <NavLink to="/booking" className="book-now-btn">
            Book Now
          </NavLink>
        </div>
      </div>
    </header>
  );
};

export default Navbar;