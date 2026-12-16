import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';

let globalLenis: Lenis | null = null;

export function scrollToTarget(target: string | number | HTMLElement, offset = -84) {
  if (globalLenis) {
    globalLenis.scrollTo(target, {
      offset,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
  } else if (typeof target === 'string') {
    const el = document.querySelector(target);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function setLenisPaused(paused: boolean) {
  if (!globalLenis) return;
  if (paused) globalLenis.stop();
  else globalLenis.start();
}

export function useSmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.35,
    });

    globalLenis = lenis;

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
      if (globalLenis === lenis) globalLenis = null;
    };
  }, []);
}
