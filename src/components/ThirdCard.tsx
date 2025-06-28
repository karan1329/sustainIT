import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image1 from '../assets/image1.svg';
import Image2 from '../assets/image2.svg';
import Image3 from '../assets/image3.svg';
import Image4 from '../assets/image4.svg';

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
                <img src={Image2} alt="Cost-efficient" className="w-40 lg:w-full max-w-2xl" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left mb-4">Cost-efficient</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed">
                  We are a team of innovators who are passionate about creating solutions that are not only functional but also beautiful.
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
                <img src={Image1} alt="Cost-efficient" className="w-40 lg:w-full max-w-2xl" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left mb-4">Cost-efficient</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed">
                  We are a team of innovators who are passionate about creating solutions that are not only functional but also beautiful.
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
                <img src={Image3} alt="Cost-efficient" className="w-40 lg:w-full max-w-2xl" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left mb-4">Cost-efficient</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed">
                  We are a team of innovators who are passionate about creating solutions that are not only functional but also beautiful.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="">
        <div className="flex h-screen items-center justify-center bg-[#1C1C1C] border-t border-gray-600 shadow-sm px-4">
          <div className="max-w-6xl mx-auto w-full">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
              {/* Left Side - Image */}
              <div className="flex-1 flex justify-center lg:justify-end">
                <img src={Image4} alt="Cost-efficient" className="w-40 lg:w-full max-w-2xl" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left mb-4">Cost-efficient</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed">
                  We are a team of innovators who are passionate about creating solutions that are not only functional but also beautiful.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="">
         <div className="flex h-[500px] items-center justify-center bg-[#1C1C1C] border-t border-gray-600 shadow-sm px-4">
           <div className="mx-auto w-full p-24 items-center justify-center">
                <h1 className="text-6xl text-center" style={{ 
                   fontFamily: 'Clash Grotesk, sans-serif', 
                   fontWeight: 600, 
                   lineHeight: '140%', 
                   letterSpacing: '0%' 
                 }}>
                   <span className="text-white">“ No fluff. </span>
                   <span className="text-[#28A462] bold">No greenwashing”</span>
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