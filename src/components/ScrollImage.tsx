import { motion, useInView, useReducedMotion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import { useRef } from 'react';

interface ScrollImageProps extends Omit<HTMLMotionProps<'img'>, 'initial' | 'animate' | 'whileHover' | 'transition'> {
  hoverScale?: number;
}

export default function ScrollImage({ hoverScale = 1.04, ...props }: ScrollImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.12 });
  const reduceMotion = useReducedMotion();
  const hidden = reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.045 };

  return (
    <motion.img
      ref={ref}
      {...props}
      initial={hidden}
      animate={isInView ? { opacity: 1, scale: 1 } : hidden}
      whileHover={reduceMotion ? undefined : { scale: hoverScale }}
      transition={{ duration: reduceMotion ? 0.01 : 0.65, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}
