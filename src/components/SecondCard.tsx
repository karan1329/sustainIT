import React from 'react';
import ScrollReveal from './ScrollReveal';
  import { ArrowDown } from 'lucide-react';

const SecondCard: React.FC = () => {

  return (
    <section
      className="section_layout484 py-20 md:py-32 lg:py-40 bg-gray-50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div>
            {/* Main Headline - Section 1 */}
            <div className="mb-12 sm:mb-16 lg:mb-20">
              <ScrollReveal
                baseOpacity={0.1}
                enableBlur={true}
                baseRotation={2}
                blurStrength={6}
                containerClassName="my-2"
                textClassName="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium text-center leading-tight"
                wordAnimationEnd="bottom center"
              >
                Enterprise IT is the new carbon frontier
              </ScrollReveal>
              </div>

            {/* First Content Section - Section 2 */}
            <div className="mb-12 sm:mb-16 lg:mb-20">
              <div className="mb-4 sm:mb-6">
                <ScrollReveal
                  baseOpacity={0.1}
                  enableBlur={true}
                  baseRotation={3}
                  blurStrength={8}
                  containerClassName="my-2"
                  textClassName="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-justify leading-relaxed font-normal"
                  wordAnimationEnd="bottom center"
                >
                  If the IT sector were a country, it would rank as the third-largest consumer of electricity globally, and it's growing faster than almost any other sector. Boards, investors, and regulators have noticed. Decarbonising IT isn't optional anymore, it's critical.
                </ScrollReveal>
              </div>

              {/* <div className="mb-4 sm:mb-6">
                <ScrollReveal
                  baseOpacity={0.1}
                  enableBlur={true}
                  baseRotation={3}
                  blurStrength={8}
                  containerClassName="my-2"
                  textClassName="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-justify leading-relaxed font-normal"
                  wordAnimationEnd="bottom center"
                >
                  and it's growing faster than almost any other sector.
                </ScrollReveal>
              </div> */}

              {/* <div className="mb-4 sm:mb-6">
                <ScrollReveal
                  baseOpacity={0.1}
                  enableBlur={true}
                  baseRotation={3}
                  blurStrength={8}
                  containerClassName="my-2"
                  textClassName="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-justify leading-relaxed font-normal"
                  wordAnimationEnd="bottom center"
                >
                  Boards, investors, and regulators have noticed.
                </ScrollReveal>
              </div> */}

              {/* <div>
                <ScrollReveal
                  baseOpacity={0.1}
                  enableBlur={true}
                  baseRotation={3}
                  blurStrength={8}
                  containerClassName="my-2"
                  textClassName="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-justify leading-relaxed font-normal"
                  wordAnimationEnd="bottom center"
                >
                  Decarbonising IT isn't optional anymore, it's critical.
                </ScrollReveal>
              </div> */}
            </div>

            {/* Problem Section - Section 3 */}
            <div className="mb-12 sm:mb-16 lg:mb-20">
              <div className="mb-8 sm:mb-12 lg:mb-16">
                <ScrollReveal
                  baseOpacity={0.1}
                  enableBlur={true}
                  baseRotation={2}
                  blurStrength={6}
                  containerClassName="my-2"
                  textClassName="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium text-justify leading-tight"
                  wordAnimationEnd="bottom center"
                >
                  Carbon goals are easy to set but hard to deliver. 
                </ScrollReveal>
              </div>

              <div className="mb-4 sm:mb-6">
                <ScrollReveal
                  baseOpacity={0.1}
                  enableBlur={true}
                  baseRotation={3}
                  blurStrength={8}
                  containerClassName="my-2"
                  textClassName="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-justify leading-relaxed font-normal"
                  wordAnimationEnd="bottom center"
                >
                  Most teams still operate blindfolded, with fragmented or incomplete emissions data. Priorities conflict. Guidance is missing. Teams don't have clear, credible paths to reduce emissions without disrupting operations.
                </ScrollReveal>
              </div>

              {/* <div className="mb-4 sm:mb-6">
                <ScrollReveal
                  baseOpacity={0.1}
                  enableBlur={true}
                  baseRotation={3}
                  blurStrength={8}
                  containerClassName="my-2"
                  textClassName="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-justify leading-relaxed font-normal"
                  wordAnimationEnd="bottom center"
                >
                  emissions data. Priorities conflict. Guidance is missing.
                </ScrollReveal>
              </div> */}

              {/* <div>
                <ScrollReveal
                  baseOpacity={0.1}
                  enableBlur={true}
                  baseRotation={3}
                  blurStrength={8}
                  containerClassName="my-2"
                  textClassName="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-justify leading-relaxed font-normal"
                  wordAnimationEnd="bottom center"
                >
                  Teams don't have clear, credible paths to reduce emissions without disrupting operations.
                </ScrollReveal>
              </div> */}
            </div>

            {/* Solution Section - Section 4 */}
            <div>
              <div className="mb-8 sm:mb-12 lg:mb-16">
                <ScrollReveal
                  baseOpacity={0.1}
                  enableBlur={true}
                  baseRotation={2}
                  blurStrength={6}
                  containerClassName="my-2"
                  textClassName="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium text-center leading-tight"
                  wordAnimationEnd="bottom center"
                  customStyle={{ color: '#28A462' }}
                >
                  We believe IT can do better.
                </ScrollReveal>
              </div>

              <div>
                <ScrollReveal
                  baseOpacity={0.1}
                  enableBlur={true}
                  baseRotation={2}
                  blurStrength={6}
                  containerClassName="my-2"
                  textClassName="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium text-center leading-tight"
                  wordAnimationEnd="bottom center"
                >
                  No guesswork, no disruption, just measurable results. 
                </ScrollReveal>
              </div>

              <div>
                <ScrollReveal
                  baseOpacity={0.1}
                  enableBlur={true}
                  baseRotation={2}
                  blurStrength={6}
                  containerClassName="my-2"
                  textClassName="text-md sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-medium text-center leading-tight"
                  wordAnimationEnd="bottom center"
                >
                  We're building the tools to make it happen. <ArrowDown />
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecondCard;