import React from 'react';
import Hero from '../components/Hero';
import SecondCard from '../components/SecondCard';
import ThirdCard from '../components/ThirdCard';
import FouthCard from '../components/FouthCard';
import FifthCard from '../components/FifthCard';
import SixthCard from '../components/SixthCard';
import LeadersCards from '../components/LeadersCards';

const Home: React.FC = () => {
  return (
    <div className="bg-white text-black">
      <Hero />
      <SecondCard />
      <ThirdCard />
      <FouthCard />
      <FifthCard />
      <LeadersCards />
      <SixthCard />
    </div>
  );
};

export default Home; 