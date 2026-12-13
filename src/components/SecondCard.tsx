import React from 'react';
import { ArrowDown } from 'lucide-react';
import LineReveal from './LineReveal';

// One rhythm for the whole section: a heading sits 1.5–2rem above its paragraph,
// and each group sits 6–9rem from the next.
const heading = 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.12] tracking-[-0.01em]';
const body = 'text-lg sm:text-xl md:text-2xl lg:text-[1.75rem] xl:text-[2rem] font-normal leading-[1.5] text-justify';
const display = { fontFamily: 'Clash Grotesk' };

const SecondCard: React.FC = () => {
  return (
    <section className="section_layout484 py-24 md:py-32 lg:py-44 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-24 md:gap-32 lg:gap-36">
          {/* The frontier */}
          <div className="flex flex-col gap-6 md:gap-8">
            <LineReveal as="h2" className={`${heading} text-center`} style={display}>
              Enterprise IT is the new carbon frontier
            </LineReveal>
            <LineReveal className={body} style={display}>
              If the IT sector were a country, it would rank as the third-largest consumer of electricity globally, and it's growing faster than almost any other sector. Boards, investors, and regulators have noticed. Decarbonising IT is no longer optional.
            </LineReveal>
          </div>

          {/* The problem */}
          <div className="flex flex-col gap-6 md:gap-8">
            <LineReveal as="h2" className={`${heading} text-left`} style={display}>
              Carbon goals are easy to set but hard to deliver.
            </LineReveal>
            <LineReveal className={body} style={display}>
              Most teams still operate blindfolded, with fragmented or incomplete emissions data. Priorities conflict. Guidance is missing. Teams don't have clear, credible paths to reduce emissions without disrupting operations.
            </LineReveal>
          </div>

          {/* The answer */}
          <div className="flex flex-col items-center gap-4 md:gap-6 text-center">
            <LineReveal as="h2" className={heading} style={{ ...display, color: '#28A462' }}>
              We believe IT can do better.
            </LineReveal>
            <LineReveal as="p" className={heading} style={display}>
              No guesswork, no disruption, just measurable results.
            </LineReveal>
            <p className="mt-4 md:mt-6 flex items-center gap-2 text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium" style={display}>
              We're building the tools to make it happen.
              <ArrowDown className="w-[1em] h-[1em]" aria-hidden="true" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecondCard;
