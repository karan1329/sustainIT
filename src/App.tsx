import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';

// Wrapper component to handle page-specific styling
const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isDarkPage = location.pathname === '/' || 
                    location.pathname === '/about' || 
                    location.pathname === '/pricing' ||
                    location.pathname === '/contact';

  return (
    <div className={`min-h-screen ${isDarkPage ? 'bg-[#1C1C1C]' : 'bg-white'}`}>
      <Navigation />
      <main className={isDarkPage ? '' : 'pt-20'}> {/* Add padding top only for light pages */}
        {children}
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
        <Route path="/pricing" element={<PageWrapper><Pricing /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
      </Routes>
    </Router>
  );
}

export default App;