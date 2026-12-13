import { CSSProperties, ElementType, ReactNode, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

interface LineRevealProps {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * Reveals a block of text one rendered line at a time as it scrolls into view.
 * Lines are re-measured when the width changes, so the reveal always follows the real line breaks.
 * Transform and opacity only (no blur), so it stays smooth while scrolling.
 */
export default function LineReveal({ as: Tag = 'p', className, style, children }: LineRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let split: SplitType | null = null;
    let ctx: gsap.Context | null = null;
    let width = 0;

    const build = () => {
      ctx?.revert();
      split?.revert();
      split = new SplitType(el, { types: 'lines', lineClass: 'reveal-line' });
      const lines = split.lines ?? [];
      // A justified block keeps its justification once every line is its own box
      if (getComputedStyle(el).textAlign === 'justify') {
        lines.forEach((line, i) => { line.style.textAlignLast = i < lines.length - 1 ? 'justify' : 'left'; });
      }
      ctx = gsap.context(() => {
        gsap.fromTo(
          lines,
          { opacity: 0.12, y: '0.45em' },
          {
            opacity: 1,
            y: 0,
            ease: 'none',
            stagger: 0.35,
            scrollTrigger: { trigger: el, start: 'top 88%', end: 'bottom 50%', scrub: 0.6 },
          },
        );
      }, el);
    };

    // Split now, again once the display font has loaded (line breaks depend on it), and on any width change
    const target = el.parentElement ?? el;
    width = Math.round(target.getBoundingClientRect().width);
    build();
    let alive = true;
    document.fonts?.ready.then(() => { if (alive) { build(); ScrollTrigger.refresh(); } }).catch(() => {});
    const ro = new ResizeObserver(([entry]) => {
      const w = Math.round(entry.contentRect.width);
      if (w === width) return;
      width = w;
      build();
    });
    ro.observe(target);

    return () => {
      alive = false;
      ro.disconnect();
      ctx?.revert();
      split?.revert();
    };
  }, []);

  return (
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  );
}
