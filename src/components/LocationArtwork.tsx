import { Building2, Camera, Compass, Cpu, GraduationCap, Hotel, Landmark, Telescope } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { PlaceCategory } from '../data/itinerary';

const categoryArt: Record<PlaceCategory, { icon: LucideIcon; label: string; palette: string }> = {
  software: { icon: Cpu, label: 'Software studio', palette: 'from-emerald-100 via-teal-100 to-lime-100' },
  automation: { icon: Compass, label: 'Connected systems', palette: 'from-cyan-100 via-sky-100 to-teal-100' },
  hospitality: { icon: Hotel, label: 'Hospitality', palette: 'from-amber-100 via-orange-100 to-rose-100' },
  'it-training': { icon: GraduationCap, label: 'IT training', palette: 'from-blue-100 via-cyan-100 to-indigo-100' },
  'virtual-tours': { icon: Camera, label: 'Virtual experiences', palette: 'from-violet-100 via-fuchsia-100 to-sky-100' },
  'theme-park': { icon: Compass, label: 'Theme park', palette: 'from-rose-100 via-orange-100 to-amber-100' },
  'product-development': { icon: Building2, label: 'Product development', palette: 'from-teal-100 via-emerald-100 to-sky-100' },
  heritage: { icon: Landmark, label: 'Cebu heritage', palette: 'from-yellow-100 via-amber-100 to-orange-100' },
  basilica: { icon: Landmark, label: 'Heritage and faith', palette: 'from-rose-100 via-amber-100 to-yellow-100' },
  planetarium: { icon: Telescope, label: 'Astronomy', palette: 'from-indigo-100 via-slate-200 to-cyan-100' },
};

interface LocationArtworkProps {
  category: PlaceCategory;
  className?: string;
}

export default function LocationArtwork({ category, className = '' }: LocationArtworkProps) {
  const { icon: Icon, label, palette } = categoryArt[category];

  return (
    <div
      aria-hidden="true"
      className={`paper-grain relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-gradient-to-br ${palette} ${className}`}
    >
      <svg className="absolute inset-0 size-full text-ink/15" viewBox="0 0 640 400" fill="none">
        <path d="M-40 270C48 204 119 332 212 261S364 203 444 273 591 344 688 223" stroke="currentColor" strokeWidth="1.5" />
        <path d="M-48 303C42 238 120 368 218 293S365 239 449 306 594 376 694 257" stroke="currentColor" strokeWidth="1.5" />
        <path d="M-52 337C43 273 125 401 224 326S374 271 454 338 601 407 700 291" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="480" cy="106" r="55" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="480" cy="106" r="73" stroke="currentColor" strokeWidth="1" strokeDasharray="3 8" />
      </svg>
      <span className="absolute top-5 left-5 text-[0.62rem] font-semibold tracking-[0.18em] text-ink/55 uppercase">
        Cebu · Field study
      </span>
      <span className="relative grid size-24 place-items-center rounded-full border border-ink/10 bg-canvas/40 text-ink/80 shadow-sm backdrop-blur-sm md:size-28">
        <Icon className="size-10 md:size-12" strokeWidth={1.2} />
      </span>
      <span className="absolute right-5 bottom-5 rounded-full border border-ink/10 bg-canvas/60 px-3 py-1 text-[0.65rem] font-medium tracking-wide text-ink/60 uppercase backdrop-blur">
        {label}
      </span>
    </div>
  );
}
