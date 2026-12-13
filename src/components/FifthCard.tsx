import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Feature1 from '../assets/feature1.webp';
import Feature2 from '../assets/feature2.webp';
import Feature3 from '../assets/feature3.webp';
import Feature4 from '../assets/feature4.webp';
import Feature5 from '../assets/feature5.webp';
import Feature6 from '../assets/feature6.webp';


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
            <span className='text-white'>This isn’t just software. It’s a shift.</span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">  
          {/* Card 1 - Data Analytics */}
          <div className="rounded-3xl bg-[#161716] lg:col-span-2">
            <div className="mb-4">
              <div>
                <img loading="lazy" decoding="async" src={Feature1} alt="Custom SKU builder" className="h-60 w-full object-fill" />
              </div>
            </div>
            <h4 className="text-md font-bold mb-3 text-white pl-4 pr-4" style={{
              fontFamily: 'Clash Grotesk',
              fontWeight: 500,
              lineHeight: '120%',
              letterSpacing: '0%'
            }}>Custom SKU Builder</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">SustainIT’s composite SKU builder lets you model emissions for unusual hardware, such as specialized LTE/5G edge gateway modules.</p>
          </div>

          {/* Card 2 - Real-time Monitoring */}
          <div className="rounded-3xl bg-[#161716]">
            <div className="mb-4 flex items-center justify-center">
              <div>
                <img loading="lazy" decoding="async" src={Feature2} alt="Instant exports" className=" w-auto" />
              </div>
            </div>
            <h4 className="text-md font-bold mb-3 text-white pl-4 pr-4" style={{
              fontFamily: 'Clash Grotesk',
              fontWeight: 500,
              lineHeight: '120%',
              letterSpacing: '0%'
            }}>Instant Exports</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">Generate internal reports or stakeholder presentations, each with the metrics your compliance reporting needs.</p>
          </div>

          {/* Card 3 - Cost Optimization */}
          <div className="rounded-3xl bg-[#161716]">
            <div className="mb-4 flex items-center justify-center">
              <div>
                <img loading="lazy" decoding="async" src={Feature3} alt="What-if scenarios" className=" w-auto" />
              </div>
            </div>
            <h4 className="text-md font-bold mb-3 text-white pl-4 pr-4" style={{
              fontFamily: 'Clash Grotesk',
              fontWeight: 500,
              lineHeight: '120%',
              letterSpacing: '0%'
            }}>What-if Scenarios</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">Test options like moving AI workloads to a greener region or switching vendors, and see the carbon and cost impact before you commit.</p>
          </div>

          {/* Card 4 - Compliance Reporting */}
          <div className="rounded-3xl bg-[#161716]">
            <div className="mb-4 flex items-center justify-center">
              <div>
                <img loading="lazy" decoding="async" src={Feature4} alt="Encryption and data residency controls" className=" w-auto" />
              </div>
              </div>
              <h4 className="text-md font-bold mb-3 text-white pl-4 pr-4">Encryption and Data Residency Controls</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">AES-256 encryption and data residency support GDPR, CCPA, and industry compliance requirements.</p>
          </div>

          {/* Card 5 - Cloud Integration */}
          <div className="rounded-3xl bg-[#161716]">
            <div className="mb-4 flex items-center justify-center">
              <div>
                <img loading="lazy" decoding="async" src={Feature5} alt="Role-based access control" className=" w-auto" />
              </div>
            </div>
            <h4 className="text-md font-bold mb-3 text-white pl-4 pr-4" style={{
              fontFamily: 'Clash Grotesk',
              fontWeight: 500,
              lineHeight: '120%',
              letterSpacing: '0%'
            }}>Role-Based Access Control (RBAC)</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">Granular permissions mean each team sees only the data it needs.</p>
          </div>

          {/* Card 6 - AI-Powered Insights */}
          <div className="rounded-3xl bg-[#161716] lg:col-span-2">
            <div className="mb-4">
              <div>
                <img loading="lazy" decoding="async" src={Feature6} alt="Data auditability" className="h-60 w-full object-fill" />
              </div>
            </div>
            <h4 className="text-md font-bold mb-3 text-white pl-4 pr-4" style={{
              fontFamily: 'Clash Grotesk',
              fontWeight: 500,
              lineHeight: '120%',
              letterSpacing: '0%'
            }}>Data Auditability</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">Every carbon calculation carries a detailed audit trail, from source data extraction through to compliance reporting.</p>
          </div>

        </div>
      </div>
    </motion.section>
  );
}
