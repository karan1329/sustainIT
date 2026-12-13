import { CSSProperties, ElementType, ReactNode, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

interface LineRevealProps {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  /** extra wait before the first line drops, in seconds */
  delay?: number;
  children: ReactNode;
}

/**
 * Drops a block of text into place one rendered line at a time when it scrolls into view.
 * Each line sits in its own clipped slot and falls into it from above, settling with a slight give.
 * Lines are re-measured when the width changes, so the effect always follows the real line breaks.
 * It plays once; after that, re-splitting on resize leaves the text where it is.
 */
export default function LineReveal({ as: Tag = 'p', className, style, delay = 0, children }: LineRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let split: SplitType | null = null;
    let ctx: gsap.Context | null = null;
    let width = 0;
    let played = false;

    const build = () => {
      ctx?.revert();
      split?.revert();
      split = new SplitType(el, { types: 'lines', lineClass: 'drop-line' });
      const inners = (split.lines ?? []).map((line) => {
        const inner = document.createElement('span');
        inner.className = 'drop-line-inner';
        while (line.firstChild) inner.appendChild(line.firstChild);
        line.appendChild(inner);
        return inner;
      });
      if (played) return;
      ctx = gsap.context(() => {
        gsap.set(inners, { yPercent: -115, rotate: -1.5, opacity: 0 });
        ScrollTrigger.create({
          trigger: el,
          start: 'top 86%',
          once: true,
          onEnter: () => {
            played = true;
            gsap.to(inners, {
              yPercent: 0,
              rotate: 0,
              opacity: 1,
              duration: 0.95,
              ease: 'back.out(1.25)',
              stagger: 0.09,
              delay,
              overwrite: true,
            });
          },
        });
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
  }, [delay]);

  return (
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  );
}
