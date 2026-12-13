import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

/**
 * Inertial smooth scrolling for the whole page, driven by GSAP's ticker so every
 * ScrollTrigger (pins, scrubs, reveals) reads the same, smoothed scroll position.
 * Skipped entirely when the visitor asks for reduced motion.
 */
export function startSmoothScroll(): () => void {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.4,
  });
  document.documentElement.classList.add('lenis-active');

  const instance = lenis;
  instance.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => instance.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // Pins are measured once; re-measure when fonts and images change the layout
  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener('load', refresh);
  document.fonts?.ready.then(refresh).catch(() => {});

  return () => {
    window.removeEventListener('load', refresh);
    gsap.ticker.remove(tick);
    instance.destroy();
    document.documentElement.classList.remove('lenis-active');
    lenis = null;
  };
}

/** Jump to the top without animation (route changes). */
export function resetScroll(): void {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

/** Glide to an element, through Lenis when it is running so the two never fight. */
export function scrollToElement(el: HTMLElement, offset = -96): void {
  if (lenis) lenis.scrollTo(el, { offset });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: 'smooth' });
}
