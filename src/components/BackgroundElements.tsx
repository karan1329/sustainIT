import React from 'react';
import { motion } from 'framer-motion';

const BackgroundElements: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800" />
      
      {/* Animated Green Elements */}
      <motion.div
        className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-900/20 via-primary-800/10 to-transparent"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 2, ease: 'easeOut' }}
      />
      
      {/* Floating Geometric Shapes */}
      <motion.div
        className="absolute top-1/4 right-10 w-64 h-64 bg-gradient-to-br from-primary-500/10 to-primary-600/5 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: 'linear' 
        }}
      />
      
      <motion.div
        className="absolute top-3/4 right-1/4 w-48 h-48 bg-gradient-to-br from-primary-400/8 to-primary-700/4 rounded-full blur-2xl"
        animate={{ 
          scale: [1.2, 1, 1.2],
          y: [-20, 20, -20],
        }}
        transition={{ 
          duration: 15, 
          repeat: Infinity, 
          ease: 'easeInOut' 
        }}
      />

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ 
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(16, 185, 129, 0.15) 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Vertical Lines */}
      <div className="absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-primary-500/20 to-transparent" />
      <div className="absolute right-20 top-0 h-full w-px bg-gradient-to-b from-transparent via-primary-400/10 to-transparent" />
      <div className="absolute right-40 top-0 h-full w-px bg-gradient-to-b from-transparent via-primary-300/5 to-transparent" />
    </div>
  );
};

export default BackgroundElements;