import { tr, getLang } from '../../i18n';
import React from 'react';
import { motion } from 'framer-motion';
import background from '../../assets/background.webp';
import aboutctaicon from '../../assets/aboutctaicon.svg';

const HeroSection: React.FC = () => {
  return (
    <div 
      className="relative z-0 min-h-screen"
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* <div className="absolute inset-0 bg-[#1C1C1C]/70" /> */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Vertically Centered Content */}
        <div className="flex-grow flex items-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl w-full mx-auto">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl sm:text-6xl md:text-7xl font-normal leading-tight text-left max-w-5xl pt-20"
            >
              {getLang() === 'de' ? (
              <>Die Lücke zwischen IT und Nachhaltigkeit ist keine <span className="font-bold">Funktionslücke</span>. Sie ist eine <span className="font-bold">Wertelücke</span>.</>
            ) : (
              <>
              The gap between IT and{' '}
              <span className="block">
                Sustainability isn't a{' '}
                <span 
                  className="font-bold"
                  style={{ fontFamily: 'Clash Grotesk' }}
                >
                  feature
                </span>
              </span>
              <span className="block">
                gap. It's a{' '}
                <span 
                  className="font-bold"
                  style={{ fontFamily: 'Clash Grotesk' }}
                >
                  values
                </span>
                {' '}gap.
              </span>
              </>
            )}
            </motion.h1>
          </div>
        </div>

        {/* Bottom Description */}
        <div className="w-full flex flex-row max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl sm:text-2xl text-gray-300 max-w-3xl text-left"
          >
            {tr('Birchlogic exists to close that gap by building systems that think, act, and evolve for the planet.')}
          </motion.p>
          <img src={aboutctaicon} alt="Birchlogic" className="w-16" />
        </div>
      </div>
    </div>
  );
};

export default HeroSection; 