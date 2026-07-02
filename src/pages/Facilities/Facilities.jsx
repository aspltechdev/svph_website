// pages/Facilities.jsx
import React from 'react';
import FacilitiesSection from '../components/FacilitiesSection';
import InfrastructureSection from '../components/InfrastructureSection';
import RestaurantSection from '../components/RestaurantSection';
import ParkingSection from '../components/ParkingSection';

const Facilities = () => {
  return (
    <>
      <FacilitiesSection />
      <InfrastructureSection />
      <RestaurantSection />
      <ParkingSection />
    </>
  );
};

export default Facilities;