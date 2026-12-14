import { tr } from '../../i18n';
import React from 'react';
import { motion } from 'framer-motion';
import whatdrives from '../../assets/whatdrive.webp';

const DriveSection: React.FC = () => {
  return (
    <div className="relative bg-white py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden bg-gray-50 p-6"
          >
            <img 
              src={whatdrives} 
              alt={tr("Hands holding a green sphere with flowers")} 
              className="w-full h-auto rounded-2xl"
            />
          </motion.div>

          {/* Content */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl sm:text-6xl font-bold text-black mb-8"
              style={{
                fontFamily: 'Clash Grotesk',
                fontWeight: 500,
                lineHeight: '120%'
              }}
            >
              {tr("What drives us")}
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-xl text-gray-600" style={{ fontFamily: 'Manrope' }}>
                {tr("We believe technology should serve more than performance. It should serve people. It should serve the planet. And it should do so without slowing down innovation.")}
              </p>

              <p className="text-xl text-gray-600" style={{ fontFamily: 'Manrope' }}>
                {tr("That's why every product we build, whether for enterprise teams or everyday users - follows one simple principle:")}
              </p>

              <p 
                className="text-xl font-semibold text-black"
                style={{
                  fontFamily: 'Clash Grotesk',
                  fontWeight: 500
                }}
              >
                {tr("Make the digital world more sustainable, one decision at a time.")}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriveSection; 