import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'zoom' | 'blur' | 'none';
  duration?: number;
  threshold?: number;
}

export default function Reveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  duration = 0.7,
  threshold = 0.12,
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold,
    rootMargin: '0px 0px -40px 0px',
  });

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const hiddenState = {
    up: { opacity: 0, y: 28, scale: 1, filter: 'blur(4px)' },
    down: { opacity: 0, y: -24, scale: 1, filter: 'blur(4px)' },
    left: { opacity: 0, x: 30, scale: 1, filter: 'blur(4px)' },
    right: { opacity: 0, x: -30, scale: 1, filter: 'blur(4px)' },
    zoom: { opacity: 0, scale: 0.93, y: 14, filter: 'blur(6px)' },
    blur: { opacity: 0, scale: 0.98, y: 10, filter: 'blur(10px)' },
    none: { opacity: 0, scale: 1, y: 0, filter: 'blur(0px)' },
  }[direction];

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={hiddenState}
      animate={
        inView
          ? { opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }
          : hiddenState
      }
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
