import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

export const scrollVelocityRef = { current: 0 };

export function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', (e: { velocity?: number }) => {
      scrollVelocityRef.current = e.velocity ?? 0;
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      // Gradually decay breeze coupling when scrolling stops
      scrollVelocityRef.current *= 0.92;
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      scrollVelocityRef.current = 0;
    };
  }, []);

  const scrollToSection = (selector: string) => {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -64, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return { scrollToSection };
}
