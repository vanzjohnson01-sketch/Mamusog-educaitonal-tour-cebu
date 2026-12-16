import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Expand, MapPin } from 'lucide-react';
import {
  days,
  galleryImages,
  type CategoryFilterGroup,
  type DayId,
} from '../../constants/itinerary';
import { useTourContext } from '../../context/TourContext';
import GlassTabs from '../common/GlassTabs';
import ProgressiveImage from '../common/ProgressiveImage';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';

const CATEGORY_FILTERS: readonly { id: CategoryFilterGroup; label: string }[] = [
  { id: 'all', label: 'All Moments' },
  { id: 'technology', label: 'Technology' },
  { id: 'hospitality-leisure', label: 'Hospitality & Leisure' },
  { id: 'heritage-science', label: 'Heritage & Science' },
];

const DAY_FILTERS: readonly { id: DayId | 'all'; label: string }[] = [
  { id: 'all', label: 'All Days' },
  ...days.map((d) => ({ id: d.id as DayId | 'all', label: d.label })),
];

export default function GallerySection() {
  const [category, setCategory] = useState<CategoryFilterGroup>('all');
  const [dayFilter, setDayFilter] = useState<DayId | 'all'>('all');
  const { openLightbox } = useTourContext();

  const filtered = useMemo(() => {
    return galleryImages.filter((img) => {
      const matchCat = category === 'all' || img.filterGroup === category;
      const matchDay = dayFilter === 'all' || img.day === dayFilter;
      return matchCat && matchDay;
    });
  }, [category, dayFilter]);

  const lightboxPayload = useMemo(
    () =>
      filtered.map((img) => ({
        id: img.id,
        src: img.src,
        alt: img.alt,
        caption: `${img.caption} · ${img.dayLabel}`,
      })),
    [filtered],
  );

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="relative border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="gallery"
            eyebrow="Visual Archive"
            title="Frames from"
            highlight="across Cebu."
            description="Filter our masonry photo journal by theme or day, and click any photograph to inspect it in full-screen lightbox view."
          />
        </Reveal>

        {/* Spring-animated Glass Tab Filters */}
        <Reveal
          delay={0.08}
          className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between"
        >
          <GlassTabs
            layoutId="gallery-cat-tabs"
            options={CATEGORY_FILTERS}
            value={category}
            onChange={setCategory}
          />
          <GlassTabs
            layoutId="gallery-day-tabs"
            options={DAY_FILTERS}
            value={dayFilter}
            onChange={setDayFilter}
          />
        </Reveal>

        {/* Masonry Layout */}
        {filtered.length > 0 ? (
          <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
            {filtered.map((img, idx) => (
              <motion.figure
                key={img.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.025, 0.22) }}
                className="hover-lift group relative break-inside-avoid overflow-hidden rounded-[1.6rem] border border-border bg-surface shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => openLightbox(lightboxPayload, idx)}
                  className="block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <div className="relative overflow-hidden bg-surface-alt">
                    <ProgressiveImage
                      src={img.thumbnailSrc}
                      alt={img.alt}
                      className="block h-auto w-full object-cover transition-transform duration-700 group-hover:scale-106"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/78 via-slate-950/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-slate-950/55 text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                      <Expand className="size-4" />
                    </span>
                    <div className="absolute right-3 bottom-3 left-3 translate-y-2 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
                        {img.dayLabel}
                      </span>
                      <p className="mt-1 font-display text-sm font-bold leading-snug">
                        {img.caption}
                      </p>
                      <p className="flex items-center gap-1 text-[11px] text-white/80">
                        <MapPin className="size-3" />
                        <span>{img.location}</span>
                      </p>
                    </div>
                  </div>
                </button>
              </motion.figure>
            ))}
          </div>
        ) : (
          <div className="glass-panel mt-10 rounded-3xl p-10 text-center text-sm text-muted">
            No photos match that combination. Try switching the day or category filter.
          </div>
        )}
      </div>
    </section>
  );
}
