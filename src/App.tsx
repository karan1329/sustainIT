import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import { MotionConfig } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { startSmoothScroll, resetScroll } from './lib/smoothScroll';
import Home from './pages/Home';
import About from './pages/About';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';
import Platform from './pages/Platform';
import { tr, useLang } from './i18n';

// Reset scroll on route change so client-side navigation opens each page at the top
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    resetScroll();
    // The new page's pins and reveals measure themselves against the top of the page
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname]);
  return null;
};

// Wrapper component to handle page-specific styling
const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isDarkPage = location.pathname === '/' || 
                    location.pathname === '/about' || 
                    location.pathname === '/pricing' ||
                    location.pathname === '/contact';

  return (
    <div className={`min-h-svh ${isDarkPage ? 'bg-[#1C1C1C]' : 'bg-white'}`}>
      <Navigation />
      <main className={isDarkPage ? '' : 'pt-20'}> {/* Add padding top only for light pages */}
        {children}
      </main>
      <Footer />
    </div>
  );
};

function App() {
  useEffect(() => startSmoothScroll(), []);
  const lang = useLang();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = tr('SustainIT: Decarbonise your IT');
    document.querySelector('meta[name="description"]')?.setAttribute('content', tr('SustainIT measures, explains and reduces the carbon, cost and compliance footprint of your IT: cloud, data centres, endpoints, vendors, business applications and AI.'));
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [lang]);

  return (
    <MotionConfig reducedMotion="user">
    <Router>
      <ScrollToTop />
      {/* a fresh tree per language, so split and pinned text is rebuilt from the new strings */}
      <Routes key={lang}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/platform" element={<PageWrapper><Platform /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
        <Route path="/pricing" element={<PageWrapper><Pricing /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
      </Routes>
    </Router>
    </MotionConfig>
  );
}

export default App;