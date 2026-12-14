import { tr } from '../i18n';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const getFaqs = (): { question: string; answer: React.ReactNode }[] => [
  {
    question: tr("What is IT Sustainability?"),
    answer:
      tr("IT Sustainability is about reducing the environmental, financial, and operational waste of your digital infrastructure, without compromising performance. From cloud workloads to laptops to AI, we help you run your entire IT ecosystem efficiently, responsibly, and transparently."),
  },
  {
    question: tr("What makes your approach to IT sustainability and AI different?"),
    answer: (
      <>
        <p>
          {tr("Most platforms stop at reporting numbers, and we go further. We combine granular technical visibility (from cloud to endpoints to AI models) with remediation you can act on:")}
        </p>
        <ul className="list-disc pl-6 my-3 space-y-1">
          <li>{tr("Optimise idle workloads")}</li>
          <li>{tr("Quantify AI efficiency (e.g. CO₂e per 1,000 inferences)")}</li>
          <li>{tr("Reduce both cloud cost and carbon impact")}</li>
          <li>{tr("Align with standards like GHG Protocol, CSRD, and ISO 14064")}</li>
        </ul>
        <p>
          {tr("We treat sustainability like engineering: measurable, iterative, and built into your systems, not a last-minute compliance checklist.")}
        </p>
      </>
    ),
  },
  {
    question: tr("We already get cloud carbon for free. What do you count that our FinOps tool doesn't?"),
    answer:
      tr("The hardware you own, your suppliers' footprints and your AI use. We take in the cloud providers' numbers and add what they leave out."),
  },
  {
    question: tr("How accurate is the number?"),
    answer:
      tr("It depends on the data you hold, and we say so on every figure. Direct device telemetry carries about ±5%, a calibrated software model ±27%, test-bench profiles ±40% and category averages ±64%. A spend-based estimate can be out by as much as nine times, so we use it last."),
  },
  {
    question: tr("Is SustainIT just for ESG teams?"),
    answer:
      tr("Not at all. It's built for CTOs, CIOs, DevOps, and Finance leaders who want a live, unified view of how their IT infrastructure performs across cost, carbon, and compliance."),
  },
  {
    question: tr("What exactly is Sustainable AI?"),
    answer:
      tr("It's our specialized service that helps businesses build efficient, responsible AI systems. We audit your AI workloads (training, inference, infrastructure), benchmark them against real sustainability metrics, and identify optimizations to cut emissions, cost, and compute waste."),
  },
  {
    question: tr("Do you only work with companies already deep into ESG or compliance?"),
    answer:
      tr("We work with startups taking their first ESG step all the way to public companies reporting under CSRD or SEC guidelines. Our job is to make sustainability and cybersecurity practical and accessible, no matter where you are on the journey."),
  },
];

const Pricing: React.FC = () => {
  const faqs = getFaqs();
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="min-h-svh bg-[#1C1C1C] text-white">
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
            {tr("Start on your own estate")}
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
            {tr("We begin with a baseline of your own IT estate, delivered with your team. Pricing then depends on your organisation's size, requirements and goals.")}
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
              {tr("Get Your Custom Quote")}
            </h3>
            <p className="text-gray-400 mb-8 text-lg" style={{ fontFamily: 'Manrope' }}>
              {tr("Schedule a consultation with our experts to discuss your needs and get a personalized solution that fits your organization.")}
            </p>
            <ul className="text-left mb-10 space-y-4">
              <li className="flex items-center text-lg">
                <svg aria-hidden="true" className="w-6 h-6 mr-3 shrink-0 text-[#28A462]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                {tr("Tailored sustainability solutions")}
              </li>
              <li className="flex items-center text-lg">
                <svg aria-hidden="true" className="w-6 h-6 mr-3 shrink-0 text-[#28A462]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                {tr("Flexible pricing models")}
              </li>
              <li className="flex items-center text-lg">
                <svg aria-hidden="true" className="w-6 h-6 mr-3 shrink-0 text-[#28A462]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                {tr("Dedicated support team")}
              </li>
              <li className="flex items-center text-lg">
                <svg aria-hidden="true" className="w-6 h-6 mr-3 shrink-0 text-[#28A462]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                {tr("Comprehensive onboarding")}
              </li>
            </ul>
            <button
              className="w-full py-4 rounded-full bg-[#28A462] text-white text-lg font-medium hover:bg-[#228B54] transition-colors"
              style={{ fontFamily: 'Clash Grotesk' }}
              onClick={() => navigate('/contact')}
            >
              {tr("Contact Sales")}
            </button>
            <p className="mt-4 text-gray-500 text-sm">
              {tr("Our team typically responds within 24 hours")}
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
            {tr("Frequently Asked Questions")}
          </motion.h2>
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.question} className="border-b border-gray-800">
                  <button
                    type="button"
                    className="w-full py-6 flex justify-between items-center text-left gap-4"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span className="text-lg text-white">{faq.question}</span>
                    <svg
                      className={`w-6 h-6 shrink-0 text-[#28A462] transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    id={`faq-answer-${index}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-6 text-gray-400 leading-relaxed">{faq.answer}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
