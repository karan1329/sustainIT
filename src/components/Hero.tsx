import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import Spline from '@splinetool/react-spline';
import sustainit_logo from '../assets/sustainit-logo.svg';
import sustainit_loader_logo from '../assets/sustainit.svg';
import logo1 from '../assets/logo1.png';
import logo2 from '../assets/logo2.png';
import logo3 from '../assets/logo3.png';
import logo4 from '../assets/logo4.png';
import logo5 from '../assets/logo5.png';
import logo6 from '../assets/logo6.png';
import logo7 from '../assets/logo7.png';
import logo8 from '../assets/logo8.png';
import logo9 from '../assets/logo9.png';

const Hero: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Header state
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showDecarbonize, setShowDecarbonize] = useState(false);

  // Features language cycling
  const [currentLanguageIndex, setCurrentLanguageIndex] = useState(0);
  
  const featuresInLanguages = [
    {
      language: "English",
      features: [
        "Real Time Monitoring",
        "Data Analysis", 
        "Reporting"
      ]
    },
    {
      language: "Dutch",
      features: [
        "Real-time Monitoring",
        "Data-analyse",
        "Rapportage"
      ]
    },
    {
      language: "German", 
      features: [
        "Echtzeit-Überwachung",
        "Datenanalyse",
        "Berichterstattung"
      ]
    },
    {
      language: "French",
      features: [
        "Surveillance en temps réel",
        "Analyse de données", 
        "Rapports"
      ]
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Language cycling effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLanguageIndex((prevIndex) => 
        (prevIndex + 1) % featuresInLanguages.length
      );
    }, 3500); // Change language every 3 seconds

    return () => clearInterval(interval);
  }, [featuresInLanguages.length]);

  // Loader effect
  useEffect(() => {
    // Show "Decarbonize" after 1.5 seconds
    const textTimer = setTimeout(() => {
      setShowDecarbonize(true);
    }, 2000);

    // Hide loader after 3 seconds
    const loaderTimer = setTimeout(() => {
      setLoading(false);
    }, 5000);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(loaderTimer);
    };
  }, []);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'About', href: '#about' },
    { name: 'Pricing', href: '#pricing' },
  ];

  return (
    <div ref={ref} className="relative flex flex-col overflow-hidden">
      {/* Loading Overlay */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: loading ? 1 : 0 }}
        transition={{ duration: 0.8, delay: loading ? 0 : 0.5 }}
        className={`fixed inset-0 z-[9999] bg-[#1C1C1C] flex items-center justify-center ${
          loading ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        style={{ display: loading ? 'flex' : 'none' }}
      >
        {/* Green dot top left */}
        <div className="absolute top-8 left-8 w-3 h-3 bg-[#28A462] rounded-full"></div>
        
        <div className="flex flex-col items-center justify-center space-y-8">
          {/* SustainIT Logo */}
          <motion.div
            initial={{ opacity: 0, y: -20, rotate: -180 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            className="text-center"
          >
            <motion.img 
              src={sustainit_loader_logo} 
              alt="SustainIT Logo" 
              className="w-40 md:w-48 2xl:w-64 [&>*]:max-w-[90vw] [@media(min-width:2560px)]:w-80 [@media(min-width:3840px)]:w-96"
              animate={{ rotate: [0, 360, 360, 0] }}
              transition={{ 
                duration: 1.06, // 30ms + 1000ms + 30ms = 1060ms
                times: [0, 0.028, 0.972, 1], // 30ms/1060ms ≈ 0.028, (30ms+1000ms)/1060ms ≈ 0.972
                ease: "easeInOut"
              }}
            />
          </motion.div>

          {/* Animated Text */}
          <div className="relative h-24 [@media(min-width:2560px)]:h-32 [@media(min-width:3840px)]:h-40 flex items-center justify-center">
            {/* SustainIT Text - Character by Character */}
            <div className="absolute flex">
              {"SustainIT".split("").map((char, index) => (
                <motion.span
                  key={`sustainit-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: showDecarbonize ? 0 : 1,
                    y: showDecarbonize ? -20 : 0
                  }}
                  transition={{ 
                    duration: 0.3,
                    delay: showDecarbonize ? index * 0.05 : (index * 0.1) + 0.5
                  }}
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl [@media(min-width:2560px)]:text-8xl [@media(min-width:3840px)]:text-9xl font-medium text-white tracking-wide"
                  style={{ 
                    fontFamily: 'Clash Grotesk',
                    fontWeight: 500,
                    lineHeight: '100%',
                    letterSpacing: '0.01em'
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </div>
            
            {/* Decarbonize Text - Character by Character */}
            <div className="absolute flex">
              {[
                { char: "D", color: "text-white" },
                { char: "e", color: "text-white" },
                { char: "c", color: "text-white" },
                { char: "a", color: "text-white" },
                { char: "r", color: "text-white" },
                { char: "b", color: "text-white" },
                { char: "o", color: "text-white" },
                { char: "n", color: "text-white" },
                { char: "i", color: "text-white" },
                { char: "z", color: "text-white" },
                { char: "e", color: "text-white" }
              ].map((item, index) => (
                <motion.span
                  key={`decarbonize-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: showDecarbonize ? 1 : 0,
                    y: showDecarbonize ? 0 : 20
                  }}
                  transition={{ 
                    duration: 0.3,
                    delay: showDecarbonize ? (index * 0.08) + 0.8 : 0
                  }}
                  className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl [@media(min-width:2560px)]:text-8xl [@media(min-width:3840px)]:text-9xl font-medium tracking-wide ${item.color}`}
                  style={{ 
                    fontFamily: 'Clash Grotesk',
                    fontWeight: 500,
                    lineHeight: '100%',
                    letterSpacing: '0.01em'
                  }}
                >
                  {item.char}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
      {/* Integrated Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`absolute top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent`}
      >
        <div className="w-full mx-auto px-4 sm:px-4 lg:px-8 2xl:px-12 [@media(min-width:2560px)]:px-16 [@media(min-width:3840px)]:px-24">
          <div className="flex items-center justify-between h-20 2xl:h-24 [@media(min-width:2560px)]:h-28 [@media(min-width:3840px)]:h-32 sm:ml-12 sm:mr-12 lg:ml-24 lg:mr-24 2xl:ml-32 2xl:mr-32 [@media(min-width:2560px)]:ml-40 [@media(min-width:2560px)]:mr-40 [@media(min-width:3840px)]:ml-48 [@media(min-width:3840px)]:mr-48">
            {/* Logo - Left */}
            <motion.div 
              className="flex items-center space-x-3"
            >
              <img src={sustainit_logo} alt="SustainIT Logo" className="w-32 sm:w-40 md:w-48 lg:w-60 2xl:w-72 [@media(min-width:2560px)]:w-80 [@media(min-width:3840px)]:w-96" />
            </motion.div>

            {/* Desktop Navigation - Center */}
            {/* <nav className="hidden md:flex items-center space-x-8 2xl:space-x-12 [@media(min-width:2560px)]:space-x-16 [@media(min-width:3840px)]:space-x-20">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-primary-500 transition-colors duration-200 font-medium text-base 2xl:text-lg [@media(min-width:2560px)]:text-xl [@media(min-width:3840px)]:text-2xl"
                  whileHover={{ y: -2 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  {link.name}
                </motion.a>
              ))}
            </nav> */}

            {/* Request Demo Button - Right */}
            <div className="hidden md:flex">
              <motion.button
                className="bg-white text-gray-900 px-6 py-2.5 2xl:px-8 2xl:py-3 [@media(min-width:2560px)]:px-10 [@media(min-width:2560px)]:py-4 [@media(min-width:3840px)]:px-12 [@media(min-width:3840px)]:py-5 rounded-full font-semibold text-base 2xl:text-lg [@media(min-width:2560px)]:text-xl [@media(min-width:3840px)]:text-2xl hover:bg-gray-100 transition-all duration-200 hover:shadow-lg hover:shadow-white/25"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                onClick={() => {
                  window.open('https://www.birchlogic.com/request-demo', '_blank');
                }}
              >
                Book Demo
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="md:hidden p-2 rounded-lg hover:bg-gray-800 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              whileTap={{ scale: 0.95 }}
            >
              {isOpen ? <X className="w-6 h-6 2xl:w-8 2xl:h-8" /> : <Menu className="w-6 h-6 2xl:w-8 2xl:h-8" />}
            </motion.button>
          </div>

          {/* Mobile Navigation */}
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ 
              opacity: isOpen ? 1 : 0, 
              height: isOpen ? 'auto' : 0 
            }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
          >
            <div className="py-4 space-y-4 border-t border-gray-800">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-gray-300 hover:text-primary-500 transition-colors py-2 text-base 2xl:text-lg"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full bg-white text-gray-900 px-6 py-3 2xl:px-8 2xl:py-4 rounded-full font-semibold text-base 2xl:text-lg hover:bg-gray-100 transition-colors">
                Request Demo
              </button>
            </div>
          </motion.div>
        </div>
      </motion.header>

      {/* Spline 3D Background */}
      <div className="absolute inset-0 z-0 w-full h-full min-h-screen">
        <div className="w-full h-full min-h-screen">
          <Spline
            scene="https://prod.spline.design/MroAOga8crT6NVrk/scene.splinecode"
            style={{ 
              width: '100%', 
              height: '100%',
              minHeight: '100vh',
              maxWidth: '100vw',
              objectFit: 'cover'
            }}
          />
        </div>
      </div>

      <div className="relative z-10 max-w-full mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 [@media(min-width:2560px)]:px-16 [@media(min-width:3840px)]:px-24 w-full pt-24 2xl:pt-32 [@media(min-width:2560px)]:pt-40 [@media(min-width:3840px)]:pt-48 pb-2 sm:pb-4 md:pb-6 lg:pb-8 2xl:pb-10 [@media(min-width:2560px)]:pb-12 [@media(min-width:3840px)]:pb-16">
        <div className="flex flex-col items-center justify-start w-full">
          {/* Main Content - Vertical Stack with Horizontal Positioning */}
          <div className="w-full flex flex-col justify-start items-stretch px-4 lg:px-24 2xl:px-32 [@media(min-width:2560px)]:px-40 [@media(min-width:3840px)]:px-56 py-8 sm:py-12 md:py-16 2xl:py-20 [@media(min-width:2560px)]:py-24 [@media(min-width:3840px)]:py-32">
            {/* Built to - Aligned left */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-start"
            >
              <h1 className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl [@media(min-width:2560px)]:text-8xl [@media(min-width:3840px)]:text-9xl font-normal leading-[0.5] tracking-normal text-white" style={{ fontFamily: 'Clash Grotesk, sans-serif', fontWeight: 400, lineHeight: '50%', letterSpacing: '0%' }}>
                Built to
              </h1>
            </motion.div>

            {/* Decarbonize - Aligned left */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex justify-start"
            >
              <h1 className="text-[4rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem] xl:text-[12rem] 2xl:text-[18rem] [@media(min-width:2560px)]:text-[22rem] [@media(min-width:3840px)]:text-[28rem] leading-tight text-left" style={{ marginLeft: '-0.05em' }}>
                <span className="text-white" style={{ fontFamily: 'Clash Grotesk', fontWeight: 500, lineHeight: '100%', letterSpacing: '0.01em' }}>Decarbonize</span>
              </h1>
            </motion.div>

            {/* Enterprise IT - Right aligned */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="flex justify-end"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl [@media(min-width:2560px)]:text-9xl [@media(min-width:3840px)]:text-[10rem] font-semibold leading-[0.5] tracking-normal text-white">
                <span style={{ fontFamily: 'Cormorant, serif', fontWeight: 600, lineHeight: '50%', letterSpacing: '0%' }}>Enterprise</span> <span className="text-white">IT.</span>
              </h1>
            </motion.div>

            {/* Features Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="w-full flex flex-col items-start justify-between mt-8 2xl:mt-12 [@media(min-width:2560px)]:mt-16 [@media(min-width:3840px)]:mt-20"
            >
              {/* Features List */}
              <div>
                <div className="space-y-2 2xl:space-y-3 [@media(min-width:2560px)]:space-y-4 [@media(min-width:3840px)]:space-y-5" style={{ 
                      fontFamily: 'Clash Grotesk', 
                      fontWeight: 500, 
                      lineHeight: '140%', 
                      letterSpacing: '0%' 
                    }}>
                  <div className="flex items-center space-x-3">
                    <h2 className="text-lg sm:text-xl md:text-2xl lg:text-[26px] 2xl:text-3xl [@media(min-width:2560px)]:text-4xl [@media(min-width:3840px)]:text-5xl font-bold text-white">
                      Features
                    </h2>
                  </div>
                  <div className="space-y-2 sm:space-y-3 2xl:space-y-4 [@media(min-width:2560px)]:space-y-5 [@media(min-width:3840px)]:space-y-6">
                    {featuresInLanguages[currentLanguageIndex].features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-2 sm:space-x-3 2xl:space-x-4 [@media(min-width:2560px)]:space-x-5 [@media(min-width:3840px)]:space-x-6"
                      >
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 2xl:w-3 2xl:h-3 [@media(min-width:2560px)]:w-4 [@media(min-width:2560px)]:h-4 [@media(min-width:3840px)]:w-5 [@media(min-width:3840px)]:h-5 border border-white rounded-full flex-shrink-0"></div>
                        <motion.p
                          key={`${currentLanguageIndex}-${index}`}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          transition={{ 
                            duration: 0.3, 
                            delay: index * 0.1,
                            ease: "easeOut"
                          }}
                          className="text-sm sm:text-base md:text-[16px] 2xl:text-lg [@media(min-width:2560px)]:text-xl [@media(min-width:3840px)]:text-2xl font-medium text-gray-300"
                        >
                          {feature}
                        </motion.p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CTA Button - Centered */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.8 }}
              className="w-full flex justify-center mt-8 2xl:mt-12 [@media(min-width:2560px)]:mt-16 [@media(min-width:3840px)]:mt-20"
            >
              <motion.button
                className="relative overflow-hidden text-white rounded-full font-semibold text-lg 2xl:text-xl [@media(min-width:2560px)]:text-2xl [@media(min-width:3840px)]:text-3xl transition-all duration-200 flex items-center group"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '10px 18px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.cursor = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cline x1='7' y1='17' x2='17' y2='7'%3E%3C/line%3E%3Cpolyline points='7,7 17,7 17,17'%3E%3C/polyline%3E%3C/svg%3E") 10 10, pointer`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.cursor = 'pointer';
                }}
                onClick={() => {
                  window.open('https://www.birchlogic.com/contact', '_blank');
                }}
              >
                {/* Expanding white background - controlled by button hover */}
                <div 
                  className="absolute bg-white rounded-full z-0 transition-all duration-300 ease-in-out group-hover:!w-full group-hover:!h-full group-hover:!top-0 group-hover:!right-0 group-hover:!transform-none"
                  style={{
                    width: '32px',
                    height: '32px',
                    top: '50%',
                    right: '12px',
                    transform: 'translateY(-50%)'
                  }}
                />
                
                {/* Text */}
                <span 
                  className="relative z-10 transition-colors duration-300 group-hover:text-black pr-3"
                  style={{
                    fontFamily: 'Clash Grotesk',
                    fontSize: '16px',
                    fontWeight: 700,
                    letterSpacing: '0.05em'
                  }}
                >
                  Get Started
                </span>
                
                {/* Arrow - positioned inside the white circle */}
                <ArrowRight 
                  className="relative z-10 w-4 h-4 2xl:w-5 2xl:h-5 [@media(min-width:2560px)]:w-6 [@media(min-width:2560px)]:h-6 [@media(min-width:3840px)]:w-7 [@media(min-width:3840px)]:h-7 font-bold text-black transition-all duration-300 ease-in-out group-hover:translate-x-0"
                  style={{
                    transform: 'translateX(-2px)'
                  }}
                />
              </motion.button>
            </motion.div>

            {/* Company Logos Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 2.0 }}
              className="w-full mt-8 sm:mt-10 md:mt-12 2xl:mt-16 [@media(min-width:2560px)]:mt-20 [@media(min-width:3840px)]:mt-24 overflow-hidden"
            >
                <div className="relative">
                  {/* Gradient overlays for smooth edges */}
                  <div className="absolute left-0 top-0 bottom-0 w-16 2xl:w-24 [@media(min-width:2560px)]:w-32 [@media(min-width:3840px)]:w-40 bg-gradient-to-r from-gray/100 via-white/20 to-transparent z-10"></div>
                  <div className="absolute right-0 top-0 bottom-0 w-16 2xl:w-24 [@media(min-width:2560px)]:w-32 [@media(min-width:3840px)]:w-40 bg-gradient-to-l from-gray/100 via-white/20 to-transparent z-10"></div>
                  
                  <motion.div
                    className="flex items-center space-x-16 md:space-x-20 lg:space-x-24 2xl:space-x-32 [@media(min-width:2560px)]:space-x-40 [@media(min-width:3840px)]:space-x-48"
                    animate={{
                      x: [0, -100 * 5] // Move by width of all logos
                    }}
                    transition={{
                      x: {
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 15,
                        ease: "linear"
                      }
                    }}
                    style={{ width: 'max-content' }}
                  >
                    {/* First set of logos */}
                    <motion.img
                      src={logo1}
                      alt="Company Logo 1"
                      className="h-8 md:h-10 lg:h-12 2xl:h-16 [@media(min-width:2560px)]:h-20 [@media(min-width:3840px)]:h-24 opacity-60 hover:opacity-100 transition-opacity duration-300 flex-shrink-0 grayscale"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    />
                    <motion.img
                      src={logo2}
                      alt="Company Logo 2"
                      className="h-8 md:h-10 lg:h-12 2xl:h-16 [@media(min-width:2560px)]:h-20 [@media(min-width:3840px)]:h-24 opacity-60 hover:opacity-100 transition-opacity duration-300 flex-shrink-0 grayscale"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    />
                    <motion.img
                      src={logo3}
                      alt="Company Logo 3"
                      className="h-8 md:h-10 lg:h-12 2xl:h-16 [@media(min-width:2560px)]:h-20 [@media(min-width:3840px)]:h-24 opacity-60 hover:opacity-100 transition-opacity duration-300 flex-shrink-0 grayscale"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    />
                    <motion.img
                      src={logo4}
                      alt="Company Logo 4"
                      className="h-8 md:h-10 lg:h-12 2xl:h-16 [@media(min-width:2560px)]:h-20 [@media(min-width:3840px)]:h-24 opacity-60 hover:opacity-100 transition-opacity duration-300 flex-shrink-0 grayscale"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    />
                    <motion.img
                      src={logo5}
                      alt="Company Logo 5"
                      className="h-8 md:h-10 lg:h-12 2xl:h-16 [@media(min-width:2560px)]:h-20 [@media(min-width:3840px)]:h-24 opacity-60 hover:opacity-100 transition-opacity duration-300 flex-shrink-0 grayscale"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    />
                    
                    {/* Duplicate set for seamless loop */}
                    <motion.img
                      src={logo1}
                      alt="Company Logo 1"
                      className="h-8 md:h-10 lg:h-12 2xl:h-16 [@media(min-width:2560px)]:h-20 [@media(min-width:3840px)]:h-24 opacity-60 hover:opacity-100 transition-opacity duration-300 flex-shrink-0 grayscale"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    />
                    <motion.img
                      src={logo2}
                      alt="Company Logo 2"
                      className="h-8 md:h-10 lg:h-12 2xl:h-16 [@media(min-width:2560px)]:h-20 [@media(min-width:3840px)]:h-24 opacity-60 hover:opacity-100 transition-opacity duration-300 flex-shrink-0 grayscale"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    />
                    <motion.img
                      src={logo3}
                      alt="Company Logo 3"
                      className="h-8 md:h-10 lg:h-12 2xl:h-16 [@media(min-width:2560px)]:h-20 [@media(min-width:3840px)]:h-24 opacity-60 hover:opacity-100 transition-opacity duration-300 flex-shrink-0 grayscale"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    />
                    <motion.img
                      src={logo4}
                      alt="Company Logo 4"
                      className="h-8 md:h-10 lg:h-12 2xl:h-16 [@media(min-width:2560px)]:h-20 [@media(min-width:3840px)]:h-24 opacity-60 hover:opacity-100 transition-opacity duration-300 flex-shrink-0 grayscale"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    />
                    <motion.img
                      src={logo5}
                      alt="Company Logo 5"
                      className="h-8 md:h-10 lg:h-12 2xl:h-16 [@media(min-width:2560px)]:h-20 [@media(min-width:3840px)]:h-24 opacity-60 hover:opacity-100 transition-opacity duration-300 flex-shrink-0 grayscale"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    />
                    <motion.img
                      src={logo6}
                      alt="Company Logo 6"
                      className="h-8 md:h-10 lg:h-12 2xl:h-16 [@media(min-width:2560px)]:h-20 [@media(min-width:3840px)]:h-24 opacity-60 hover:opacity-100 transition-opacity duration-300 flex-shrink-0 grayscale"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    />
                    <motion.img
                      src={logo7}
                      alt="Company Logo 7"
                      className="h-8 md:h-10 lg:h-12 2xl:h-16 [@media(min-width:2560px)]:h-20 [@media(min-width:3840px)]:h-24 opacity-60 hover:opacity-100 transition-opacity duration-300 flex-shrink-0 grayscale"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    />
                    <motion.img
                      src={logo8}
                      alt="Company Logo 8"
                      className="h-8 md:h-10 lg:h-12 2xl:h-16 [@media(min-width:2560px)]:h-20 [@media(min-width:3840px)]:h-24 opacity-60 hover:opacity-100 transition-opacity duration-300 flex-shrink-0 grayscale"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    />
                    <motion.img
                      src={logo9}
                      alt="Company Logo 9"
                      className="h-8 md:h-10 lg:h-12 2xl:h-16 [@media(min-width:2560px)]:h-20 [@media(min-width:3840px)]:h-24 opacity-60 hover:opacity-100 transition-opacity duration-300 flex-shrink-0 grayscale"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    />
                  </motion.div>
                </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;