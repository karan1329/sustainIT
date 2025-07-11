import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import QuoteIcon from '../assets/qoute.svg';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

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
  const [focusedCard, setFocusedCard] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let sections = gsap.utils.toArray(".panel");

    const scrollTween = gsap.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: ".container",
        start: "center center",
        end: "bottom center",
        scrub: 1,
        onUpdate: (self) => {
          // Calculate which card should be focused based on scroll progress
          const progress = self.progress;
          const cardIndex = Math.round(progress * (sections.length - 1));
          setFocusedCard(cardIndex);
        }
      }
    });

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const renderCard = (data: CardData, index: number) => {
    // Dynamic background based on focus state
    const isFocused = index === focusedCard;
    const cardBg = isFocused ? 'bg-[#1C1C1C]' : 'bg-[#E2F4E60D]';

    return (
      <div
        key={index}
        className={`panel ${cardBg} rounded-2xl 2xl:rounded-3xl p-6 2xl:p-10 w-[525px] 2xl:w-[700px] h-[300px] 2xl:h-[400px] flex-shrink-0 transition-all duration-500 ease-out`}
      >
        <div className="h-[300px] 2xl:h-[400px] flex flex-col">
          {/* Quote Icon */}
          <div className="mb-4 2xl:mb-6">
            <div className="bg-white rounded-full p-4 2xl:p-6 w-fit">
              <img src={QuoteIcon} alt="Quote" className="w-8 h-8 2xl:w-12 2xl:h-12" />
            </div>
          </div>
          
          <h3 
            className="text-3xl 2xl:text-5xl font-bold text-white mb-4 2xl:mb-6" 
            style={{
              fontFamily: 'Clash Grotesk', 
              fontWeight: 600,
              lineHeight: '120%',
            }}
          >
            {data.title}
          </h3>
          
          <p 
            className="text-white/90 text-base 2xl:text-xl leading-relaxed 2xl:leading-relaxed" 
            style={{
              fontFamily: 'Manrope', 
              fontWeight: 500,
              lineHeight: '1.8em',
            }}
          >
            {data.description}
          </p>
        </div>
      </div>
    );
  };

  return (
    <section className="bg-[#28A462] py-16 2xl:py-24 min-h-screen">
      <div className=" mx-auto px-4 min-h-screen flex flex-col justify-center">
        <div className="grid lg:grid-cols-2 items-start gap-12 2xl:gap-16">
          {/* Left Side - Fixed Title */}
          <div className="text-white flex justify-center w-full">
            <h2 className="text-4xl lg:text-6xl 2xl:text-7xl font-bold leading-tight" style={{
                fontFamily: 'Clash Grotesk', 
                fontWeight: 500,
                lineHeight: '120%',
            }}>
              Built for CIOs, CTOs{' '}
              <span className="block">& Sustainability</span>
              <span className="block">Leaders</span>
            </h2>
          </div>

          {/* Right Side - Cards Container */}
          <div ref={containerRef} className="container overflow-hidden">
            <div className="flex gap-8 2xl:gap-12">
              {cardData.map((card, index) => renderCard(card, index))}
            </div>
          </div>
        </div>

        {/* Progress Indicators */}
        {/* <div className="flex justify-center items-center gap-3 mt-8 2xl:mt-12">
          {cardData.map((_, index) => (
            <motion.div
              key={index}
              className={`w-3 h-3 2xl:w-4 2xl:h-4 rounded-full transition-all duration-300 ${
                index === focusedCard ? 'bg-white' : 'bg-white/30'
              }`}
              animate={{
                scale: index === focusedCard ? 1.2 : 1,
                opacity: index === focusedCard ? 1 : 0.5
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div> */}
      </div>
    </section>
  );
}
