import React from 'react';
import Hero from './components/Hero';
import SecondCard from './components/SecondCard';
import ThirdCard from './components/ThirdCard';
import FouthCard from './components/FouthCard';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import FifthCard from './components/FifthCard';
import SixthCard from './components/SixthCard';

function App() {
  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden">
      <CustomCursor />
      <Hero />
      <SecondCard />
      <ThirdCard />
      <FouthCard />
      <FifthCard />
      <SixthCard />
      <Footer />
    </div>
  );
}

export default App;