import { useState, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface RippleItem {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface RippleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'glass' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export default function RippleButton({
  children,
  className,
  variant = 'primary',
  size = 'md',
  onClick,
  type = 'button',
  ...rest
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<RippleItem[]>([]);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const sizePx = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - sizePx / 2;
    const y = event.clientY - rect.top - sizePx / 2;
    const id = Date.now() + Math.random();

    setRipples((prev) => [...prev, { id, x, y, size: sizePx }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 650);

    onClick?.(event);
  };

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA] text-white shadow-lg shadow-[#2563EB]/30 hover:shadow-xl hover:shadow-[#60A5FA]/45 hover:-translate-y-0.5',
    glass:
      'glass-panel text-ink hover:bg-surface hover:-translate-y-0.5',
    ghost:
      'bg-transparent text-ink hover:bg-ink/5',
  }[variant];

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-7 py-3.5 text-sm md:text-base',
  }[size];

  return (
    <button
      type={type}
      onClick={handleClick}
      className={cn(
        'relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-all duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50',
        variantClasses,
        sizeClasses,
        className,
      )}
      {...rest}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="animate-ripple pointer-events-none absolute rounded-full bg-white/40"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
          }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
