// pages/Parking.jsx
import React from 'react';
import ParkingSection from '../components/ParkingSection';
import SecuritySection from '../components/SecuritySection';
import LocationSection from '../components/LocationSection';
import CTASection from '../components/CTASection';

const Parking = () => {
  return (
    <>
      <ParkingSection />
      <SecuritySection />
      <LocationSection />
      <CTASection />
    </>
  );
};

export default Parking;