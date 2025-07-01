import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const FouthCard: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="py-20 md:py-32 lg:py-40 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 lg:col-span-2"
          >
            <div className="flex gap-8">
              {/* Left Side - 120 tons section */}
              <div className="flex-1">
                <div className="mb-6">
                  <h2 className="text-5xl md:text-6xl font-bold text-green-600 mb-1">120 tons</h2>
                  <p className="text-xl font-semibold text-green-600 mb-4">Carbon Reduced</p>
                </div>
                <p className="text-gray-700 leading-relaxed text-sm">
                  Sustain IT empowers enterprises<br />
                  to shift from passive sustainability awareness<br />
                  to proactive decarbonization and measurable<br />
                  action.
                </p>
              </div>

              {/* Right Side - Analytics Section */}
              <div className="flex-1">
                <div className="space-y-6">
                  <div className="border-b border-gray-100 pb-4">
                    <p className="text-sm font-medium text-gray-900">Analysis</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    {/* Compliance */}
                    <div>
                      <p className="text-xs text-gray-500 mb-2">Compliance</p>
                      <div className="flex items-baseline space-x-2">
                        <p className="text-2xl font-bold text-gray-900">99.9%</p>
                        <p className="text-xs text-green-600 font-medium">+6.04% ↗</p>
                      </div>
                    </div>
                    
                    {/* Carbon Credits & Offset Strategy */}
                    <div>
                      <p className="text-xs text-gray-500 mb-3">Carbon Credits & Offset Strategy</p>
                      <div className="flex items-end space-x-1">
                        <div className="bg-green-500 w-4 h-12 rounded-sm"></div>
                        <div className="bg-green-400 w-4 h-16 rounded-sm"></div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-400 mt-1">
                        <span>30M</span>
                        <span>50M</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Energy Usage */}
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-500 mb-2">Energy Usage</p>
                    <p className="text-xl font-bold text-green-600">4.5 GWh</p>
                  </div>
                </div>
              </div>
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
              <h3 className="text-xl md:text-2xl font-medium mb-4">Cut cloud emissions</h3>
              <div className="flex items-baseline">
                <span className="text-lg text-gray-300 mr-2">up to</span>
                <span className="text-5xl md:text-6xl lg:text-7xl font-bold">25%</span>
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
          className="text-center"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-center lg:space-x-12 space-y-6 lg:space-y-0">
            <div className="lg:text-left">
              <h3 className="text-lg md:text-xl font-medium text-gray-700 mb-2">Sustainability Impact</h3>
              <div className="flex items-baseline justify-center lg:justify-start">
                <span className="text-6xl md:text-7xl lg:text-8xl font-bold text-gray-900">45%</span>
              </div>
              <p className="text-lg md:text-xl text-gray-700 mt-2">up to</p>
            </div>
            <div className="lg:text-left max-w-md">
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Everyone walked away knowing one thing:</h4>
              <p className="text-gray-600 leading-relaxed">
                IT isn't just part of the sustainability conversation. It's the core of it.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default FouthCard;