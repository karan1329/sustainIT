import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import analysisCard from '../assets/product/savings.webp';

// Stable animation targets: a fresh object every render would restart the pulse on each counter tick
const pulse = { scale: [1, 1.05, 1] };
const rest = { scale: 1 };

// Custom hook for counter animation
const useCounter = (endValue: number, duration: number = 2500, shouldStart: boolean = false, delay: number = 0) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!shouldStart || hasStarted) return;

    const startAnimation = () => {
      setHasStarted(true);
      let startTime: number;
      let animationFrame: number;
      let lastPaint = 0;

      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        
        // Easing function for smooth animation
        const easeOutCubic = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(easeOutCubic * endValue);
        // ~25 updates a second is smooth for a number and keeps the section from re-rendering every frame
        if (currentTime - lastPaint >= 40 || progress >= 1) { lastPaint = currentTime; setCount(currentValue); }

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        } else {
          setCount(endValue); // Ensure we end exactly at the target
        }
      };

      animationFrame = requestAnimationFrame(animate);

      return () => {
        if (animationFrame) {
          cancelAnimationFrame(animationFrame);
        }
      };
    };

    if (delay > 0) {
      const timeoutId = setTimeout(startAnimation, delay);
      return () => clearTimeout(timeoutId);
    } else {
      return startAnimation();
    }
  }, [endValue, duration, shouldStart, delay, hasStarted]);

  // Reset when shouldStart becomes false (for re-triggering)
  useEffect(() => {
    if (!shouldStart) {
      setCount(0);
      setHasStarted(false);
    }
  }, [shouldStart]);

  return count;
};

const FouthCard: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  // Counter hooks for each number with staggered delays
  const count120 = useCounter(5700, 2500, inView, 200);  // Start first
  const count25 = useCounter(40, 2500, inView, 600);    // Start after 600ms
  const count45 = useCounter(350, 2500, inView, 1000);   // Start after 1000ms

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="py-12 sm:py-16 md:py-20 lg:py-32 xl:py-48 bg-[#F3F6FB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Heading */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-medium text-gray-900 leading-tight px-2 sm:px-4" style={{ 
            fontFamily: 'Clash Grotesk'
          }}>
            With SustainIT, enterprises are moving from <br className="hidden sm:block" />
            passive awareness to active decarbonisation.
          </h1>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {/* Carbon Reduced Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 lg:col-span-2 relative overflow-hidden"
          >
            <div className="pr-4 sm:pr-8 md:pr-16 lg:pr-32 relative z-10">
              {/* Left Side - 120 tons section */}
              <div>
                <div className="mb-4 sm:mb-6 mt-4 sm:mt-8">
                  <motion.h2 
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-green-600 mb-1"
                    animate={count120 > 0 ? pulse : rest}
                    transition={{ duration: 0.3 }}
                  >
                    {count120.toLocaleString('en-US')} t
                  </motion.h2>
                  <p className="text-lg sm:text-xl font-semibold text-green-600 mb-3 sm:mb-4">Carbon made visible</p>
                </div>
                <p className="text-[#95959D] leading-relaxed text-sm">
                  <span className="text-base sm:text-lg text-[#1C1C1C]" style={{ fontFamily: 'Clash Grotesk', fontWeight: 500, lineHeight: '120%', letterSpacing: '0%' }}>A year, across four client estates</span><br />
                  devices, cloud, GPUs and IT vendors, <br className="hidden sm:block" />
                  measured in one inventory for each.
                </p>
              </div>
            </div>

            {/* Mobile Image - Below text */}
            <div className="block lg:hidden mt-6 -mr-6 sm:-mr-8 -mb-6 sm:-mb-8">
              <img src={analysisCard} alt="SustainIT recommendations screen with open carbon and cost savings" className="w-full h-auto object-contain object-right"/>
            </div>

            {/* Desktop Image - Absolute positioned at bottom right */}
            <div className="hidden lg:block absolute bottom-0 right-0 w-32 sm:w-40 md:w-48 lg:w-[394px]">
              <img src={analysisCard} alt="SustainIT recommendations screen with open carbon and cost savings" className="w-full h-full object-contain"/>
            </div>
          </motion.div>

          {/* Cut Cloud Emissions Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-gray-900 rounded-xl sm:rounded-2xl lg:rounded-3xl p-6 sm:p-8 text-white shadow-lg"
          >
            <div className="mb-4 sm:mb-6">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-medium mb-3 sm:mb-4">Savings identified</h3>
              <div className="flex items-baseline">
                <motion.span 
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold"
                  animate={count25 > 0 ? pulse : rest}
                  transition={{ duration: 0.3 }}
                >
                  {count25}%
                </motion.span>
              </div>
            </div>
            <div className="mt-6 sm:mt-8">
              <h4 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">Of the carbon we measured</h4>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                Came with a net saving opportunity, about 2,300 tCO2e a year. Most of it is unglamorous work like keeping laptops longer, right-sizing cloud and AI models, and questioning high-footprint vendors.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Impact Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="px-4 sm:px-8 md:px-12 lg:px-24"
        >
          {/* Mobile Layout */}
          <div className="block lg:hidden space-y-6">
            {/* Sustainability Impact Title */}
            <div className="text-center" style={{ fontFamily: 'Clash Grotesk', fontWeight: 500, lineHeight: '120%', letterSpacing: '0%' }}>
              <h3 className="text-lg sm:text-xl md:text-2xl font-medium">Net cost savings</h3>
              <p className="text-xl sm:text-2xl">found, a year</p>
            </div>
            
            {/* 45% - Center */}
            <div className="text-center" style={{ fontFamily: 'Clash Grotesk', fontWeight: 500, lineHeight: '150%', letterSpacing: '0%' }}>
              <motion.span 
                className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900"
                animate={count45 > 0 ? pulse : rest}
                transition={{ duration: 0.3 }}
              >
                ${count45}k
              </motion.span>
            </div>
            
            {/* Description */}
            <div className="text-center max-w-md mx-auto">
              <h3 className="text-base sm:text-lg font-semibold text-[#1C1C1C] mb-2" style={{ fontFamily: 'Manrope', fontWeight: 700, lineHeight: '120%', letterSpacing: '0%' }}>
                The common thread:
              </h3>
              <p className="text-[#595959] leading-relaxed text-sm sm:text-base" style={{ fontFamily: 'Manrope', fontWeight: 400, lineHeight: '120%', letterSpacing: '0%' }}>
                IT isn't just part of the sustainability conversation. It's the core of it.
              </p>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden lg:flex items-center justify-between">
            {/* Left Side - Sustainability Impact */}
            <div className="flex-shrink-0 self-end" style={{ fontFamily: 'Clash Grotesk', fontWeight: 500, lineHeight: '120%', letterSpacing: '0%' }}>
              <h3 className="text-lg md:text-2xl font-medium">Net cost savings</h3>
              <p className="leading-relaxed text-2xl text-right">found, a year</p>
            </div>
            
            {/* Center - 45% */}
            <div className="text-center mx-8" style={{ fontFamily: 'Clash Grotesk', fontWeight: 500, lineHeight: '150%', letterSpacing: '0%' }}>
              <div className="flex items-baseline justify-center">
                <motion.span 
                  className="text-6xl md:text-7xl lg:text-8xl font-bold text-gray-900"
                  animate={count45 > 0 ? pulse : rest}
                  transition={{ duration: 0.3 }}
                >
                  ${count45}k
                </motion.span>
              </div>
            </div>
            
            {/* Right Side - Description */}
            <div className="flex-1 max-w-md">
              <h3 className="text-lg font-semibold text-[#1C1C1C] mb-2" style={{ fontFamily: 'Manrope', fontWeight: 700, lineHeight: '120%', letterSpacing: '0%' }}>The common thread:</h3>
              <p className="text-[#595959] leading-relaxed text-md" style={{ fontFamily: 'Manrope', fontWeight: 400, lineHeight: '120%', letterSpacing: '0%' }}>
                IT isn't just part of the sustainability <br />conversation. It's the core of it.
              </p>
            </div>
          </div>
        </motion.div>
        <p className="mt-10 text-center text-xs text-[#95959D]">
          Carbon and savings opportunities identified across four client engagements, in US dollars and tonnes of CO2e a year. Opportunities, not reductions already made.
        </p>
      </div>
    </motion.section>
  );
};

export default FouthCard;