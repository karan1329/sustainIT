import React from 'react';
import HeroSection from '../components/about/HeroSection';
import ImpactSection from '../components/about/ImpactSection';
import IkigaiSection from '../components/about/IkigaiSection';
import DriveSection from '../components/about/DriveSection';
import MissionSection from '../components/about/MissionSection';
import CtaSection from '../components/about/CtaSection';

const About: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#1C1C1C] text-white">
      <HeroSection />
      <ImpactSection />
      <IkigaiSection />
      <DriveSection />
      <MissionSection />
      <CtaSection />
    </div>
  );
};

export default About; 