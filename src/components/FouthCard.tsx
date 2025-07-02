import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import analysisCard from '../assets/analysis_card.svg';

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

      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        
        // Easing function for smooth animation
        const easeOutCubic = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(easeOutCubic * endValue);
        setCount(currentValue);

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
  const count120 = useCounter(120, 2500, inView, 200);  // Start first
  const count25 = useCounter(25, 2500, inView, 600);    // Start after 600ms
  const count45 = useCounter(45, 2500, inView, 1000);   // Start after 1000ms

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="py-16 md:py-24 lg:py-48 bg-[#F3F6FB]"
    >
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
        {/* Main Heading */}
        <div className="text-center mb-16 sm:mb-20">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium text-gray-900 leading-tight px-4" style={{ 
            fontFamily: 'Clash Grotesk'
          }}>
            With Sustain IT, enterprises are moving from<br />
            passive awareness to active decarbonization.
          </h1>
        </div>

        {/* Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Carbon Reduced Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 lg:col-span-2 relative"
          >
            <div className="pr-32">
              {/* Left Side - 120 tons section */}
              <div>
                <div className="mb-6 mt-8">
                  <motion.h2 
                    className="text-5xl md:text-6xl font-bold text-green-600 mb-1"
                    animate={{ 
                      scale: count120 > 0 ? [1, 1.05, 1] : 1,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {count120} tons
                  </motion.h2>
                  <p className="text-xl font-semibold text-green-600 mb-4">Carbon Reduced</p>
                </div>
                <p className="text-[#95959D] leading-relaxed text-sm">
                  <span  className="text-lg text-[#1C1C1C]" style={{ fontFamily: 'Clash Grotesk', fontWeight: 500, lineHeight: '120%', letterSpacing: '0%' }}>Sustain IT empowers enterprises</span><br />
                  to shift from passive sustainability awareness<br />
                  to proactive decarbonization and measurable<br />
                  action.
                </p>
              </div>
            </div>

            {/* Image positioned at bottom right */}
            <div className="absolute bottom-0 right-0">
              <img src={analysisCard} alt="Analysis Card" className="w-full h-full object-contain"/>
            </div>
          </motion.div>

          {/* Cut Cloud Emissions Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-gray-900 rounded-3xl p-8 text-white shadow-lg"
          >
            <div className="mb-6">
              <h3 className="text-2xl md:text-3xl font-medium mb-4">Cut cloud emissions</h3>
              <div className="flex items-baseline">
                <span className="text-lg text-gray-300 mr-2">up to</span>
                <motion.span 
                  className="text-5xl md:text-6xl lg:text-7xl font-bold"
                  animate={{ 
                    scale: count25 > 0 ? [1, 1.05, 1] : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {count25}%
                </motion.span>
              </div>
            </div>
            <div className="mt-8">
              <h4 className="text-xl font-semibold mb-3">Real Results, Real Reductions</h4>
              <p className="text-gray-300 leading-relaxed">
                Others found that their procurement choices mattered more than anything else.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Impact Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="px-24"
        >
          <div className="flex items-center justify-between">
            {/* Left Side - Sustainability Impact */}
            <div className="flex-shrink-0 self-end" style={{ fontFamily: 'Clash Grotesk', fontWeight: 500, lineHeight: '120%', letterSpacing: '0%' }}>
              <h3 className="text-lg md:text-2xl font-medium">Sustainability Impact</h3>
              <p className="leading-relaxed text-2xl text-right">up to</p>
            </div>
            
            {/* Center - 45% */}
            <div className="text-center mx-8" style={{ fontFamily: 'Clash Grotesk', fontWeight: 500, lineHeight: '150%', letterSpacing: '0%' }}>
              <div className="flex items-baseline justify-center">
                <motion.span 
                  className="text-6xl md:text-7xl lg:text-8xl font-bold text-gray-900"
                  animate={{ 
                    scale: count45 > 0 ? [1, 1.05, 1] : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {count45}%
                </motion.span>
              </div>
            </div>
            
            {/* Right Side - Description */}
            <div className="flex-1 max-w-md">
              <h3 className="text-lg font-semibold text-[#1C1C1C] mb-2" style={{ fontFamily: 'Manrope', fontWeight: 700, lineHeight: '120%', letterSpacing: '0%' }}>Everyone walked away knowing one thing:</h3>
              <p className="text-[#595959] leading-relaxed text-md" style={{ fontFamily: 'Manrope', fontWeight: 400, lineHeight: '120%', letterSpacing: '0%' }}>
                IT isn't just part of the sustainability <br />conversation. It's the core of it.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default FouthCard;