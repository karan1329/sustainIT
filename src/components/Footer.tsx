'use client';

import { motion } from 'framer-motion';
import { Leaf, Twitter, Youtube, Instagram, ArrowRight } from 'lucide-react';
import logo from '../assets/sustainit-logo.svg';

export default function Footer() {
  const footerLinks = {
    explore: [
      { name: 'Case Study', href: '#' },
      { name: 'Resources', href: '#' },
      { name: 'Blogs', href: '#' },
    ],
    social: [
      { name: 'Twitter', href: '#', handle: '@birchlogic' },
      { name: 'Youtube', href: '#', handle: '@birchlogic' },
      { name: 'Instagram', href: '#', handle: '@birchlogic' },
    ],
  };

  return (
    <footer className="bg-zinc-900 pt-10 rounded-t-[4rem]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-2"
          >
            <div className="flex items-center space-x-2">
              <div className="rounded-full flex items-center justify-center">
                <img src={logo} alt="SustainIT Logo" className="w-80" />
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Pioneering Sustainable IT Solutions for a Greener Future. We help organizations reduce their carbon footprint through innovative cybersecurity solutions.
            </p>
          </motion.div>

          {/* Explore Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <h3 className="text-white font-semibold">Explore</h3>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-white font-semibold">Socials</h3>
            <ul className="space-y-3">
              {footerLinks.social.map((social) => (
                <li key={social.name} className="flex items-center space-x-2">
                  <span className="text-gray-400">{social.name}</span>
                  <span className="text-gray-500 text-sm">{social.handle}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact & Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 text-emerald-400 hover:text-emerald-300 transition-colors duration-200"
              >
                <span className="font-semibold">Contact me</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 text-white hover:text-gray-300 transition-colors duration-200"
              >
                <span className="font-semibold">Resources</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="overflow-hidden mt-0"
        >
          <div className="text-center">
            <h2 className="text-6xl md:text-8xl lg:text-9xl 2xl:text-[18rem] font-bold text-white leading-none transform translate-y-1/3" style={{ 
              fontFamily: 'Clash Grotesk, sans-serif',
              fontWeight: 500, 
              letterSpacing: '0%' 
            }}>
              Sustain<span className="text-[#28A462]">IT</span>
            </h2>
          </div>
        </motion.div>

      </div>
    </footer>
  );
}