// AppRoutes.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Import all sections
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';
import AboutSection from './components/AboutSection';
import FacilitiesSection from './components/FacilitiesSection';
import InfrastructureSection from './components/InfrastructureSection';
import RestaurantSection from './components/RestaurantSection';
import SecuritySection from './components/SecuritySection';
import ParkingSection from './components/ParkingSection';
import LocationSection from './components/LocationSection';
import WhyChooseSection from './components/WhyChooseSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

// Import page components (if you want separate pages)
// import Home from './pages/Home';
// import About from './pages/About';
// import Facilities from './pages/Facilities';
// import Parking from './pages/Parking';
// import Contact from './pages/Contact';

// Main Homepage Component
const HomePage = () => {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <FacilitiesSection />
      <InfrastructureSection />
      <RestaurantSection />
      <SecuritySection />
      <ParkingSection />
      <LocationSection />
      <WhyChooseSection />
      <CTASection />
    </>
  );
};

// Option 1: Single Page Application (All sections on one page)
const AppRoutes = () => {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          {/* If you want separate pages, uncomment these */}
          {/* <Route path="/about" element={<About />} /> */}
          {/* <Route path="/facilities" element={<Facilities />} /> */}
          {/* <Route path="/parking" element={<Parking />} /> */}
          {/* <Route path="/contact" element={<Contact />} /> */}
        </Routes>
        <Footer />
      </div>
    </Router>
  );
};

export default AppRoutes;