import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const ThirdCard: React.FC = () => {
  useEffect(() => {
    // Select all sections within the ThirdCard component
    const sections = gsap.utils.toArray('.animated-section') as Element[];
    
    sections.forEach(section => {
      gsap.to(section, {
        opacity: 0,
        scale: 0.9,
        y: 50,
        scrollTrigger: {
          trigger: section,
          scrub: true,
          start: "bottom bottom",
          pin: true,
          pinSpacing: false,
        }
      });
    });

    // Cleanup function to kill ScrollTriggers on unmount
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <>
      <section className="animated-section">
        <div className="flex h-screen items-center justify-center bg-[#1C1C1C] border-t border-gray-600 shadow-sm">
          <h1 className="text-6xl text-center" style={{ 
            fontFamily: 'Clash Grotesk, sans-serif', 
            fontWeight: 500, 
            lineHeight: '140%', 
            letterSpacing: '0%' 
          }}>
            <span className="text-white">Solutions We </span>
            <span className="text-[#28A462]">Provide</span>
          </h1>
        </div>
      </section>

      <section className="animated-section">
        <div className="flex h-screen items-center justify-center bg-[#1C1C1C] border-t border-gray-600 shadow-sm">
          <h1 className="uppercase text-4xl font-bold text-white">Quality Solutions</h1>
        </div>
      </section>

      <section className="animated-section">
        <div className="flex h-screen items-center justify-center bg-[#1C1C1C] border-t border-gray-600 shadow-sm">
          <h1 className="uppercase text-4xl font-bold text-white">Innovation</h1>
        </div>
      </section>

      <section className="animated-section">
        <div className="flex h-screen items-center justify-center bg-[#1C1C1C] border-t border-gray-600 shadow-sm">
          <h1 className="uppercase text-4xl font-bold text-white">Excellence</h1>
        </div>
      </section>

      <section className="animated-section">
        <div className="flex h-screen items-center justify-center bg-[#1C1C1C] border-t border-gray-600 shadow-sm">
          <h1 className="uppercase text-4xl font-bold text-white">Results</h1>
        </div>
      </section>
    </>
  );
};

export default ThirdCard;