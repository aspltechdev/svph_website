// main.jsx - This is your entry point file
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';

// Import all components with correct paths
import Navbar from "./components/layout/Navbar";
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import StatsSection from './components/sections/StatsSection';
import AboutSection from './components/sections/AboutSection';
import FacilitiesSection from './components/sections/FacilitiesSection';
import GallerySection from './components/sections/GallerySection';
import InfrastructureSection from './components/sections/InfrastructureSection';
import RestaurantSection from './components/sections/RestaurantSection';
import SecuritySection from './components/sections/SecuritySection';
import ParkingSection from './components/sections/ParkingSection';
import LocationSection from './components/sections/LocationSection';
import WhyChooseSection from './components/sections/WhyChooseSection';
import CTASection from './components/sections/CTASection';

// Homepage Component
const HomePage = () => {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <FacilitiesSection />
      <GallerySection />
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

// Main App Component
const App = () => {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
};

// Render the app
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);