// pages/About.jsx
import React from 'react';
import AboutSection from '../components/AboutSection';
import WhyChooseSection from '../components/WhyChooseSection';
import StatsSection from '../components/StatsSection';

const About = () => {
  return (
    <>
      <StatsSection />
      <AboutSection />
      <WhyChooseSection />
    </>
  );
};

export default About;