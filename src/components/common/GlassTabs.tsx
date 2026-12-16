import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export interface GlassTabOption<T extends string> {
  id: T;
  label: string;
}

interface GlassTabsProps<T extends string> {
  layoutId: string;
  options: readonly GlassTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export default function GlassTabs<T extends string>({
  layoutId,
  options,
  value,
  onChange,
  className,
}: GlassTabsProps<T>) {
  return (
    <div
      role="tablist"
      className={cn(
        'glass-panel inline-flex flex-wrap items-center gap-1 rounded-full p-1',
        className,
      )}
    >
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={cn(
              'relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
              active ? 'text-white' : 'text-muted hover:text-ink',
            )}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] shadow-md shadow-[#2563EB]/30"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
