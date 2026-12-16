import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
  badge?: ReactNode;
  className?: string;
}

export default function SectionHeading({
  id,
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  badge,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <div
        className={cn(
          'inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent',
          align === 'center' && 'justify-center',
        )}
      >
        <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
        <span>{eyebrow}</span>
        {badge}
      </div>
      <h2
        id={`${id}-title`}
        className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl text-balance"
      >
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-base text-muted sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
