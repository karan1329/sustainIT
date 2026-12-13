import React, { useEffect, useRef, useMemo, ReactNode, RefObject, Children, isValidElement } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: ReactNode;
  scrollContainerRef?: RefObject<HTMLElement>;
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
  containerClassName?: string;
  textClassName?: string;
  rotationEnd?: string;
  wordAnimationEnd?: string;
  customStyle?: React.CSSProperties;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  scrollContainerRef,
  enableBlur = true,
  baseOpacity = 0.1,
  baseRotation = 3,
  blurStrength = 0.5,
  containerClassName = "",
  textClassName = "",
  rotationEnd = "bottom bottom",
  wordAnimationEnd = "bottom bottom",
  customStyle = {},
}) => {
  const containerRef = useRef<HTMLHeadingElement>(null);

  // Split text children into animated words; non-text children (e.g. icons) animate as one "word"
  const splitText = useMemo(() => {
    return Children.toArray(children).flatMap((child, childIndex) => {
      if (typeof child === "string" || typeof child === "number") {
        return String(child).split(/(\s+)/).map((word, index) => {
          if (word === "" || word.match(/^\s+$/)) return word;
          return (
            <span className="inline-block word" key={`${childIndex}-${index}`}>
              {word}
            </span>
          );
        });
      }
      if (isValidElement(child)) {
        return [
          <span className="inline-block word align-middle" key={`${childIndex}-el`}>
            {child}
          </span>,
        ];
      }
      return [];
    });
  }, [children]);

  useEffect(() => {
    const el = containerRef.current;
    // Reduced motion: the text simply sits at its end state
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const scroller =
      scrollContainerRef && scrollContainerRef.current
        ? scrollContainerRef.current
        : window;

    // Scope every tween/trigger to this component so cleanup doesn't kill other sections' triggers
    const ctx = gsap.context(() => {
    gsap.fromTo(
      el,
      { transformOrigin: "0% 50%", rotate: baseRotation },
      {
        ease: "none",
        rotate: 0,
        scrollTrigger: {
          trigger: el,
          scroller,
          start: "top bottom",
          end: rotationEnd,
          scrub: 0.9,
        },
      }
    );

    const wordElements = el.querySelectorAll<HTMLElement>(".word");

    gsap.fromTo(
      wordElements,
      { opacity: baseOpacity, willChange: "opacity" },
      {
        ease: "none",
        opacity: 1,
        stagger: 0.05,
        scrollTrigger: {
          trigger: el,
          scroller,
          start: "top bottom-=20%",
          end: wordAnimationEnd,
          scrub: 0.9,
        },
      }
    );

    gsap.fromTo(
      wordElements,
      { y: -36 },
      {
        ease: "none",
        y: 0,
        stagger: 0.05,
        scrollTrigger: {
          trigger: el,
          scroller,
          start: "top bottom-=20%",
          end: wordAnimationEnd,
          scrub: 0.9,
        },
      }
    );

    if (enableBlur) {
      gsap.fromTo(
        wordElements,
        { filter: `blur(${blurStrength}px)` },
        {
          ease: "none",
          filter: "blur(0px)",
          stagger: 0.05,
          scrollTrigger: {
            trigger: el,
            scroller,
            start: "top bottom-=20%",
            end: wordAnimationEnd,
            scrub: 0.9,
          },
        }
      );
    }

    }, el);

    return () => ctx.revert();
  }, [
    scrollContainerRef,
    enableBlur,
    baseRotation,
    baseOpacity,
    rotationEnd,
    wordAnimationEnd,
    blurStrength,
  ]);

  return (
    <h2 ref={containerRef} className={`my-5 ${containerClassName}`}>
      <span
        className={`block ${textClassName || "text-[clamp(1.6rem,4vw,3rem)] leading-[1.5] font-semibold"}`}
        style={{ 
          fontFamily: 'Clash Grotesk', 
          letterSpacing: '0%',
          ...customStyle
        }}
      >
        {splitText}
      </span>
    </h2>
  );
};

export default ScrollReveal; 