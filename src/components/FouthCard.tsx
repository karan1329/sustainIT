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
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium text-gray-900 leading-tight px-4" style={{ 
            fontFamily: 'Clash Grotesk, sans-serif'
          }}>
            Your Key to strategic success<br />
            through analytics
          </h1>
        </div>

        {/* Analytics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {/* Left Column - Emissions Card */}
          <div className="bg-white rounded-3xl p-4 sm:p-6 lg:p-8 shadow-sm border border-gray-100">
            <div className="mb-4 sm:mb-6 lg:mb-8">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-[#28A462] rounded-full flex items-center justify-center mb-4 sm:mb-6 lg:mb-8">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">120 tons</h2>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">Annualized Emission</h3>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed">Annual emission reduction achieved for clients</p>
          </div>

          {/* Center Column - Analytics Dashboard */}
          <div className="bg-white rounded-3xl p-4 sm:p-6 lg:p-8 shadow-sm border border-gray-100">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6 lg:mb-8">Analysis</h3>
            
            {/* Compliance */}
            <div className="mb-4 sm:mb-6 lg:mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm sm:text-base text-gray-700 font-medium">Compliance</span>
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <span className="text-[#28A462] font-bold text-base sm:text-lg">89.9%</span>
                  <span className="text-xs text-[#28A462] font-medium">+6.08% ↗</span>
                </div>
              </div>
            </div>

            {/* Carbon Credits Chart */}
            <div className="mb-4 sm:mb-6 lg:mb-8">
              <div className="flex justify-between items-start mb-3 sm:mb-4">
                <h4 className="text-xs sm:text-sm text-gray-700 font-medium max-w-24 sm:max-w-32">Carbon Credits & Offset Strategy</h4>
                <div className="flex flex-col items-end text-xs text-gray-400 space-y-2 sm:space-y-3">
                  <span>30M</span>
                  <span>20M</span>
                  <span>10M</span>
                  <span>0</span>
                </div>
              </div>
              <div className="flex items-end space-x-2 sm:space-x-3 h-16 sm:h-20 lg:h-24">
                <div className="bg-gray-200 w-4 sm:w-5 lg:w-6 h-6 sm:h-7 lg:h-8 rounded-t-sm"></div>
                <div className="bg-gray-200 w-4 sm:w-5 lg:w-6 h-4 sm:h-5 lg:h-6 rounded-t-sm"></div>
                <div className="bg-gray-200 w-4 sm:w-5 lg:w-6 h-8 sm:h-10 lg:h-12 rounded-t-sm"></div>
                <div className="bg-[#28A462] w-4 sm:w-5 lg:w-6 h-12 sm:h-16 lg:h-20 rounded-t-sm"></div>
                <div className="bg-[#28A462] w-4 sm:w-5 lg:w-6 h-16 sm:h-20 lg:h-24 rounded-t-sm"></div>
              </div>
            </div>

            {/* Energy Usage */}
            <div>
              <div className="flex justify-between items-center">
                <span className="text-sm sm:text-base text-gray-700 font-medium">Energy Usage</span>
                <span className="text-[#28A462] font-bold text-base sm:text-lg">4.5 GWh</span>
              </div>
            </div>
          </div>

          {/* Right Column - Carbon Reduction Card */}
          <div className="bg-[#1C1C1C] rounded-2xl p-8 shadow-lg text-white">
            <div className="border border-gray-600 rounded-lg p-4 mb-6">
              <div className="text-center">
                <span className="text-sm text-gray-400">Measure emission</span>
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-2">Carbon<br />Reduction</h3>
              <div className="text-4xl font-bold">25%</div>
              <span className="text-xs text-[#28A462]">+6.08% ↗</span>
            </div>

            <div className="border-t border-gray-600 pt-4">
              <h4 className="text-lg font-medium mb-2">Transform Your IT</h4>
              <p className="text-sm text-gray-400">In every project we like to get to a meaningful outcome, fast. We deliver a proof</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 mb-6 sm:mb-8 lg:mb-0 text-center lg:text-left">
            <div className="flex items-baseline justify-center lg:justify-start">
              <span className="text-sm sm:text-base lg:text-lg text-gray-600 mr-2 sm:mr-4">upto</span>
              <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-gray-900">45%</span>
            </div>
          </div>
          
          <div className="lg:w-1/2 lg:pl-12 text-center lg:text-left">
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed px-4 lg:px-0">
              Reduce your carbon footprint while optimizing costs with our cutting-edge IT sustainability solutions.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default FouthCard;