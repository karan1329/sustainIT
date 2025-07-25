import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Pricing from './pages/Pricing';

// Wrapper component to handle page-specific styling
const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isDarkPage = location.pathname === '/' || location.pathname === '/about' || location.pathname === '/pricing';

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
      </Routes>
    </Router>
  );
}

export default App;