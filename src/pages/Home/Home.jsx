// pages/Home.jsx
import React from 'react';
import HeroSection from '../components/HeroSection';
import StatsSection from '../components/StatsSection';
import AboutSection from '../components/AboutSection';
import FacilitiesSection from '../components/FacilitiesSection';
import InfrastructureSection from '../components/InfrastructureSection';
import RestaurantSection from '../components/RestaurantSection';
import SecuritySection from '../components/SecuritySection';
import ParkingSection from '../components/ParkingSection';
import LocationSection from '../components/LocationSection';
import WhyChooseSection from '../components/WhyChooseSection';
import CTASection from '../components/CTASection';

const Home = () => {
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

export default Home;