import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import Image1 from '../assets/image1.webp';
import Image2 from '../assets/image2.webp';
import Image3 from '../assets/image3.webp';
import Image4 from '../assets/image4.webp';
import Image5 from '../assets/image5.webp';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const ThirdCard: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let titleText: SplitType | undefined;
    let descText: SplitType | undefined;
    // Scope triggers to this component so cleanup doesn't kill other sections' triggers
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
    if (!reduceMotion) {
    // Stagger animation for the first section text
    titleText = new SplitType(".stagger-title", { types: "words" });
    descText = new SplitType(".stagger-description", { types: "words" });

    // Animate title text
    if (titleText.words) {
      gsap.fromTo(titleText.words, 
        { 
          opacity: 0, 
          x: -30 
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".stagger-title",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }

    // Animate description text
    if (descText.words) {
      gsap.fromTo(descText.words, 
        { 
          opacity: 0, 
          x: -30 
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          delay: 0.3,
          scrollTrigger: {
            trigger: ".stagger-description",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }

    }

    // Select only the animated sections (starting from third section)
    const sections = gsap.utils.toArray<HTMLElement>('.animated-section');
    const panels = gsap.utils.toArray<HTMLElement>(':scope > section', wrapperRef.current).slice(1);

    const mm = gsap.matchMedia();
    // Desktop: the panels pin and stack. A plain ScrollTrigger pin (no empty scrubbed tween) keeps it light.
    mm.add('(min-width: 1024px)', () => {
      sections.forEach((section) => {
        ScrollTrigger.create({ trigger: section, start: 'top top', end: 'bottom top', pin: true, pinSpacing: false, anticipatePin: 1 });
      });
    });
    // Each panel's content rises into place as the panel arrives (transform and opacity only, no scaling)
    if (!reduceMotion) {
      panels.forEach((panel) => {
        const content = panel.querySelector<HTMLElement>('.max-w-6xl');
        if (!content) return;
        gsap.fromTo(content,
          { y: 48, opacity: 0.2 },
          { y: 0, opacity: 1, ease: 'power2.out', scrollTrigger: { trigger: panel, start: 'top 92%', end: 'top 35%', scrub: 0.6 } }
        );
      });
    }

    }, wrapperRef);

    return () => {
      ctx.revert();
      titleText?.revert();
      descText?.revert();
    };
  }, []);

  return (
    <div ref={wrapperRef} className='cards-wrapper' style={{
      backgroundColor: "#808080"
    }}>
        {/* First section */}
        <section className="">
         <div className="flex min-h-[400px] items-center justify-between bg-[#1C1C1C] border-t border-gray-600 shadow-md px-4">
           <div className="mx-auto w-full px-2 py-16 sm:p-16 lg:p-24">
             <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
               {/* Left Section */}
               <div className="flex-1 flex flex-col justify-center">
                 <div className="stagger-title text-white text-center lg:text-left" style={{ 
                   fontFamily: 'Clash Grotesk', 
                   fontWeight: 500, 
                   lineHeight: '140%', 
                   letterSpacing: '0%' 
                 }}>
                   <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">We start with visibility</span>
                   <br />
                   <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">and move toward action.</span>
                 </div>
               </div>
               
               {/* Right Section */}
               <div className="flex-1 flex flex-col justify-center lg:pl-8">
                 <p className="stagger-description text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed">
                   SustainIT is built for CIOs, IT architects, sustainability leaders, and cloud teams who want to do more than guess.
                 </p>
               </div>
             </div>
           </div>
         </div>
       </section>

      <section className="animated-section">
        <div className="flex min-h-svh lg:h-svh items-center justify-center bg-[#1C1C1C] border-t border-gray-600 shadow-sm px-4 py-20 lg:py-0">
          <div className="max-w-6xl mx-auto w-full">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-0">
              {/* Left Side - Image */}
              <div className="flex justify-center lg:justify-end">
                <img loading="lazy" decoding="async" src={Image1} alt="Unified IT visibility dashboard" className="w-full max-w-md sm:max-w-xl lg:max-w-2xl h-auto" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left" style={{ 
                  fontFamily: 'Clash Grotesk', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>Unified IT Visibility</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed mb-6" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>Your entire IT operations, finally in one view.</p>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-md lg:text-lg leading-relaxed" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  SustainIT pulls live telemetry from cloud, data centres, SaaS, endpoints, and more into a single interface. The result is a crisp, always-current picture of your digital estate’s cost, carbon, and compliance.                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Third section - stacking starts here */}
      <section className="animated-section">
        <div className="flex min-h-svh lg:h-svh items-center justify-center bg-[#1C1C1C] border-t border-gray-600 shadow-sm px-4 py-20 lg:py-0">
          <div className="max-w-6xl mx-auto w-full">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-0">
              {/* Left Side - Image */}
              <div className="flex justify-center lg:justify-end">
                <img loading="lazy" decoding="async" src={Image2} alt="Intelligence layer building emission baselines" className="w-full max-w-md sm:max-w-xl lg:max-w-2xl h-auto" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left" style={{ 
                  fontFamily: 'Clash Grotesk', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>Intelligence Layer</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed mb-6" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  Where raw telemetry becomes a baseline you can measure against.</p>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-md lg:text-lg leading-relaxed" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  The intelligence layer turns usage into energy and energy into emissions, using the emission factor of the grid each workload actually runs on, and builds a baseline per service and per region. That baseline shows you where the carbon is concentrated, and it is what every later saving gets measured against.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fourth section */}
      <section className="animated-section">
        <div className="flex min-h-svh lg:h-svh items-center justify-center bg-[#1C1C1C] border-t border-gray-600 shadow-sm px-4 py-20 lg:py-0">
          <div className="max-w-6xl mx-auto w-full">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-0">
              {/* Left Side - Image */}
              <div className="flex justify-center lg:justify-end">
                <img loading="lazy" decoding="async" src={Image3} alt="Audit trail for every metric" className="w-full max-w-md sm:max-w-xl lg:max-w-2xl h-auto" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left" style={{ 
                  fontFamily: 'Clash Grotesk', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>Data Auditability & Compliance</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed mb-6" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  A click-through audit trail for every metric.</p>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-md lg:text-lg leading-relaxed" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  Each number in SustainIT carries its source file, emission factor, and calculation notes with it. When a regulator, investor, or internal auditor asks “how did you get this figure?” you open the panel and show the path. Plain, transparent, defensible.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fifth section */}
      <section className="animated-section">
        <div className="flex min-h-svh lg:h-svh items-center justify-center bg-[#1C1C1C] border-t border-gray-600 shadow-sm px-4 py-20 lg:py-0">
          <div className="max-w-6xl mx-auto w-full">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-0">
              {/* Left Side - Image */}
              <div className="flex justify-center lg:justify-end">
                <img loading="lazy" decoding="async" src={Image4} alt="Recommendation engine playbooks" className="w-full max-w-md sm:max-w-xl lg:max-w-2xl h-auto" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left" style={{ 
                  fontFamily: 'Clash Grotesk', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>Recommendation Engine</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed mb-6" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  From insight to action, with built-in playbooks.
                </p>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-md lg:text-lg leading-relaxed" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  We don’t stop at reporting. We deliver actionable guidance, whether it’s resizing a workload, shifting to greener infra, or fixing over-provisioning. The platform becomes a to-do list you can trust, not another dashboard to admire.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ESG section (not pinned). `relative` puts it above the fixed-position pinned panel so it scrolls over it */}
      <section className="relative">
        <div className="flex min-h-svh lg:h-svh items-center justify-center bg-[#1C1C1C] border-t border-gray-600 shadow-sm px-4 py-20 lg:py-0">
          <div className="max-w-6xl mx-auto w-full">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-0">
              {/* Left Side - Image */}
              <div className="flex justify-center lg:justify-end">
                <img loading="lazy" decoding="async" src={Image5} alt="IT carbon data flowing into ESG frameworks" className="w-full max-w-md sm:max-w-xl lg:max-w-2xl h-auto" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left" style={{ 
                  fontFamily: 'Clash Grotesk', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>Fits into your broader ESG goals</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed mb-6" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  IT progress, framed by your enterprise targets.
                </p>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-md lg:text-lg leading-relaxed" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  SustainIT feeds verified IT-carbon data straight into the tools and frameworks you already use (CDP, GRI, CSRD portals, investor dashboards, even your in-house net-zero platform) without extra mapping or file wrangling. One API and one data model keep every downstream report in sync.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final section */}
      <section className="relative">
         <div className="flex min-h-[500px] items-center justify-center bg-[#1C1C1C] shadow-sm px-4">
           <div className="mx-auto w-full px-2 py-16 sm:p-16 lg:p-24 items-center justify-center flex flex-col gap-2">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl text-center" style={{ 
                   fontFamily: 'Clash Grotesk', 
                   fontWeight: 600, 
                   lineHeight: '140%', 
                   letterSpacing: '0%' 
                 }}>
                   <span className="text-white" style={{ fontFamily: 'Clash Grotesk', fontWeight: 500, lineHeight: '140%', letterSpacing: '0%' }}>No fluff. </span>
                   <span className="text-[#28A462]">No greenwashing.</span>
                </h1>
                <p className="text-white text-center text-base sm:text-lg lg:text-xl leading-relaxed" style={{ 
                   fontFamily: 'Manrope', 
                   fontWeight: 500, 
                   lineHeight: '140%', 
                   letterSpacing: '0%' 
                 }}>
                  Just real decisions backed by real data.
                </p>
                <div className="flex items-center justify-center gap-2 text-center text-base sm:text-lg lg:text-[1.5rem]" style={{ 
                   fontFamily: 'Manrope', 
                   fontWeight: 500, 
                   lineHeight: '140%', 
                   letterSpacing: '0%' 
                 }}>
                  <span className="text-[#28A462]">auditable,</span>
                  <span className="text-[#28A462]">transparent</span>
                  <span className="text-white">and</span>
                  <span className="text-[#28A462]">actionable.</span>
                </div>
              </div>
           </div>
       </section>
    </div>
  );
};

export default ThirdCard;