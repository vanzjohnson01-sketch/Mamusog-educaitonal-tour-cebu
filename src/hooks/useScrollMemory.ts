import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const scrollPositions = new Map<string, number>();

export function useScrollMemory() {
  const location = useLocation();
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    const prevPath = prevPathRef.current;
    if (prevPath !== location.pathname) {
      scrollPositions.set(prevPath, window.scrollY);
      prevPathRef.current = location.pathname;
    }

    if (location.hash) return;

    const saved = scrollPositions.get(location.pathname);
    const frameId = requestAnimationFrame(() => {
      window.scrollTo({
        top: saved ?? 0,
        behavior: 'instant' as ScrollBehavior,
      });
    });

    return () => cancelAnimationFrame(frameId);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const saveCurrent = () => {
      scrollPositions.set(location.pathname, window.scrollY);
    };
    window.addEventListener('scroll', saveCurrent, { passive: true });
    return () => window.removeEventListener('scroll', saveCurrent);
  }, [location.pathname]);
}
