import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const SecondCard: React.FC = () => {
  useEffect(() => {
    // Function to check if the viewport width is 767px or less
    function isMobile() {
      return window.innerWidth <= 767;
    }

    // Split text into individual words
    const layoutText = new SplitType(".layout484_text", { types: "words" });
    const layoutTL = gsap.timeline();

    // Define different start and end values for mobile devices
    let startValue = isMobile() ? "top 50%" : "top center";
    let endValue = isMobile() ? "bottom 90%" : "bottom center";

    layoutTL.from(layoutText.words, {
      // Initial opacity for each word
      opacity: 0.25,
      // Stagger animation of each word
      stagger: 0.1,
      scrollTrigger: { 
        trigger: ".section_layout484",
        // Trigger animation when .section_layout484 reaches certain part of the viewport
        start: startValue,
        // End animation when .section_layout484 reaches certain part of the viewport
        end: endValue,
        // Smooth transition based on scroll position
        scrub: 2
      }
    });

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill());
      if (layoutText) {
        layoutText.revert();
      }
    };
  }, []);

  return (
    <section
      className="section_layout484 py-20 md:py-32 lg:py-40 bg-gray-50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div
            className="layout484_text text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-gray-900 text-center leading-tight"
            style={{ 
              fontFamily: 'Clash Grotesk, sans-serif', 
              fontWeight: 500, 
              lineHeight: '100%', 
              letterSpacing: '0%' 
            }}
          >
            {/* Main Headline */}
            <div className="mb-8 sm:mb-12 lg:mb-16">
              <span className="text-gray-900 bold">Enterprise IT is the new carbon frontier</span>
            </div>

            {/* First Section */}
            <div className="sm:mb-6">
              <span className="text-gray-600">If the IT sector were a country, it would rank as the third-largest consumer of electricity globally,</span>
            </div>

            <div className="mb-4 sm:mb-6">
              <span className="text-gray-600">and it's growing faster than almost any other sector.</span>
            </div>

            <div className="mb-4 sm:mb-6">
              <span className="text-gray-600">Boards, investors, and regulators have noticed.</span>
            </div>

            <div className="mb-12 sm:mb-16 lg:mb-20">
              <span className="text-gray-900">Decarbonising IT isn't optional anymore, it's critical.</span>
            </div>

            {/* Second Section */}
            <div className="mb-8 sm:mb-12 lg:mb-16">
              <span className="text-gray-900">Carbon goals are easy to set but hard to deliver.</span>
            </div>

            <div className="mb-4 sm:mb-6">
              <span className="text-gray-600">Most teams still operate blindfolded, with fragmented or incomplete</span>
            </div>

            <div className="mb-4 sm:mb-6">
              <span className="text-gray-600">emissions data. Priorities conflict. Guidance is missing.</span>
            </div>

            <div className="mb-12 sm:mb-16 lg:mb-20">
              <span className="text-gray-600">Teams don't have clear, credible paths to reduce emissions without disrupting operations.</span>
            </div>

            {/* Solution Section */}
            <div className="mb-8 sm:mb-12 lg:mb-16">
              <span className="text-[#28A462]">We believe IT can do better.</span>
            </div>

            <div>
              <span className="text-gray-900">No guesswork, no disruption, just measurable results.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecondCard;