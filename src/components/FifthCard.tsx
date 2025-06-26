import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function FifthCard() {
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
      className="py-20 md:py-32 lg:py-40 bg-[#1C1C1C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Features Heading */}
        <div className="text-center mb-16">
          <h2 className="text-6xl md:text-7xl font-bold text-[#28A462] mb-8" style={{ 
            fontFamily: 'Clash Grotesk, sans-serif'
          }}>
            <span className='text-white'>Key</span> <span className='text-[#28A462]'>Features</span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Product Overview Card */}
          <div className="bg-[#1C1C1C] rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4">Product Overview</h3>
              <p className="text-gray-400 mb-8">Our journey begins with getting to know each other and exploring your unique</p>
            </div>
            {/* Wave Chart */}
            <div className="absolute bottom-0 left-0 right-0 h-32">
              <div className="relative h-full">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 120">
                  <path d="M0,80 Q100,40 200,60 T400,50" stroke="#28A462" strokeWidth="3" fill="none" />
                  <path d="M0,90 Q100,60 200,70 T400,65" stroke="#28A462" strokeWidth="2" fill="none" />
                </svg>
                <div className="absolute top-4 left-4">
                  <span className="text-gray-400 text-sm">User Adoption </span>
                  <span className="text-[#28A462] font-bold">70%</span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="text-gray-400 text-sm">System Stability </span>
                  <span className="text-[#28A462] font-bold">85%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Built for Compliance Card */}
          <div className="bg-[#1C1C1C] rounded-3xl p-8 text-white">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-[#28A462] rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">?</span>
                </div>
                <div className="bg-gray-800 rounded-lg px-4 py-2 flex-1">
                  <p className="text-sm">How can AI optimize my business processes quickly?</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">⚡</span>
                </div>
                <div className="bg-gray-800 rounded-lg px-4 py-2 flex-1">
                  <p className="text-sm">How long will the integration process usually take?</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">🤖</span>
                </div>
                <div className="bg-gray-800 rounded-lg px-4 py-2 flex-1">
                  <p className="text-sm">Can AI help streamline operations and reduce costs?</p>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <h3 className="text-2xl font-bold mb-2">Built for Compliance</h3>
              <p className="text-gray-400">Now we start with an in-depth assessment of your current data, automation.</p>
            </div>
          </div>

          {/* Advanced Insights Card */}
          <div className="bg-[#1C1C1C] rounded-3xl p-8 text-white">
            <div className="mb-8">
              <div className="w-16 h-16 bg-[#28A462] rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z"/>
                  <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>
                </svg>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-[#28A462] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-sm">Identify opportunities for optimization</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-[#28A462] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-sm">Expert Insights</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-[#28A462] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-sm">Tailored AI solutions for your needs</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-[#28A462] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-sm">Analyze current workflows</span>
                </div>
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-2">Advanced Insights</h3>
            <p className="text-gray-400">In every project we like to get to a meaningful outcome, fast. We deliver a proof</p>
          </div>

          {/* Executive Snapshot Card */}
          <div className="bg-[#1C1C1C] rounded-3xl p-8 text-white">
            <div className="mb-6">
              <div className="bg-gray-800 rounded-lg p-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-gray-400">Request Type</span>
                  <span className="text-sm text-gray-400">Licenses</span>
                  <span className="text-sm text-gray-400">Card Number</span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span>New Card</span>
                    <span className="text-red-400">Failed</span>
                    <span>**** **** 2345</span>
                  </div>
                  <div className="flex justify-between">
                    <span>New Card</span>
                    <span className="text-red-400">Failed</span>
                    <span>**** 1111 2345 0000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>New Card</span>
                    <span className="text-yellow-400">Passed</span>
                    <span>4200 0000 0000 0001</span>
                  </div>
                </div>
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-2">Executive Snapshot</h3>
            <p className="text-gray-400">We scale the validated solution into full production, integrating it seamlessly into your operations.</p>
          </div>

          {/* Plug & Play Connectors Card */}
          <div className="bg-[#1C1C1C] rounded-3xl p-8 text-white">
            <div className="mb-8 flex items-center justify-center">
              <div className="flex items-center space-x-8">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-[#28A462] rounded-full"></div>
                  <span className="text-sm">Open</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                  <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                  <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm">Close</span>
                </div>
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-2">Plug & Play Connectors</h3>
            <p className="text-gray-400">We scale the validated solution into full production, integrating it seamlessly into your operations.</p>
          </div>

          {/* Complete Visibility Card */}
          <div className="bg-[#1C1C1C] rounded-3xl p-8 text-white">
            <div className="mb-6">
              <div className="relative h-32 bg-gray-800 rounded-lg overflow-hidden">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 120">
                  <path d="M50,60 Q100,40 150,60 Q200,80 250,60 Q300,40 350,60" stroke="#28A462" strokeWidth="2" fill="none"/>
                  <circle cx="80" cy="50" r="3" fill="#28A462"/>
                  <circle cx="150" cy="60" r="3" fill="#28A462"/>
                  <circle cx="220" cy="70" r="3" fill="#28A462"/>
                  <circle cx="300" cy="50" r="3" fill="#28A462"/>
                </svg>
                <div className="absolute top-2 left-2 text-xs">
                  <span className="bg-gray-700 px-2 py-1 rounded">User Adoption</span>
                </div>
                <div className="absolute top-2 right-2 text-xs">
                  <span className="bg-gray-700 px-2 py-1 rounded">Real-Time Monitoring</span>
                </div>
                <div className="absolute bottom-2 left-2 text-xs">
                  <span className="bg-gray-700 px-2 py-1 rounded">Scalability</span>
                </div>
                <div className="absolute bottom-2 right-2 text-xs">
                  <span className="bg-gray-700 px-2 py-1 rounded">Data Security</span>
                </div>
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-2">Complete Visibility</h3>
            <p className="text-gray-400">The AI landscape evolves rapidly, and so do we. We provide ongoing support and optimization to adapt strategies to evolving market conditions and</p>
          </div>

        </div>
      </div>
    </motion.section>
  );
}
