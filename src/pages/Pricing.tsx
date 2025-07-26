import React from 'react';
import { motion } from 'framer-motion';

const Pricing: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#1C1C1C] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-32">
        {/* Header */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block bg-[#28A462]/10 text-[#28A462] px-4 py-1 rounded-full text-sm font-medium mb-4"
          >
            Pricing
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold mb-6"
            style={{
              fontFamily: 'Clash Grotesk',
              fontWeight: 500
            }}
          >
            Let's Build a 
            <br />
            Sustainable Future Together
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-lg max-w-2xl mx-auto"
            style={{
              fontFamily: 'Manrope',
              fontWeight: 500
            }}
          >
            We believe in tailoring our solutions to your unique needs. Our pricing is customized based on your organization's size, requirements, and sustainability goals.
          </motion.p>
        </div>

        {/* New Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16 max-w-3xl mx-auto"
        >
          <div className="bg-[#1C1C1C] border-2 border-[#28A462] rounded-[32px] p-10 text-center">
            <h3 className="text-[32px] font-semibold mb-4" style={{ fontFamily: 'Clash Grotesk' }}>
              Get Your Custom Quote
            </h3>
            <p className="text-gray-400 mb-8 text-lg" style={{ fontFamily: 'Manrope' }}>
              Schedule a consultation with our experts to discuss your needs and get a personalized solution that fits your organization.
            </p>
            <ul className="text-left mb-10 space-y-4">
              <li className="flex items-center text-lg">
                <svg className="w-6 h-6 mr-3 text-[#28A462]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Tailored sustainability solutions
              </li>
              <li className="flex items-center text-lg">
                <svg className="w-6 h-6 mr-3 text-[#28A462]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Flexible pricing models
              </li>
              <li className="flex items-center text-lg">
                <svg className="w-6 h-6 mr-3 text-[#28A462]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Dedicated support team
              </li>
              <li className="flex items-center text-lg">
                <svg className="w-6 h-6 mr-3 text-[#28A462]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Comprehensive onboarding
              </li>
            </ul>
            <button
              className="w-full py-4 rounded-full bg-[#28A462] text-white text-lg font-medium hover:bg-[#228B54] transition-colors"
              style={{ fontFamily: 'Clash Grotesk' }}
              onClick={() => window.location.href = '/contact'}
            >
              Contact Sales
            </button>
            <p className="mt-4 text-gray-500 text-sm">
              Our team typically responds within 24 hours
            </p>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <div className="mt-32">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-center mb-12"
            style={{ fontFamily: 'Clash Grotesk' }}
          >
            Frequently Asked Questions
          </motion.h2>
          <div className="max-w-3xl mx-auto">
            <div className="border-b border-gray-800">
              <button
                className="w-full py-6 flex justify-between items-center text-left"
                onClick={() => {}}
              >
                <span className="text-lg text-white">What is IT Sustainability?</span>
                <svg
                  className={`w-6 h-6 text-[#28A462] transform transition-transform`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 max-h-0`}
              >
                <p className="text-gray-400">IT Sustainability is about reducing the environmental, financial, and operational waste of your digital infrastructure-without compromising performance. From cloud workloads to laptops to AI, we help you run your entire IT ecosystem efficiently, responsibly, and transparently.</p>
              </div>
            </div>
            {/* <FAQItem
              question="What does Birchlogic actually do?"
              answer="We're a digital sustainability firm focused on making IT work smarter and cleaner. Through our product SustainIT, our Sustainable AI service, and our practical cybersecurity programs, we help companies reduce emissions, cut costs, and harden their digital foundations."
            /> */}
            <div className="border-b border-gray-800">
              <button
                className="w-full py-6 flex justify-between items-center text-left"
                onClick={() => {}}
              >
                <span className="text-lg text-white">What makes your approach to IT sustainability and AI different?</span>
                <svg
                  className={`w-6 h-6 text-[#28A462] transform transition-transform`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 max-h-0`}
              >
                <p className="text-gray-400">Most platforms stop at reporting numbers-we go further. We combine granular technical visibility (from cloud to endpoints to AI models) with actionable remediation:

• Optimize idle workloads
• Quantify AI efficiency (e.g. CO₂e per 1,000 inferences)
• Reduce both cloud cost and carbon impact
• Align with standards like GHG Protocol, CSRD, and ISO 14064

We treat sustainability like engineering: measurable, iterative, and built into your systems, not a last-minute compliance checklist.</p>
              </div>
            </div>
            <div className="border-b border-gray-800">
              <button
                className="w-full py-6 flex justify-between items-center text-left"
                onClick={() => {}}
              >
                <span className="text-lg text-white">Is SustainIT just for ESG teams?</span>
                <svg
                  className={`w-6 h-6 text-[#28A462] transform transition-transform`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 max-h-0`}
              >
                <p className="text-gray-400">Not at all. It's built for CTOs, CIOs, DevOps, and Finance leaders who want a live, unified view of how their IT infrastructure performs-across cost, carbon, and compliance. Your systems, not a last-minute compliance checklist.</p>
              </div>
            </div>
            <div className="border-b border-gray-800">
              <button
                className="w-full py-6 flex justify-between items-center text-left"
                onClick={() => {}}
              >
                <span className="text-lg text-white">What exactly is Sustainable AI?</span>
                <svg
                  className={`w-6 h-6 text-[#28A462] transform transition-transform`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 max-h-0`}
              >
                <p className="text-gray-400">It's our specialized service that helps businesses build efficient, responsible AI systems. We audit your AI workloads (training, inference, infrastructure), benchmark them against real sustainability metrics, and identify optimizations to cut emissions, cost, and compute waste.</p>
              </div>
            </div>
            <div className="border-b border-gray-800">
              <button
                className="w-full py-6 flex justify-between items-center text-left"
                onClick={() => {}}
              >
                <span className="text-lg text-white">Do you only work with companies already deep into ESG or compliance?</span>
                <svg
                  className={`w-6 h-6 text-[#28A462] transform transition-transform`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 max-h-0`}
              >
                <p className="text-gray-400">We work with startups taking their first ESG step all the way to public companies reporting under CSRD or SEC guidelines. Our job is to make sustainability and cybersecurity practical and accessible, no matter where you are on the journey.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;

{/* Commented out original pricing components and logic
interface PricingPlanProps {
  title: string;
  subtitle: string;
  price: {
    monthly: string | { dollars: string };
    annual: string | { dollars: string };
  };
  features: string[];
  buttonText: string;
  isPopular?: boolean;
}

const PricingPlan: React.FC<PricingPlanProps & { billingCycle: 'monthly' | 'annual' }> = ({
  title,
  subtitle,
  price,
  features,
  buttonText,
  isPopular,
  billingCycle
}) => {
  // ... rest of the original PricingPlan component ...
};
*/} 