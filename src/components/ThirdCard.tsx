import { tr } from '../i18n';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import Image1 from '../assets/product/snapshot.webp';
import Image2 from '../assets/product/quality.webp';
import Image3 from '../assets/product/audit.webp';
import Image4 from '../assets/product/chart.webp';
import Image5 from '../assets/product/esrs.webp';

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
                   <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">{tr("We start with visibility")}</span>
                   <br />
                   <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">{tr("and move toward action.")}</span>
                 </div>
               </div>
               
               {/* Right Section */}
               <div className="flex-1 flex flex-col justify-center lg:pl-8">
                 <p className="stagger-description text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed">
                   {tr("SustainIT is built for CIOs, IT architects, sustainability leaders, and cloud teams who want to do more than guess.")}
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
                <img loading="lazy" decoding="async" src={Image1} alt={tr("IT Snapshot: spend, emissions, readiness and waste")} className="w-full max-w-md sm:max-w-xl lg:max-w-2xl h-auto" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left" style={{ 
                  fontFamily: 'Clash Grotesk', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>{tr("Unified IT Visibility")}</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed mb-6" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>{tr("One view, so the board, IT and finance read the same figure.")}</p>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-md lg:text-lg leading-relaxed" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  {tr("Cloud, data centres, endpoints, IT vendors, business applications and AI sit side by side, with trends and variance at each source's own refresh rate. More than 35 live connectors bring the data in, and CSV or API ingestion covers the rest.")}</p>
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
                <img loading="lazy" decoding="async" src={Image2} alt={tr("Data quality score by module")} className="w-full max-w-md sm:max-w-xl lg:max-w-2xl h-auto" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left" style={{ 
                  fontFamily: 'Clash Grotesk', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>{tr("Start with the data you have")}</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed mb-6" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  {tr("Each device, server and service is measured at the best level its data allows.")}</p>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-md lg:text-lg leading-relaxed" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  {tr("That runs from live telemetry down to spend, in five grades from F1 to F5, and the grade sets the uncertainty on the number. Where a manufacturer has published a footprint we use it, and where it hasn't we model it with Boavizta's open component model and keep the range.")}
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
                <img loading="lazy" decoding="async" src={Image3} alt={tr("Audit trail for every metric")} className="w-full max-w-md sm:max-w-xl lg:max-w-2xl h-auto" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left" style={{ 
                  fontFamily: 'Clash Grotesk', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>{tr("Data Auditability & Compliance")}</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed mb-6" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  {tr("Each figure keeps its source, method and confidence score.")}</p>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-md lg:text-lg leading-relaxed" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  {tr("GreenThread lineage links carbon across workloads, devices, applications and vendors, back to the source row. When a regulator, investor or auditor asks how you got a figure, you open it and show them.")}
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
                <img loading="lazy" decoding="async" src={Image4} alt={tr("Impact against effort chart of open actions")} className="w-full max-w-md sm:max-w-xl lg:max-w-2xl h-auto" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left" style={{ 
                  fontFamily: 'Clash Grotesk', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>{tr("Recommendation Engine")}</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed mb-6" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  {tr("Open actions ranked by carbon saved, effort and money.")}
                </p>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-md lg:text-lg leading-relaxed" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  {tr("A library of 24 tested rules does the ranking, the quick wins stand out on an impact against effort chart, and each action is followed until the saving shows up in your numbers.")}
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
                <img loading="lazy" decoding="async" src={Image5} alt={tr("ESRS map of disclosure requirements")} className="w-full max-w-md sm:max-w-xl lg:max-w-2xl h-auto" />
              </div>
              
              {/* Right Side - Content */}
              <div className="flex-1 flex flex-col justify-center lg:pl-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center lg:text-left" style={{ 
                  fontFamily: 'Clash Grotesk', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>{tr("Fits into your broader ESG goals")}</h1>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-lg lg:text-xl leading-relaxed mb-6" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  {tr("IT progress, framed by your enterprise targets.")}
                </p>
                <p className="text-gray-400 text-center lg:text-left text-base sm:text-md lg:text-lg leading-relaxed" style={{ 
                  fontFamily: 'Manrope', 
                  fontWeight: 500, 
                  lineHeight: '140%', 
                  letterSpacing: '0%' 
                }}>
                  {tr("Each figure is filed against the line it feeds, whether that is BRSR Core, CSRD and ESRS, IFRS S2, CDP or GRI, with progress tracked against your SBTi target and an evidence pack for the auditor. You pick a compliance profile at the start and the frameworks follow from it.")}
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
                   <span className="text-white" style={{ fontFamily: 'Clash Grotesk', fontWeight: 500, lineHeight: '140%', letterSpacing: '0%' }}>{tr("No fluff.")} </span>
                   <span className="text-[#28A462]">{tr("No greenwashing.")}</span>
                </h1>
                <p className="text-white text-center text-base sm:text-lg lg:text-xl leading-relaxed" style={{ 
                   fontFamily: 'Manrope', 
                   fontWeight: 500, 
                   lineHeight: '140%', 
                   letterSpacing: '0%' 
                 }}>
                  {tr("Just real decisions backed by real data.")}
                </p>
                <div className="flex items-center justify-center gap-2 text-center text-base sm:text-lg lg:text-[1.5rem]" style={{ 
                   fontFamily: 'Manrope', 
                   fontWeight: 500, 
                   lineHeight: '140%', 
                   letterSpacing: '0%' 
                 }}>
                  <span className="text-[#28A462]">{tr("auditable,")}</span>
                  <span className="text-[#28A462]">{tr("transparent")}</span>
                  <span className="text-white">{tr("and")}</span>
                  <span className="text-[#28A462]">{tr("actionable.")}</span>
                </div>
              </div>
           </div>
       </section>
    </div>
  );
};

export default ThirdCard;