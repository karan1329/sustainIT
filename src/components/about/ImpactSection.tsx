import { tr } from '../../i18n';
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import sustainit_logo from '../../assets/sustainit-logo.svg';
import trendup_logo from '../../assets/trendup.svg';
import star_icon from '../../assets/starticon.svg';
import arrow_icon from '../../assets/arrow-right.svg';

const ImpactSection: React.FC = () => {
  return (
    <div className="relative bg-white py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl text-black mb-16"
          style={{
            fontFamily: 'Clash Grotesk',
            fontWeight: 500,
            lineHeight:'160%'
          }}
        >
          {tr("We didn't just build SustainIT because we cared about carbon.")}{' '}
          <span className="text-[#28A462] font-bold">{tr("We built it because we saw waste everywhere.")}</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Logo Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-6 bg-[#1C1C1C] rounded-3xl p-12 relative max-h-[300px] flex flex-col justify-between"
            style={{
              fontFamily: 'Clash Grotesk',
              fontWeight: 500
            }}
          >
            <img src={sustainit_logo} alt="SustainIT Logo" className="w-full max-w-[30rem] h-auto" />
            <Link to="/contact" className="flex items-center text-white hover:text-[#28A462] transition-colors">
              <span className="mr-2 text-lg">{tr("See the impact on your estate")}</span>
              <img src={arrow_icon} alt="" aria-hidden="true" className="w-12 h-12" />
            </Link>
          </motion.div>

          {/* Right Side Content */}
          <div className="md:col-span-6 flex flex-col">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Servers Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="bg-gray-50 rounded-3xl p-4"
              >
                <div className="bg-[#28A462] w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <img src={trendup_logo} alt="" aria-hidden="true" className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-bold text-black mb-2" 
                style={{
                  fontFamily: 'Clash Grotesk',
                  fontWeight: 500,
                  lineHeight:'160%'
                }}>{tr("Servers running at 10% capacity.")}</h3>
                <p className="text-gray-600 text-sm" style={{
                  fontFamily: 'Manrope',
                  fontWeight: 500
                }}>{tr("Cloud bills racking up for workloads no one touched.")}</p>
              </motion.div>

              {/* Expertise Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="bg-gray-50 rounded-3xl p-4"
              >
                <div className="bg-[#28A462] w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <img src={star_icon} alt="" aria-hidden="true" className="w-12 h-12" />
                </div>
                <h3 className="text-gray-500 mb-2 text-xl" style={{
                  fontFamily: 'Clash Grotesk',
                  fontWeight: 500,
                  lineHeight:'160%'
                }}>{tr("Experts in:")}</h3>
                <p className="text-xl font-bold text-black" style={{
                  fontFamily: 'Clash Grotesk',
                  fontWeight: 500,
                  lineHeight:'160%'
                }}>
                  {tr("Architecture,")}<br />
                  {tr("Cybersecurity,")}<br />
                  FinOps
                </p>
              </motion.div>
            </div>

            {/* Bottom Text */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-sm text-gray-600"
            >
              {tr("But the more we looked, the more we realized:")}<br />
              <span className="text-black">{tr("Inefficiency isn't just bad for business. It's bad for the planet.")}</span>
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactSection; 