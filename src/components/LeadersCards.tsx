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
    description: "See the carbon cost of a service before the code ships, and benchmark GPU and region choices in real time so the cleaner option is also the one you can defend. When a customer RFP asks for carbon numbers, you send live ones."
  },
  {
    title: "Sustainability leaders",
    description: "Receive audit-grade IT data that drops straight into the corporate ESG stack (CSRD, CDP, investor dashboards), complete with full lineage and progress against net-zero targets. One dataset serves every audience, so nobody reconciles spreadsheets at quarter end."
  }
];

export default function LeadersCards() {
  const [focusedCard, setFocusedCard] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const section = sectionRef.current;
    if (!container || !section) return;
    const track = container.firstElementChild as HTMLElement | null;
    if (!track) return;

    // Scope triggers to this component so cleanup doesn't kill other sections' triggers
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      // Desktop: pin the band and let vertical scroll slide every card through, highlighted card following
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const distance = () => Math.max(0, track.scrollWidth - container.clientWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => '+=' + Math.max(distance() * 1.25, window.innerHeight * 0.6),
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const cards = track.children.length;
              setFocusedCard(Math.min(cards - 1, Math.round(self.progress * (cards - 1))));
            },
          },
        });
      });
    }, section);

    // Phones and tablets: the cards are a swipeable row; the card nearest the start is highlighted
    const onSwipe = () => {
      const first = track.firstElementChild as HTMLElement | null;
      if (!first) return;
      const step = first.offsetWidth + parseFloat(getComputedStyle(track).columnGap || '0');
      setFocusedCard(Math.round(container.scrollLeft / step));
    };
    container.addEventListener('scroll', onSwipe, { passive: true });

    return () => {
      container.removeEventListener('scroll', onSwipe);
      ctx.revert();
    };
  }, []);

  const renderCard = (data: CardData, index: number) => {
    // Dynamic background based on focus state
    const isFocused = index === focusedCard;
    const cardBg = isFocused ? 'bg-[#1C1C1C]' : 'bg-[#E2F4E60D]';

    return (
      <div
        key={index}
        className={`panel ${cardBg} rounded-2xl 2xl:rounded-3xl p-6 2xl:p-10 w-[min(525px,80vw)] 2xl:w-[700px] min-h-[300px] 2xl:min-h-[400px] flex-shrink-0 snap-start transition-colors duration-500 ease-out`}
      >
        <div className="flex flex-col">
          {/* Quote Icon */}
          <div className="mb-4 2xl:mb-6">
            <div className="bg-white rounded-full p-4 2xl:p-6 w-fit">
              <img src={QuoteIcon} alt="" aria-hidden="true" className="w-8 h-8 2xl:w-12 2xl:h-12" />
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
    <section ref={sectionRef} className="bg-[#28A462] py-16 2xl:py-24 min-h-svh">
      <div className=" mx-auto px-4 min-h-[calc(100svh-8rem)] 2xl:min-h-[calc(100svh-12rem)] flex flex-col justify-center">
        <div className="grid lg:grid-cols-2 items-start gap-12 2xl:gap-16">
          {/* Left Side - Fixed Title */}
          <div className="text-white flex justify-center w-full">
            <h2 className="text-4xl lg:text-6xl 2xl:text-7xl font-bold leading-tight" style={{
                fontFamily: 'Clash Grotesk', 
                fontWeight: 500,
                lineHeight: '120%',
            }}>
              Built for CIOs, CTOs{' '}
              <span className="block">& sustainability</span>
              <span className="block">leaders</span>
            </h2>
          </div>

          {/* Right Side - Cards Container */}
          <div ref={containerRef} className="container overflow-x-auto lg:overflow-hidden snap-x snap-mandatory lg:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex gap-8 2xl:gap-12">
              {cardData.map((card, index) => renderCard(card, index))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
