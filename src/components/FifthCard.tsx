import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Feature1 from '../assets/feature1.svg';
import Feature2 from '../assets/feature2.svg';
import Feature3 from '../assets/feature3.svg';
import Feature4 from '../assets/feature4.svg';
import Feature5 from '../assets/feature5.svg';
import Feature6 from '../assets/feature6.svg';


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
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 sm:mb-8 px-4" style={{ 
            fontFamily: 'Clash Grotesk, sans-serif'
          }}>
            <span className='text-white'>This isn’t just a software. It’s a shift.</span>
          </h2>
        </div>

                {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          {/* Card 1 - Data Analytics */}
          <div className="rounded-3xl bg-[#161716] lg:col-span-2">
            <div className="mb-6 flex items-center justify-center">
              <div>
                <img src={Feature1} alt="Feature 1" className="w-120" />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 text-white pl-2 pr-2">Data Analytics</h3>
            <p className="text-white text-sm sm:text-base pl-2 pr-2 pb-2">Transform your IT data into actionable insights for better decision making and carbon reduction strategies.</p>
          </div>

          {/* Card 2 - Real-time Monitoring */}
          <div className="rounded-3xl bg-[#161716]">
            <div className="mb-6 flex items-center justify-center">
              <div>
                <img src={Feature2} alt="Feature 2" className="w-100" />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 text-white pl-2 pr-2">Real-time Monitoring</h3>
            <p className="text-white text-sm sm:text-base pl-2 pr-2 pb-2">Monitor your IT infrastructure's carbon footprint in real-time with comprehensive tracking and alerts.</p>
          </div>

          {/* Card 3 - Cost Optimization */}
          <div className="rounded-3xl bg-[#161716]">
            <div className="mb-6 flex items-center justify-center">
              <div>
                <img src={Feature3} alt="Feature 3" className="w-100" />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 text-white pl-2 pr-2">Cost Optimization</h3>
            <p className="text-white text-sm sm:text-base pl-2 pr-2 pb-2">Reduce both costs and carbon emissions through intelligent resource optimization and efficiency improvements.</p>
          </div>

          {/* Card 4 - Compliance Reporting */}
          <div className="rounded-3xl bg-[#161716]">
            <div className="mb-6 flex items-center justify-center">
              <div>
                <img src={Feature4} alt="Feature 4" className="w-100" />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 text-white pl-2 pr-2">Compliance Reporting</h3>
            <p className="text-white text-sm sm:text-base pl-2 pr-2 pb-2">Generate comprehensive compliance reports for regulatory requirements and sustainability frameworks.</p>
          </div>

          {/* Card 5 - Cloud Integration */}
          <div className="rounded-3xl bg-[#161716]">
            <div className="mb-6 flex items-center justify-center">
              <div>
                <img src={Feature5} alt="Feature 5" className="w-100" />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 text-white pl-2 pr-2">Cloud Integration</h3>
            <p className="text-white text-sm sm:text-base pl-2 pr-2 pb-2">Seamlessly integrate with all major cloud providers to track and optimize your cloud carbon footprint.</p>
          </div>

          {/* Card 6 - AI-Powered Insights */}
          <div className="rounded-3xl bg-[#161716] lg:col-span-2">
            <div className="mb-6 flex items-center justify-center">
              <div>
                <img src={Feature6} alt="Feature 6" className="w-100" />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 text-white pl-2 pr-2">AI-Powered Insights</h3>
            <p className="text-white text-sm sm:text-base pl-2 pr-2 pb-2">Leverage artificial intelligence to identify optimization opportunities and predict future carbon trends.</p>
          </div>

        </div>
      </div>
    </motion.section>
  );
}
