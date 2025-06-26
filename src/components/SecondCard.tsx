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
      className="section_layout484 py-40 md:py-48 lg:py-56 bg-gray-50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div
            className="layout484_text text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-gray-900 space-y-2 text-center"
            style={{ 
              fontFamily: 'Clash Grotesk, sans-serif', 
              fontWeight: 500, 
              lineHeight: '140%', 
              letterSpacing: '0%' 
            }}
          >
            <div className="mb-4">
              <span className="text-green-600">Unused licenses, outdated assets,</span>
            </div>
            <div className="mb-4">
              <span className="text-gray-900">and excess infrastructure waste</span>
            </div>
            <div className="mb-4">
              <span className="text-gray-900">money and harm the planet.</span>
            </div>
            <div className="mb-4 mt-8">
              <span className="text-gray-900">Sustain IT helps you </span>
              <span className="text-green-600">track</span>
              <span className="text-gray-900">, cut, and</span>
            </div>
            <div className="mb-4">
              <span className="text-green-600">report</span>
              <span className="text-gray-900"> IT costs and </span>
              <span className="text-green-600">carbon impact</span>
              <span className="text-gray-900">.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecondCard;