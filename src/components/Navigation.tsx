import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import sustainit_logo from '../assets/sustainit-logo.svg';

const Navigation: React.FC = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Pricing', href: '/pricing' },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-[100] ${scrolled ? 'bg-[#1C1C1C]/80 backdrop-blur-md' : 'bg-transparent'} transition-all duration-300`}
    >
      <div className="w-full mx-auto px-4 sm:px-4 lg:px-8 2xl:px-12 [@media(min-width:2560px)]:px-16 [@media(min-width:3840px)]:px-24">
        <div className="flex items-center justify-between h-20 2xl:h-24 [@media(min-width:2560px)]:h-28 [@media(min-width:3840px)]:h-32 sm:ml-12 sm:mr-12 lg:ml-24 lg:mr-24 2xl:ml-32 2xl:mr-32 [@media(min-width:2560px)]:ml-40 [@media(min-width:2560px)]:mr-40 [@media(min-width:3840px)]:ml-48 [@media(min-width:3840px)]:mr-48">
          {/* Logo - Left */}
          <motion.div className="flex items-center space-x-3">
            <Link to="/">
              <img src={sustainit_logo} alt="SustainIT Logo" className="w-32 sm:w-40 md:w-48 lg:w-60 2xl:w-72 [@media(min-width:2560px)]:w-80 [@media(min-width:3840px)]:w-96" />
            </Link>
          </motion.div>

          {/* Desktop Navigation - Center */}
          <nav className="hidden md:flex items-center space-x-8 2xl:space-x-12 [@media(min-width:2560px)]:space-x-16 [@media(min-width:3840px)]:space-x-20">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                <Link
                  to={link.href}
                  className={`text-sm font-medium transition-colors duration-200 
                    ${isActive(link.href) ? 'text-white' : 'text-gray-300 hover:text-white'}`}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </nav>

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
            className="md:hidden p-2 rounded-lg hover:bg-gray-800/50 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.95 }}
          >
            {isOpen ? <X className="w-6 h-6 2xl:w-8 2xl:h-8 text-white" /> : <Menu className="w-6 h-6 2xl:w-8 2xl:h-8 text-white" />}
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
          <div className="py-4 space-y-4 border-t border-gray-800/30 bg-[#1C1C1C]/80 backdrop-blur-md rounded-b-2xl">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="block text-gray-300 hover:text-white transition-colors py-2 text-base 2xl:text-lg px-6"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="px-6 pb-2">
              <button 
                className="w-full bg-white text-gray-900 px-6 py-3 2xl:px-8 2xl:py-4 rounded-full font-semibold text-base 2xl:text-lg hover:bg-gray-100 transition-colors"
                onClick={() => {
                  window.open('https://www.birchlogic.com/request-demo', '_blank');
                  setIsOpen(false);
                }}
              >
                Book Demo
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Navigation; 