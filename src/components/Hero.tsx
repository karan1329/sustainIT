import { tr, getLang } from '../i18n';
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import Spline from '@splinetool/react-spline';
import type { Application } from '@splinetool/runtime';
import sustainit_loader_logo from '../assets/sustainit.svg';
import client_amcs from '../assets/clients/amcs.png';
import client_ks_partners from '../assets/clients/ks-partners.png';
import client_mbs_global from '../assets/clients/mbs-global.png';
import client_batra_numerro from '../assets/clients/batra-numerro.png';
import client_saarthee from '../assets/clients/saarthee.png';
import client_fusionedge from '../assets/clients/fusionedge.png';
import client_nexwave from '../assets/clients/nexwave.png';
import client_m_intergraph from '../assets/clients/m-intergraph.png';
import client_nest_money from '../assets/clients/nest-money.png';
import client_coforge from '../assets/clients/coforge.png';
import client_figbytes from '../assets/clients/figbytes.png';
import client_xammer from '../assets/clients/xammer.png';
import client_watermelon_software from '../assets/clients/watermelon-software.png';
import client_waterloo_intuition from '../assets/clients/waterloo-intuition.png';
import client_lambdavision from '../assets/clients/lambdavision.png';

// Firm clients, from birchlogic.com's canonical list (app/lib/clients.ts, kind === 'firm').
// `scale` sizes each mark by visual area (sqrt of 3.5 / its aspect ratio), so square and long logos carry equal weight.
const partnerLogos = [
  { src: client_amcs, scale: 1.108, name: 'AMCS Group' },
  { src: client_ks_partners, scale: 1.543, name: 'K&S Partners' },
  { src: client_mbs_global, scale: 0.963, name: 'MBS Global' },
  { src: client_batra_numerro, scale: 0.988, name: 'Batra Numerro' },
  { src: client_saarthee, scale: 1.055, name: 'Saarthee' },
  { src: client_fusionedge, scale: 0.925, name: 'Fusionedge' },
  { src: client_nexwave, scale: 1.662, name: 'Nexwave' },
  { src: client_m_intergraph, scale: 0.83, name: 'M Intergraph Systems' },
  { src: client_nest_money, scale: 0.743, name: 'Nest Money' },
  { src: client_coforge, scale: 0.905, name: 'Coforge' },
  { src: client_figbytes, scale: 0.994, name: 'FigBytes' },
  { src: client_xammer, scale: 1.042, name: 'Xammer' },
  { src: client_watermelon_software, scale: 0.916, name: 'Watermelon Software' },
  { src: client_waterloo_intuition, scale: 1.012, name: 'Waterloo Intuition' },
  { src: client_lambdavision, scale: 0.734, name: 'LambdaVision' },
];

// the intro plays once per visit
let introPlayed = false;

const ROTATION = [
  {
    lang: 'en',
    intro: 'SustainIT measures, explains and reduces the carbon, cost and compliance footprint of your IT: cloud, data centres, endpoints, vendors, business applications and AI.',
    features: ['See every estate in one view', 'Prove every figure', 'Act on what saves most'],
  },
  {
    lang: 'de',
    intro: 'SustainIT misst, erklärt und senkt den CO₂-, Kosten- und Compliance-Fußabdruck Ihrer IT: Cloud, Rechenzentren, Endgeräte, Lieferanten, Geschäftsanwendungen und KI.',
    features: ['Alle Bereiche in einer Ansicht', 'Jede Zahl belegen', 'Zuerst handeln, wo es am meisten bringt'],
  },
  {
    lang: 'nl',
    intro: 'SustainIT meet, verklaart en verlaagt de CO₂-, kosten- en compliancevoetafdruk van uw IT: cloud, datacenters, endpoints, leveranciers, bedrijfsapplicaties en AI.',
    features: ['Elk onderdeel in één overzicht', 'Elk cijfer onderbouwd', 'Eerst doen wat het meeste oplevert'],
  },
];

const Hero: React.FC = () => {
  const navigate = useNavigate();
  // The 3D background only renders while the hero is on screen; off-screen it would keep the GPU busy and make scrolling stutter
  const splineApp = useRef<Application | null>(null);
  const heroVisible = useRef(true);
  const heroRoot = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = heroRoot.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      heroVisible.current = entry.isIntersecting;
      const app = splineApp.current;
      if (!app) return;
      if (entry.isIntersecting) app.play(); else app.stop();
    }, { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Loader state
  const [loading, setLoading] = useState(!introPlayed);
  const [showDecarbonize, setShowDecarbonize] = useState(false);

  // rotate only once the intro is out of the way, so the reader's own language is seen first
  useEffect(() => {
    if (loading) return;
    const id = setInterval(() => setTurn((t) => (t + 1) % ROTATION.length), 3500);
    return () => clearInterval(id);
  }, [loading]);

  // the intro and feature list take turns in three languages, starting with the reader's own
  const [turn, setTurn] = useState(() => Math.max(0, ROTATION.findIndex((r) => r.lang === getLang())));

  // Loader effect
  useEffect(() => {
    // Show "Decarbonize" after 2 seconds
    const textTimer = setTimeout(() => {
      setShowDecarbonize(true);
    }, 2000);

    // Hide loader after 5 seconds
    const loaderTimer = setTimeout(() => {
      setLoading(false);
      introPlayed = true;
    }, 5000);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(loaderTimer);
    };
  }, []);

  return (
    <div
      ref={(node) => { ref(node); heroRoot.current = node; }}
      className="relative flex flex-col overflow-hidden"
    >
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
              {(getLang() === 'de' ? 'Dekarbonisieren' : 'Decarbonise').split('').map((char) => ({ char, color: 'text-white' })).map((item, index) => (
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

      {/* Spline 3D Background */}
      <div className="absolute inset-0 z-0 w-full h-full min-h-screen">
        <div className="w-full h-full min-h-screen">
          <Spline
            scene="https://prod.spline.design/MroAOga8crT6NVrk/scene.splinecode"
            onLoad={(app) => { splineApp.current = app; if (!heroVisible.current) app.stop(); }}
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
            {/* One heading in one typeface. The block is as wide as "Decarbonize", so "Enterprise IT."
                ends exactly under its last letter; the two small lines share one size and weight. */}
            <h1 className="self-start w-fit max-w-full flex flex-col gap-[0.06em] text-white" style={{ fontFamily: 'Clash Grotesk, sans-serif' }}>
              <motion.span
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="block text-[clamp(1.75rem,4.1vw,5.25rem)] leading-none"
                style={{ fontWeight: 400 }}
              >
                {getLang() === 'de' ? 'Gebaut zum' : 'Built to'}
              </motion.span>{' '}
              <motion.span
                initial={{ opacity: 0, x: -50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
                className={`block leading-[0.95] tracking-[-0.01em] -ml-[0.05em] ${getLang() === 'de' ? 'text-[clamp(2rem,9.6vw,12.5rem)]' : 'text-[clamp(3rem,13.4vw,17rem)]'}`}
                style={{ fontWeight: 500 }}
              >
                {getLang() === 'de' ? 'Dekarbonisieren' : 'Decarbonise'}
              </motion.span>{' '}
              <motion.span
                initial={{ opacity: 0, x: 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 1.0 }}
                className="block self-end text-[clamp(1.75rem,4.1vw,5.25rem)] leading-none"
                style={{ fontWeight: 400 }}
              >
                {getLang() === 'de' ? 'Ihrer Unternehmens-IT.' : 'Enterprise IT.'}
              </motion.span>
            </h1>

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
                  {/* all three share one cell, so the block keeps the height of the longest */}
                  <div className="grid">
                    {ROTATION.map((r, i) => (
                      <div key={r.lang} lang={r.lang} aria-hidden={i !== turn} className={`[grid-area:1/1] space-y-2 sm:space-y-3 transition-all duration-700 ${i === turn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}>
                  <p className="max-w-xl text-sm sm:text-base 2xl:text-lg [@media(min-width:2560px)]:text-xl [@media(min-width:3840px)]:text-2xl leading-relaxed text-gray-300 pb-2" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 400 }}>
                    {r.intro}
                  </p>
<div className="space-y-2 sm:space-y-3 2xl:space-y-4 [@media(min-width:2560px)]:space-y-5 [@media(min-width:3840px)]:space-y-6">
                    {r.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center space-x-2 sm:space-x-3 2xl:space-x-4 [@media(min-width:2560px)]:space-x-5 [@media(min-width:3840px)]:space-x-6"
                      >
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 2xl:w-3 2xl:h-3 [@media(min-width:2560px)]:w-4 [@media(min-width:2560px)]:h-4 [@media(min-width:3840px)]:w-5 [@media(min-width:3840px)]:h-5 border border-white rounded-full flex-shrink-0"></div>
                        <p className="text-sm sm:text-base md:text-[16px] 2xl:text-lg [@media(min-width:2560px)]:text-xl [@media(min-width:3840px)]:text-2xl font-medium text-gray-300">{feature}</p>
                      </div>
                    ))}
                  </div>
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
                  navigate('/contact');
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
                  {tr("Get Started")}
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
                  
                  {/* Logos rendered twice; shifting by exactly -50% makes the loop seamless */}
                  <motion.div
                    className="flex items-center [--logo-h:26px] md:[--logo-h:32px] lg:[--logo-h:38px] 2xl:[--logo-h:48px]"
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{
                      x: {
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 100,
                        ease: "linear"
                      }
                    }}
                    style={{ width: 'max-content' }}
                  >
                    {[...partnerLogos, ...partnerLogos].map((logo, index) => (
                      <motion.img
                        key={index}
                        src={logo.src}
                        alt={index < partnerLogos.length ? logo.name : ''}
                        aria-hidden={index >= partnerLogos.length}
                        className="w-auto mr-14 md:mr-20 lg:mr-24 2xl:mr-32 opacity-60 hover:opacity-100 transition-opacity duration-300 flex-shrink-0 brightness-0 invert"
                        style={{ height: `calc(var(--logo-h) * ${logo.scale})` }}
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                      />
                    ))}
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