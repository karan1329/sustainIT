import { tr } from '../../i18n';
import React from 'react';
import { motion } from 'framer-motion';
import whereheaded from '../../assets/whereheaded.webp';

const MissionSection: React.FC = () => {
  return (
    <div className="relative bg-[#1C1C1C] py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl font-bold text-[#28A462] mb-8"
          style={{
            fontFamily:'Clash Grotesk',
            fontWeight:500,
            lineHeight:'160%'
          }}  
        >
          {tr("Where We're Headed")}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="text-3xl sm:text-4xl font-medium text-white mb-8" 
          style={{
            fontFamily:'Clash Grotesk',
            fontWeight:500,
          }}>
            {tr("Birchlogic is still early in its journey but our mission is bold:")}
          </h3>
          <p className="text-xl text-gray-300 max-w-4xl"
            style={{
              fontFamily:'Manrope',
              fontWeight:500,
            }}>
            {tr("To help everyone from enterprises to individuals understand and reduce their digital footprint. From emissions-aware cloud decisions to energy-intelligent AI, from greener procurement to traceable compliance we're building the operating system for sustainable IT.")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative rounded-3xl overflow-hidden bg-[#28A462]/10"
          >
            <img 
              src={whereheaded} 
              alt={tr("Green geometric shapes with organic elements")} 
              className="w-full h-auto"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="space-y-8"
            style={{
              fontFamily:'Manrope',
              fontWeight:'500',
            }}
          >
            <p className="text-xl text-white">
              {tr("Birchlogic is proud to have founded India's first Sustainable IT Centre of Excellence, in collaboration with the Green Computing Foundation. We are also an organisational member of Boavizta, whose open component model we build on.")}
            </p>

            <p className="text-xl text-white">
              {tr("Because the planet doesn't need more data. It needs decisions that make a difference.")}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MissionSection; 