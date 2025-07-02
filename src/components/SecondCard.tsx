import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { motion } from 'framer-motion';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const SecondCard: React.FC = () => {
  // Animation states
  const [sectionColors, setSectionColors] = useState({
    section1: '#1f2937', // gray-900
    section2: '#6b7280', // gray-600
    section3: '#6b7280', // gray-600
    section4: '#28A462'  // green
  });

  // Function to generate random colors
  const getRandomColor = () => {
    const colors = [
      '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', 
      '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9',
      '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef',
      '#ec4899', '#f43f5e', '#28A462', '#1f2937', '#6b7280'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  // Function to change section color
  const changeSectionColor = (sectionKey: string) => {
    setSectionColors(prev => ({
      ...prev,
      [sectionKey]: getRandomColor()
    }));
  };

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
      opacity: 0.05,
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
          <div className="layout484_text">
            {/* Main Headline - Section 1 */}
            <motion.div 
              className="mb-12 sm:mb-16 lg:mb-20"
              whileHover={{ scale: 1.05 }}
              onClick={() => changeSectionColor('section1')}
              style={{ cursor: 'pointer' }}
            >
              <motion.span 
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-center leading-tight block"
                style={{ 
                  fontFamily: 'Clash Grotesk, sans-serif', 
                  fontWeight: 500, 
                  lineHeight: '120%', 
                  letterSpacing: '0%'
                }}
                animate={{ color: sectionColors.section1 }}
                transition={{ duration: 0.3 }}
              >
                Enterprise IT is the new carbon frontier
              </motion.span>
            </motion.div>

            {/* First Content Section - Section 2 */}
            <motion.div 
              className="mb-12 sm:mb-16 lg:mb-20"
              whileHover={{ scale: 1.05 }}
              onClick={() => changeSectionColor('section2')}
              style={{ cursor: 'pointer' }}
            >
              <motion.div className="mb-4 sm:mb-6">
                <motion.span 
                  className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-center leading-relaxed block"
                  style={{ 
                    fontFamily: 'Clash Grotesk, sans-serif', 
                    fontWeight: 400, 
                    lineHeight: '140%', 
                    letterSpacing: '0%',
                    color: sectionColors.section2
                  }}
                  animate={{ color: sectionColors.section2 }}
                  transition={{ duration: 0.3 }}
                >
                  If the IT sector were a country, it would rank as the third-largest consumer of electricity globally,
                </motion.span>
              </motion.div>

              <motion.div className="mb-4 sm:mb-6">
                <motion.span 
                  className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-center leading-relaxed block"
                  style={{ 
                    fontFamily: 'Clash Grotesk, sans-serif', 
                    fontWeight: 400, 
                    lineHeight: '140%', 
                    letterSpacing: '0%',
                    color: sectionColors.section2
                  }}
                  animate={{ color: sectionColors.section2 }}
                  transition={{ duration: 0.3 }}
                >
                  and it's growing faster than almost any other sector.
                </motion.span>
              </motion.div>

              <motion.div className="mb-4 sm:mb-6">
                <motion.span 
                  className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-center leading-relaxed block"
                  style={{ 
                    fontFamily: 'Clash Grotesk, sans-serif', 
                    fontWeight: 400, 
                    lineHeight: '140%', 
                    letterSpacing: '0%',
                    color: sectionColors.section2
                  }}
                  animate={{ color: sectionColors.section2 }}
                  transition={{ duration: 0.3 }}
                >
                  Boards, investors, and regulators have noticed.
                </motion.span>
              </motion.div>

              <motion.div>
                <motion.span 
                  className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-center leading-relaxed block"
                  style={{ 
                    fontFamily: 'Clash Grotesk, sans-serif', 
                    fontWeight: 400, 
                    lineHeight: '130%', 
                    letterSpacing: '0%',
                    color: sectionColors.section2
                  }}
                  animate={{ color: sectionColors.section2 }}
                  transition={{ duration: 0.3 }}
                >
                  Decarbonising IT isn't optional anymore, it's critical.
                </motion.span>
              </motion.div>
            </motion.div>

            {/* Problem Section - Section 3 */}
            <motion.div 
              className="mb-12 sm:mb-16 lg:mb-20"
              whileHover={{ scale: 1.05 }}
              onClick={() => changeSectionColor('section3')}
              style={{ cursor: 'pointer' }}
            >
              <motion.div className="mb-8 sm:mb-12 lg:mb-16">
                <motion.span 
                  className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold text-center leading-tight block"
                  style={{ 
                    fontFamily: 'Clash Grotesk, sans-serif', 
                    fontWeight: 500, 
                    lineHeight: '130%', 
                    letterSpacing: '0%',
                    color: sectionColors.section3
                  }}
                  animate={{ color: sectionColors.section3 }}
                  transition={{ duration: 0.3 }}
                >
                  Carbon goals are easy to set but hard to deliver.
                </motion.span>
              </motion.div>

              <motion.div className="mb-4 sm:mb-6">
                <motion.span 
                  className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-center leading-relaxed block"
                  style={{ 
                    fontFamily: 'Clash Grotesk, sans-serif', 
                    fontWeight: 400, 
                    lineHeight: '140%', 
                    letterSpacing: '0%',
                    color: sectionColors.section3
                  }}
                  animate={{ color: sectionColors.section3 }}
                  transition={{ duration: 0.3 }}
                >
                  Most teams still operate blindfolded, with fragmented or incomplete
                </motion.span>
              </motion.div>

              <motion.div className="mb-4 sm:mb-6">
                <motion.span 
                  className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-center leading-relaxed block"
                  style={{ 
                    fontFamily: 'Clash Grotesk, sans-serif', 
                    fontWeight: 400, 
                    lineHeight: '140%', 
                    letterSpacing: '0%',
                    color: sectionColors.section3
                  }}
                  animate={{ color: sectionColors.section3 }}
                  transition={{ duration: 0.3 }}
                >
                  emissions data. Priorities conflict. Guidance is missing.
                </motion.span>
              </motion.div>

              <motion.div>
                <motion.span 
                  className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-center leading-relaxed block"
                  style={{ 
                    fontFamily: 'Clash Grotesk, sans-serif', 
                    fontWeight: 400, 
                    lineHeight: '140%', 
                    letterSpacing: '0%',
                    color: sectionColors.section3
                  }}
                  animate={{ color: sectionColors.section3 }}
                  transition={{ duration: 0.3 }}
                >
                  Teams don't have clear, credible paths to reduce emissions without disrupting operations.
                </motion.span>
              </motion.div>
            </motion.div>

            {/* Solution Section - Section 4 */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              onClick={() => changeSectionColor('section4')}
              style={{ cursor: 'pointer' }}
            >
              <motion.div className="mb-8 sm:mb-12 lg:mb-16">
                <motion.span 
                  className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold text-center leading-tight block"
                  style={{ 
                    fontFamily: 'Clash Grotesk, sans-serif', 
                    fontWeight: 500, 
                    lineHeight: '130%', 
                    letterSpacing: '0%',
                    color: sectionColors.section4
                  }}
                  animate={{ color: sectionColors.section4 }}
                  transition={{ duration: 0.3 }}
                >
                  We believe IT can do better.
                </motion.span>
              </motion.div>

              <motion.div>
                <motion.span 
                  className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold text-center leading-tight block"
                  style={{ 
                    fontFamily: 'Clash Grotesk, sans-serif', 
                    fontWeight: 500, 
                    lineHeight: '130%', 
                    letterSpacing: '0%',
                    color: '#1f2937'
                  }}
                  whileHover={{ scale: 1.05, color: sectionColors.section4 }}
                >
                  No guesswork, no disruption, just measurable results.
                </motion.span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecondCard;