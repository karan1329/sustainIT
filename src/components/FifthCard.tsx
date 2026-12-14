import { tr } from '../i18n';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Feature1 from '../assets/product/sku.webp';
import Feature2 from '../assets/product/reports.webp';
import Feature3 from '../assets/product/whatif.webp';
import Feature4 from '../assets/product/connectors.webp';
import Feature5 from '../assets/product/ai.webp';
import Feature6 from '../assets/product/lineage.webp';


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
            <span className='text-white'>{tr("This isn’t just software. It’s a shift.")}</span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">  
          {/* Card 1 - Data Analytics */}
          <div className="rounded-3xl bg-[#161716] lg:col-span-2">
            <div className="mb-4">
              <div>
                <img loading="lazy" decoding="async" src={Feature1} alt="Custom SKU builder" className="h-60 w-full object-cover object-top" />
              </div>
            </div>
            <h4 className="text-md font-bold mb-3 text-white pl-4 pr-4" style={{
              fontFamily: 'Clash Grotesk',
              fontWeight: 500,
              lineHeight: '120%',
              letterSpacing: '0%'
            }}>{tr("Custom SKU Builder")}</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">{tr("Manufacturer footprints where they exist and Boavizta's open component model where they don't, with the range kept. It handles the odd things too, like a depot vending machine.")}</p>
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
            }}>{tr("Instant Exports")}</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">{tr("Board pack, monthly IT carbon report, BRSR annex and CSRD datapoints, each laid out for the person who reads it.")}</p>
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
            }}>{tr("What-if Scenarios")}</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">{tr("Test a plan before committing to it, such as moving workloads to a cleaner region or keeping laptops a year longer, and see whether it reaches the target.")}</p>
          </div>

          {/* Card 4 - Compliance Reporting */}
          <div className="rounded-3xl bg-[#161716]">
            <div className="mb-4 flex items-center justify-center">
              <div>
                <img loading="lazy" decoding="async" src={Feature4} alt="Integrations and connectors screen" className=" w-auto" />
              </div>
              </div>
              <h4 className="text-md font-bold mb-3 text-white pl-4 pr-4">{tr("35+ Live Connectors")}</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">{tr("AWS connects through a cross-account role, Intune through admin consent, and anything without an API comes in as a file. Access is read-only.")}</p>
          </div>

          {/* Card 5 - Cloud Integration */}
          <div className="rounded-3xl bg-[#161716]">
            <div className="mb-4 flex items-center justify-center">
              <div>
                <img loading="lazy" decoding="async" src={Feature5} alt="AI systems screen" className=" w-auto" />
              </div>
            </div>
            <h4 className="text-md font-bold mb-3 text-white pl-4 pr-4" style={{
              fontFamily: 'Clash Grotesk',
              fontWeight: 500,
              lineHeight: '120%',
              letterSpacing: '0%'
            }}>{tr("AI, Counted Properly")}</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">{tr("Tokens, cost and carbon by model and provider, plus what token metering misses, like idle GPUs and the hardware underneath.")}</p>
          </div>

          {/* Card 6 - AI-Powered Insights */}
          <div className="rounded-3xl bg-[#161716] lg:col-span-2">
            <div className="mb-4">
              <div>
                <img loading="lazy" decoding="async" src={Feature6} alt="Data auditability" className="h-60 w-full object-cover object-top" />
              </div>
            </div>
            <h4 className="text-md font-bold mb-3 text-white pl-4 pr-4" style={{
              fontFamily: 'Clash Grotesk',
              fontWeight: 500,
              lineHeight: '120%',
              letterSpacing: '0%'
            }}>{tr("GreenThread Lineage")}</h4>
            <p className="text-[#95959D] text-sm pl-4 pr-4 pb-4">{tr("Every figure traces back to its source, through the dataset and the factor that produced it.")}</p>
          </div>

        </div>
      </div>
    </motion.section>
  );
}
