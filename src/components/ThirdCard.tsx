import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image1 from '../assets/image1.svg';
import Image2 from '../assets/image2.svg';
import Image3 from '../assets/image3.svg';
import Image4 from '../assets/image4.svg';
import Image5 from '../assets/image5.svg';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const ThirdCard: React.FC = () => {
  useEffect(() => {
    // Select only the animated sections (starting from third section)
    const sections = gsap.utils.toArray('.animated-section') as Element[];
    
    sections.forEach((section, index) => {
      gsap.to(section, {
        scrollTrigger: {
          trigger: section,
          scrub: 1,
          start: "top top",
          end: "bottom top",
          pin: true,
          pinSpacing: false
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
        {/* First section */}
        <section className="">
         <div className="flex h-[400px] items-center justify-between bg-[#1C1C1C] border-t border-gray-600 shadow-sm px-4">
           <div className="mx-auto w-full p-24">
             <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
               {/* Left Section */}
               <div className="flex-1 flex flex-col justify-center">
                 <div className="text-white text-center lg:text-left" style={{ 
                   fontFamily: 'Clash Grotesk, sans-serif', 
                   fontWeight: 500, 
                   lineHeight: '140%', 
                   letterSpacing: '0%' 
                 }}>
                   <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">We start with visibility</span>
                   <br />
                   <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">and move toward action.</span>
                 </div>
               </div>
               
               {/* Right Section */}
               <div className="flex-1 flex flex-col justify-center lg:pl-8">
                 <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed">
                   Sustain IT is built for CIOs, IT architects, sustainability leaders, and cloud teams who want to do more than guess.
                 </p>
               </div>
             </div>
           </div>
         </div>
       </section>

      <section className="animated-section">
        <div className="flex h-screen items-center justify-center bg-[#1C1C1C] border-t border-gray-600 shadow-sm px-4">
          <div className="max-w-6xl mx-auto w-full">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
              {/* Left Side - Image */}
              <div className="flex-1 flex justify-center lg:justify-end">
                <img src={Image2} alt="Unified IT Emissions Dashboard" className="w-40 lg:w-full max-w-2xl" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left mb-4">Unified IT Emissions Dashboard</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed">
                Gain instant visibility into carbon, cost, and compliance across cloud and endpoint infrastructure—eliminating data silos and uncertainty.                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Third section - stacking starts here */}
      <section className="animated-section">
        <div className="flex h-screen items-center justify-center bg-[#1C1C1C] border-t border-gray-600 shadow-sm px-4">
          <div className="max-w-6xl mx-auto w-full">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
              {/* Left Side - Image */}
              <div className="flex-1 flex justify-center lg:justify-end">
                <img src={Image1} alt="Data-Driven Baselines" className="w-40 lg:w-full max-w-2xl" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left mb-4">Data-Driven Baselines</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed">
                Establish a clear carbon footprint baseline using real operational data, enabling accurate benchmarking and progress tracking.                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fourth section */}
      <section className="animated-section">
        <div className="flex h-screen items-center justify-center bg-[#1C1C1C] border-t border-gray-600 shadow-sm px-4">
          <div className="max-w-6xl mx-auto w-full">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
              {/* Left Side - Image */}
              <div className="flex-1 flex justify-center lg:justify-end">
                <img src={Image3} alt="Automated Compliance Insights" className="w-40 lg:w-full max-w-2xl" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left mb-4">Automated Compliance Insights</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed">
                  Identify relevant ESRS disclosures and generate audit-ready reports—turning visibility into regulatory action with zero manual effort.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fifth section */}
      <section className="animated-section">
        <div className="flex h-screen items-center justify-center bg-[#1C1C1C] border-t border-gray-600 shadow-sm px-4">
          <div className="max-w-6xl mx-auto w-full">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
              {/* Left Side - Image */}
              <div className="flex-1 flex justify-center lg:justify-end">
                <img src={Image4} alt="Track Progress Toward Net-Zero" className="w-40 lg:w-full max-w-2xl" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left mb-4">Track Progress Toward Net-Zero</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed">
                  Convert visibility into measurable action plans with milestone-based tracking, helping you move confidently toward sustainability goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sixth section */}
      <section className="">
        <div className="flex h-screen items-center justify-center bg-[#1C1C1C] border-t border-gray-600 shadow-sm px-4">
          <div className="max-w-6xl mx-auto w-full">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
              {/* Left Side - Image */}
              <div className="flex-1 flex justify-center lg:justify-end">
                <img src={Image5} alt="Compliance That Writes Itself" className="w-40 lg:w-full max-w-2xl" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left mb-4">Compliance That Writes Itself</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed">
                Using our Double Materiality engine, the platform decoded complex ESRS requirements and translated them into relevant, pre-tagged IT disclosures.                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final section */}
      <section className="">
         <div className="flex h-[500px] items-center justify-center bg-[#1C1C1C] shadow-sm px-4">
           <div className="mx-auto w-full p-24 items-center justify-center">
                <h1 className="text-6xl text-center" style={{ 
                   fontFamily: 'Clash Grotesk, sans-serif', 
                   fontWeight: 600, 
                   lineHeight: '140%', 
                   letterSpacing: '0%' 
                 }}>
                   <span className="text-white">" No fluff. </span>
                   <span className="text-[#28A462] bold">No greenwashing"</span>
                </h1>
                <p className="text-white text-center text-base sm:text-lg lg:text-xl leading-relaxed">
                  Just real decisions backed by real data.
                </p>
                <div className="flex items-center justify-center gap-2 text-center text-base sm:text-lg lg:text-2xl">
                  <span className="text-[#28A462]">auditable,</span>
                  <span className="text-[#28A462]">transparent</span>
                  <span className="text-white">and</span>
                  <span className="text-[#28A462]">actionable.</span>
                </div>
              </div>
           </div>
       </section>
    </>
  );
};

export default ThirdCard;