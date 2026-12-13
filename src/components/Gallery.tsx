import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { galleryImages, type GalleryImage } from '../data/itinerary';
import PhotoViewer from './PhotoViewer';
import Reveal from './Reveal';
import ScrollImage from './ScrollImage';
import SectionHeading from './SectionHeading';

type GalleryFilter = 'all' | GalleryImage['day'];

const filters: { value: GalleryFilter; label: string }[] = [
  { value: 'all', label: 'All locations' },
  { value: 'day-1', label: 'Day one' },
  { value: 'day-2', label: 'Day two' },
  { value: 'day-3', label: 'Day three' },
];

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const visibleImages = useMemo(
    () => galleryImages.filter((image) => filter === 'all' || image.day === filter),
    [filter],
  );
  const selectedIndex = visibleImages.findIndex((image) => image.id === selectedId);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
      <Reveal>
        <SectionHeading
          id="gallery"
          eyebrow={`Field guide · ${galleryImages.length} photos`}
          title="The places behind the story."
          description="Explore every photo from the tour, grouped by the chapter and stop it belongs to."
        />
      </Reveal>

      <Reveal delay={0.05} className="mt-10">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photos by tour day">
          {filters.map((item) => {
            const isActive = item.value === filter;
            const count = item.value === 'all'
              ? galleryImages.length
              : galleryImages.filter((image) => image.day === item.value).length;
            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(item.value)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isActive ? 'bg-ink text-canvas' : 'bg-ink/5 text-muted hover:bg-ink/10 hover:text-ink'
                }`}
              >
                {item.label} <span className="ml-1 opacity-70">({count})</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <motion.ul layout={!reduceMotion} className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleImages.map((image, index) => (
            <motion.li
              key={image.id}
              layout
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{
                layout: { duration: reduceMotion ? 0.01 : 0.5, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: reduceMotion ? 0.01 : 0.35 },
                scale: { duration: reduceMotion ? 0.01 : 0.35 },
              }}
              className="mb-4 break-inside-avoid"
            >
              <Reveal delay={Math.min(index * 0.025, 0.25)}>
                <figure className="group relative overflow-hidden rounded-[1.5rem] bg-ink/5">
                  <button
                    type="button"
                    onClick={() => setSelectedId(image.id)}
                    aria-label={`View ${image.alt} full size`}
                    className="relative block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    <picture className="block">
                      <source srcSet={image.thumbnailSrc} type="image/webp" />
                      <ScrollImage
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </picture>
                  </button>
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-5 pt-14 text-white">
                    <span>
                      <span className="mb-1 block text-[0.65rem] font-semibold tracking-[0.16em] text-white/75 uppercase">
                        {image.day.replace('-', ' ')} · {image.destinationId.replaceAll('-', ' ')}
                      </span>
                      <span className="block text-base font-semibold text-pretty">{image.caption}</span>
                    </span>
                    <span aria-hidden="true" className="mb-0.5 shrink-0 text-lg">↗</span>
                  </figcaption>
                </figure>
              </Reveal>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {selectedIndex >= 0 && (
        <PhotoViewer
          photos={visibleImages}
          initialIndex={selectedIndex}
          onClose={() => setSelectedId(null)}
        />
      )}
    </section>
  );
}
