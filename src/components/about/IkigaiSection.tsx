import IkigaiDe from './IkigaiDe';
import { tr, getLang } from '../../i18n';
import React from 'react';
import { motion } from 'framer-motion';
import IkigaiDiagram from '../../assets/IkigaiDiagram.svg';


const IkigaiSection: React.FC = () => {
  return (
    <div className="relative bg-[#1C1C1C] py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">{tr("Birchlogic's Ikigai")}</h2>
          <p className="text-xl text-gray-400">
            {tr("The Reason We Exist at the Crossroads of")}<br />
            {tr("Cybersecurity × Sustainability")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-20 flex justify-center"
        >
          {getLang() === 'de' ? <IkigaiDe /> : <img src={IkigaiDiagram} alt={tr("Birchlogic Ikigai diagram: cybersecurity and sustainability")} className='w-full max-w-[56rem] h-auto' />}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center text-2xl text-[#28A462] max-w-5xl mx-auto"
          style={{
            fontFamily: 'Clash Grotesk'
          }}
        >
          {tr("To safeguard the digital future while regenerating the planet, delivering secure, low-carbon technology that lets organisations grow responsibly.")}
        </motion.p>
      </div>
    </div>
  );
};

export default IkigaiSection; 