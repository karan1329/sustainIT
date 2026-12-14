import { tr } from '../i18n';
import React from 'react';
import LineReveal from './LineReveal';

// One rhythm for the whole section: a heading sits 1.5–2rem above its paragraph,
// and each group sits 6–9rem from the next. Everything is left-aligned.
const heading = 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.12] tracking-[-0.01em] text-left';
const body = 'text-lg sm:text-xl md:text-2xl lg:text-[1.625rem] xl:text-[1.75rem] font-normal leading-[1.55] text-left text-[#3F3F46]';
const display = { fontFamily: 'Clash Grotesk' };

const SecondCard: React.FC = () => {
  return (
    <section className="section_layout484 py-24 md:py-32 lg:py-44 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-24 md:gap-32 lg:gap-36">
          {/* The frontier */}
          <div className="flex flex-col gap-6 md:gap-8">
            <LineReveal as="h2" className={heading} style={display}>
              {tr("Enterprise IT is the new carbon frontier")}
            </LineReveal>
            <LineReveal className={body} style={display} delay={0.15}>
              {tr("Data centres, AI workloads and a laptop refresh every three years now add up to one of the fastest-growing lines in a company's footprint. Your auditor, your biggest customers and your parent company are starting to ask about it. Decarbonising IT is no longer optional. Proving it isn't either.")}
            </LineReveal>
          </div>

          {/* The problem */}
          <div className="flex flex-col gap-6 md:gap-8">
            <LineReveal as="h2" className={heading} style={display}>
              {tr("Carbon goals are easy to set. Hard to deliver. Harder to defend.")}
            </LineReveal>
            <LineReveal className={body} style={display} delay={0.15}>
              {tr("Most IT teams already have a carbon number. Usually they have three: one from the cloud console, one from the FinOps tool and one from a spend-based estimate. None of them agree, and none would survive an audit. Without a number you trust, you can't tell what to cut first, or show that anything you cut made a difference.")}
            </LineReveal>
          </div>

          {/* The answer */}
          <div className="flex flex-col gap-6 md:gap-8">
            <LineReveal as="h2" className={heading} style={{ ...display, color: '#28A462' }}>
              {tr("We believe IT can do better.")}
            </LineReveal>
            <LineReveal className={body} style={display} delay={0.15}>
              {tr("Measure every tonne from the record that created it. Cut it with actions ranked by carbon and cost. Prove it with a receipt your auditor can follow.")}
            </LineReveal>
          </div>

          {/* The close */}
          <LineReveal as="p" className={heading} style={display}>
            {tr("Decarbonise your IT. And prove every tonne of it.")}
          </LineReveal>
        </div>
      </div>
    </section>
  );
};

export default SecondCard;
