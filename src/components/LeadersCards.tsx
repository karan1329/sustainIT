import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import QuoteIcon from '../../public/qoute.svg';

interface CardData {
  title: string;
  description: string;
}

const cardData: CardData[] = [
  {
    title: "CIOs",
    description: "Get a single, defensible ledger for cost, carbon and compliance. Quarterly ESG filings shift from spreadsheet marathons to a one-click export, and budget conversations link every emission cut to a clear OPEX line item."
  },
  {
    title: "CTOs",
    description: "Quarterly ESG filings become one-click exports instead of spreadsheet marathons. See service-level impact before code ships. Customer RFPs include live carbon metrics. GPU and region choices are benchmarked in real time."
  },
  {
    title: "Sustainability leaders",
    description: " Receive audit-grade IT data that drops straight into the corporate ESG stack → CSRD, CDP, investor dashboards, complete with full lineage and progress against net-zero targets. One dataset, many audiences, no reconciliations."
  }
];

export default function LeadersCards() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [leftValue, setLeftValue] = useState(0);
  
  // Card dimensions and spacing
  const cardWidth = 450; // Increased card width
  const cardGap = 32; // Increased gap
  const totalMovementSize = cardWidth + cardGap;
  const containerWidth = 800; // Increased viewport width

  // Auto-advance carousel every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextCard();
    }, 4000);

    return () => clearInterval(interval);
  }, [leftValue]);

  const nextCard = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    const totalCardsWidth = cardData.length * totalMovementSize;
    if (totalCardsWidth - Math.abs(leftValue) > containerWidth) {
      const newLeftValue = leftValue - totalMovementSize;
      setLeftValue(newLeftValue);
      setCurrentIndex((prev) => (prev + 1) % cardData.length);
    }
    
    setTimeout(() => setIsAnimating(false), 600);
  };

  const prevCard = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    if (leftValue !== 0) {
      const newLeftValue = leftValue + totalMovementSize;
      setLeftValue(newLeftValue);
      setCurrentIndex((prev) => (prev - 1 + cardData.length) % cardData.length);
    }
    
    setTimeout(() => setIsAnimating(false), 600);
  };

  const renderCard = (data: CardData, index: number) => {
    // Different background colors for each card
    const cardColors = [
      'bg-[#1C1C1C]', // Dark charcoal for CIOs
      'bg-[#E2F4E60D]', // Dark green for CTOs
      'bg-[#E2F4E60D]'  // Dark blue for Sustainability Leaders
    ];

    return (
      <div
        key={index}
        className={`${cardColors[index]} rounded-2xl p-6 w-[525px] h-[300px] flex-shrink-0`}
      >
        <div className="h-[300px] flex flex-col">
          {/* Quote Icon */}
          <div className="mb-4">
            <div className="bg-white rounded-full p-4 w-fit">
              <img src={QuoteIcon} alt="Quote" className="w-8 h-8" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-white mb-4" style={{
              fontFamily: 'Clash Grotesk', 
              fontWeight: 600,
              lineHeight: '120%',
            }}>
              {data.title}
            </h3>
            <p className="text-white/90 text-base leading-relaxed" style={{
              fontFamily: 'Manrope', 
              fontWeight: 500,
              lineHeight: '1.8em',
            }}>
              {data.description}
            </p>
        </div>
      </div>
    );
  };

  return (
    <section className="bg-[#28A462] flex items-center justify-center py-32">
      <div className="w-full mx-auto">
        <div className="grid lg:grid-cols-2 items-center gap-20">
          {/* Left Side - Title */}
          <motion.div 
            className="text-white w-full flex justify-start lg:justify-center px-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl lg:text-6xl font-bold leading-tight" style={{
                fontFamily: 'Clash Grotesk', 
                fontWeight: 500,
                lineHeight: '120%',
            }}>
              Built for CIOs, CTOs{' '}
              <span className="block">& Sustainability</span>
              <span className="block">Leaders</span>
            </h2>
          </motion.div>

          {/* Right Side - Sliding Carousel */}
          <div className="relative flex items-center justify-center w-full">
            <div className="relative h-96 overflow-hidden w-full">
              {/* Cards Container */}
              <motion.div 
                className="flex gap-8 h-full"
                animate={{ x: leftValue }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                {cardData.map((card, index) => renderCard(card, index))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* Control Buttons - Centered Below */}
        <div className="flex justify-center items-center gap-6">
          <motion.button
            onClick={prevCard}
            className="border border-white rounded-full p-2 backdrop-blur-sm transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            disabled={isAnimating || leftValue === 0}
          > 
            <ChevronLeft className="w-6 h-6 text-white" />
          </motion.button>
          
          <motion.button
            onClick={nextCard}
            className="border border-white rounded-full p-2 backdrop-blur-sm transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            disabled={isAnimating}
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
