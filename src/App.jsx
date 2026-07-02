// App.jsx (with Navbar)
import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';
import AboutSection from './components/AboutSection';
import FacilitiesSection from './components/FacilitiesSection';
import GalllerySection from './components/GallerySection';
import InfrastructureSection from './components/InfrastructureSection';
import RestaurantSection from './components/RestaurantSection';
import SecuritySection from './components/SecuritySection';
import ParkingSection from './components/ParkingSection';
import LocationSection from './components/LocationSection';
import WhyChooseSection from './components/WhyChooseSection';
import CTASection from './components/CTASection';

import React from 'react';
import './App.css';

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';
import AboutSection from './components/AboutSection';
import FacilitiesSection from './components/FacilitiesSection';
import GallerySection from './components/GallerySection';
import InfrastructureSection from './components/InfrastructureSection';
import RestaurantSection from './components/RestaurantSection';
import SecuritySection from './components/SecuritySection';
import ParkingSection from './components/ParkingSection';
import LocationSection from './components/LocationSection';
import WhyChooseSection from './components/WhyChooseSection';
import CTASection from './components/CTASection';

function App() {
  return (
    <div className="App">
      <Navbar />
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
    </div>
  );
}

export default App;