import { tr } from '../i18n';
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import sustainit_logo from '../assets/sustainit-logo.svg';
import LanguageSwitch from './LanguageSwitch';
import sustainit_logo_dark from '../assets/sustainit-logo-dark.svg';

// Pages with a white background get the dark logo and dark links
const LIGHT_PAGES = ['/platform'];

const Navigation: React.FC = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const light = LIGHT_PAGES.includes(location.pathname);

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
    { name: tr("Home"), href: '/' },
    { name: tr("Platform"), href: '/platform' },
    { name: tr("About"), href: '/about' },
    { name: tr("Pricing"), href: '/pricing' },
    { name: tr("Contact"), href: '/contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-[100] ${scrolled ? (light ? 'bg-white/85 backdrop-blur-md shadow-[0_1px_0_#EDEDEB]' : 'bg-[#1C1C1C]/80 backdrop-blur-md') : 'bg-transparent'} transition-all duration-300`}
    >
      <div className="w-full mx-auto px-4 sm:px-4 lg:px-8 2xl:px-12 [@media(min-width:2560px)]:px-16 [@media(min-width:3840px)]:px-24">
        <div className="flex items-center justify-between h-20 2xl:h-24 [@media(min-width:2560px)]:h-28 [@media(min-width:3840px)]:h-32 sm:ml-12 sm:mr-12 lg:ml-24 lg:mr-24 2xl:ml-32 2xl:mr-32 [@media(min-width:2560px)]:ml-40 [@media(min-width:2560px)]:mr-40 [@media(min-width:3840px)]:ml-48 [@media(min-width:3840px)]:mr-48">
          {/* Logo - Left */}
          <motion.div className="flex items-center space-x-3">
            <Link to="/">
              <img src={light ? sustainit_logo_dark : sustainit_logo} alt="SustainIT Logo" className="w-32 sm:w-40 md:w-48 lg:w-60 2xl:w-72 [@media(min-width:2560px)]:w-80 [@media(min-width:3840px)]:w-96" />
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
                    ${light
                      ? isActive(link.href) ? 'text-[#1C1C1C]' : 'text-[#676767] hover:text-[#1C1C1C]'
                      : isActive(link.href) ? 'text-white' : 'text-gray-300 hover:text-white'}`}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Request Demo Button - Right */}
          <div className="hidden md:flex items-center gap-4">
            <LanguageSwitch light={light} />
            <motion.button
              className={`${light ? 'bg-[#1C1C1C] text-white hover:bg-black' : 'bg-white text-gray-900 hover:bg-gray-100 hover:shadow-lg hover:shadow-white/25'} px-6 py-2.5 2xl:px-8 2xl:py-3 [@media(min-width:2560px)]:px-10 [@media(min-width:2560px)]:py-4 [@media(min-width:3840px)]:px-12 [@media(min-width:3840px)]:py-5 rounded-full font-semibold text-base 2xl:text-lg [@media(min-width:2560px)]:text-xl [@media(min-width:3840px)]:text-2xl transition-all duration-200`}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              onClick={() => {
                window.open('https://www.birchlogic.com/contact', '_blank');
              }}
            >
              {tr("Book Demo")}
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            type="button"
            aria-label={isOpen ? tr("Close menu") : tr("Open menu")}
            aria-expanded={isOpen}
            className="md:hidden p-2 rounded-lg hover:bg-gray-800/50 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.95 }}
          >
            {isOpen ? <X className={`w-6 h-6 2xl:w-8 2xl:h-8 ${light ? 'text-[#1C1C1C]' : 'text-white'}`} /> : <Menu className={`w-6 h-6 2xl:w-8 2xl:h-8 ${light ? 'text-[#1C1C1C]' : 'text-white'}`} />}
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
          <div className={`py-4 space-y-4 border-t rounded-b-2xl backdrop-blur-md ${light ? 'border-[#EDEDEB] bg-white/95' : 'border-gray-800/30 bg-[#1C1C1C]/80'}`}>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`block transition-colors py-2 text-base 2xl:text-lg px-6 ${light ? 'text-[#595959] hover:text-[#1C1C1C]' : 'text-gray-300 hover:text-white'}`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="px-6 pb-2 space-y-3">
              <LanguageSwitch light={light} />
              <button 
                className={`w-full ${light ? 'bg-[#1C1C1C] text-white hover:bg-black' : 'bg-white text-gray-900 hover:bg-gray-100'} px-6 py-3 2xl:px-8 2xl:py-4 rounded-full font-semibold text-base 2xl:text-lg transition-colors`}
                onClick={() => {
                  window.open('https://www.birchlogic.com/contact', '_blank');
                  setIsOpen(false);
                }}
              >
                {tr("Book Demo")}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Navigation; 