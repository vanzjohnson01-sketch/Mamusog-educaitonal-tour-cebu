import { useState } from 'react';
import { cn } from '../../utils/cn';

interface ProgressiveImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  eager?: boolean;
}

export default function ProgressiveImage({
  src,
  alt,
  className,
  wrapperClassName,
  eager = false,
}: ProgressiveImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn('relative overflow-hidden bg-surface-alt', wrapperClassName)}>
      {!loaded && (
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-surface-alt">
          <div className="animate-shimmer h-full w-full bg-gradient-to-r from-transparent via-white/35 to-transparent dark:via-white/10" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cn(
          'transition-all duration-700 ease-out will-change-transform',
          loaded ? 'scale-100 opacity-100 blur-0' : 'scale-105 opacity-0 blur-md',
          className,
        )}
      />
    </div>
  );
}
