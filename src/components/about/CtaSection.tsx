import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import arrow from '../../assets/arrow-right.png';

const CtaSection: React.FC = () => {
  return (
    <div className="relative bg-gray-50 py-32 sm:py-40">
      <div className="max-w-7xl mx-auto py-8 sm:py-10 lg:py-12 text-center bg-[#F3F6FB] rounded-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-6"
          style={{
            fontFamily:'Clash Grotesk',
            fontWeight:500,
            lineHeight:'160%'
          }}>
            Engineered for Performance,{' '}
            <br />
            Designed for the{' '}
            <span className="text-[#28A462]">Planet</span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-md text-gray-600 mb-12"
            style={{
              fontFamily:'Manrope',
              fontWeight:500,
              lineHeight:'160%'
            }}
          >
            Whether you're a sustainability lead, a FinOps Pro, a cloud architect, or someone just
            starting to care, you're already part of this movement.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* CTA Button */}
            <button onClick={() => window.open('https://www.birchlogic.com/contact', '_blank')} className='inline-flex items-center text-black px-8 py-4 rounded-full text-lg font-medium transition-colors duration-200 mb-20 gap-1'>
              <span style={{ fontFamily: 'Clash Grotesk', fontWeight: 500, lineHeight: '140%', letterSpacing: '0%' }}>Let's </span>
              <span style={{ fontFamily: 'Clash Grotesk', fontWeight: 600, lineHeight: '140%', letterSpacing: '0%' }}>SustainIT.</span>
              <img src={arrow} alt="arrow" className='w-8 h-8' />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default CtaSection; 