import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Feature1 from '../assets/feature1.png';
import Feature2 from '../assets/feature2.png';
import Feature3 from '../assets/feature3.png';
import Feature4 from '../assets/feature4.png';
import Feature5 from '../assets/feature5.png';
import Feature6 from '../assets/feature6.png';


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
      className="py-16 md:py-24 lg:py-32 bg-[#1C1C1C] flex justify-center"
    >
      <div className="max-w-full 2xl:px-48 xl:px-36 sm:px-24 px-6">
        {/* Features Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 px-4" style={{ 
            fontFamily: 'Clash Grotesk',
            fontWeight: 500,
            lineHeight: '120%',
            letterSpacing: '0%'
          }}>
            <span className='text-white'>This isn’t just a software. It’s a shift.</span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">  
          {/* Card 1 - Data Analytics */}
          <div className="rounded-3xl bg-[#161716] lg:col-span-2">
            <div className="mb-4">
              <div>
                <img src={Feature1} alt="Feature 1" className="h-60 w-full object-fill" />
              </div>
            </div>
            <h4 className="text-md font-bold mb-3 text-white pl-4 pr-4" style={{
              fontFamily: 'Clash Grotesk',
              fontWeight: 500,
              lineHeight: '120%',
              letterSpacing: '0%'
            }}>Custom SKU Builder</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">SustainIT’s Composite SKU builder empowered the client to model emissions for unique hardware like specialized LTE/5G edge gateway modules.</p>
          </div>

          {/* Card 2 - Real-time Monitoring */}
          <div className="rounded-3xl bg-[#161716]">
            <div className="mb-4 flex items-center justify-center">
              <div>
                <img src={Feature2} alt="Feature 2" className=" w-auto" />
              </div>
            </div>
            <h4 className="text-md font-bold mb-3 text-white pl-4 pr-4" style={{
              fontFamily: 'Clash Grotesk',
              fontWeight: 500,
              lineHeight: '120%',
              letterSpacing: '0%'
            }}> Instant Exports</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">Generate internal reports or stakeholder presentations—each with clear metrics required for reporting for compliance.</p>
          </div>

          {/* Card 3 - Cost Optimization */}
          <div className="rounded-3xl bg-[#161716]">
            <div className="mb-4 flex items-center justify-center">
              <div>
                <img src={Feature3} alt="Feature 3" className=" w-auto" />
              </div>
            </div>
            <h4 className="text-md font-bold mb-3 text-white pl-4 pr-4" style={{
              fontFamily: 'Clash Grotesk',
              fontWeight: 500,
              lineHeight: '120%',
              letterSpacing: '0%'
            }}>"What-if”</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">Assess “what-if” scenarios like greener AI regions or new vendors for carbon and cost impact.</p>
          </div>

          {/* Card 4 - Compliance Reporting */}
          <div className="rounded-3xl bg-[#161716]">
            <div className="mb-4 flex items-center justify-center">
              <div>
                <img src={Feature4} alt="Feature 4" className=" w-auto" />
              </div>
              </div>
              <h4 className="text-md font-bold mb-3 text-white pl-4 pr-4">Encryption and Data Residency Controls</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">AES-256 encryption and data residency support GDPR, CCPA, and industry compliance requirements.</p>
          </div>

          {/* Card 5 - Cloud Integration */}
          <div className="rounded-3xl bg-[#161716]">
            <div className="mb-4 flex items-center justify-center">
              <div>
                <img src={Feature5} alt="Feature 5" className=" w-auto" />
              </div>
            </div>
            <h4 className="text-md font-bold mb-3 text-white pl-4 pr-4" style={{
              fontFamily: 'Clash Grotesk',
              fontWeight: 500,
              lineHeight: '120%',
              letterSpacing: '0%'
            }}>Role-Based Access Control (RBAC)</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">Granular permissions ensure teams access only relevant data, enabling security.</p>
          </div>

          {/* Card 6 - AI-Powered Insights */}
          <div className="rounded-3xl bg-[#161716] lg:col-span-2">
            <div className="mb-4">
              <div>
                <img src={Feature6} alt="Feature 6" className="h-60 w-full object-fill" />
              </div>
            </div>
            <h4 className="text-md font-bold mb-3 text-white pl-4 pr-4" style={{
              fontFamily: 'Clash Grotesk',
              fontWeight: 500,
              lineHeight: '120%',
              letterSpacing: '0%'
            }}>Data Auditability</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">Provided detailed, auditable trails for each carbon emission calculation—right from source data extraction to compliance reporting.</p>
          </div>

        </div>
      </div>
    </motion.section>
  );
}
