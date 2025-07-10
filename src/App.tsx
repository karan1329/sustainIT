import React from 'react';
import Hero from './components/Hero';
import SecondCard from './components/SecondCard';
import ThirdCard from './components/ThirdCard';
import FouthCard from './components/FouthCard';
import Footer from './components/Footer';
// import CustomCursor from './components/CustomCursor';
import FifthCard from './components/FifthCard';
import SixthCard from './components/SixthCard';
import LeadersCards from './components/LeadersCards';

function App() {
  return (
    <div className="bg-white text-black">
      {/* <CustomCursor /> */}
      <Hero />
      <SecondCard />
      <ThirdCard />
      <FouthCard />
      <FifthCard />
      <LeadersCards />
      <SixthCard />
      <Footer />
    </div>
  );
}

export default App;