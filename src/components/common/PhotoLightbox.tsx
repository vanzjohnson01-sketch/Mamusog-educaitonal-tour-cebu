import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useTourContext } from '../../context/TourContext';
import { setLenisPaused } from '../../hooks/useSmoothScroll';

export default function PhotoLightbox() {
  const { lightbox, closeLightbox } = useTourContext();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (lightbox) {
      setActiveIndex(lightbox.index);
      setDirection(0);
      setZoomed(false);
    }
  }, [lightbox]);

  useEffect(() => {
    if (!lightbox) return;

    setLenisPaused(true);

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowRight') {
        setZoomed(false);
        setDirection(1);
        setActiveIndex((prev) => (prev + 1) % lightbox.photos.length);
      }
      if (event.key === 'ArrowLeft') {
        setZoomed(false);
        setDirection(-1);
        setActiveIndex((prev) => (prev - 1 + lightbox.photos.length) % lightbox.photos.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      setLenisPaused(false);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightbox, closeLightbox]);

  return (
    <AnimatePresence>
      {lightbox && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.photos[activeIndex]?.caption ?? 'Photo viewer'}
          initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
          animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
          exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950/90 p-4 sm:p-8"
          onClick={closeLightbox}
        >
          {(() => {
            const current = lightbox.photos[activeIndex] ?? lightbox.photos[0];
            const hasMultiple = lightbox.photos.length > 1;
            return (
              <>
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-4 right-4 left-4 z-20 flex items-center justify-between gap-4 sm:top-6 sm:right-8 sm:left-8"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="rounded-full bg-white/12 px-4 py-1.5 text-xs font-medium text-white/95 backdrop-blur-md">
                    {activeIndex + 1} / {lightbox.photos.length} · {current.caption}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setZoomed((z) => !z)}
                      aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                      className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md transition hover:bg-white/25"
                    >
                      {zoomed ? <ZoomOut className="size-4" /> : <ZoomIn className="size-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={closeLightbox}
                      aria-label="Close photo viewer"
                      className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md transition hover:bg-white/25"
                    >
                      <X className="size-5" />
                    </button>
                  </div>
                </motion.div>

                <div
                  className="relative flex max-h-[82vh] w-full max-w-6xl items-center justify-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  {hasMultiple && (
                    <button
                      type="button"
                      onClick={() => {
                        setZoomed(false);
                        setDirection(-1);
                        setActiveIndex((prev) => (prev - 1 + lightbox.photos.length) % lightbox.photos.length);
                      }}
                      aria-label="Previous photo"
                      className="absolute left-0 z-20 flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md transition hover:scale-105 hover:bg-white/25 sm:left-2"
                    >
                      <ChevronLeft className="size-5" />
                    </button>
                  )}

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={current.id}
                      src={current.src}
                      alt={current.alt}
                      initial={{ opacity: 0, x: direction * 36, scale: 0.94, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, x: 0, scale: zoomed ? 1.35 : 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, x: direction * -36, scale: 0.94, filter: 'blur(6px)' }}
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      onClick={() => setZoomed((z) => !z)}
                      className="max-h-[78vh] max-w-full cursor-zoom-in rounded-2xl object-contain shadow-2xl"
                    />
                  </AnimatePresence>

                  {hasMultiple && (
                    <button
                      type="button"
                      onClick={() => {
                        setZoomed(false);
                        setDirection(1);
                        setActiveIndex((prev) => (prev + 1) % lightbox.photos.length);
                      }}
                      aria-label="Next photo"
                      className="absolute right-0 z-20 flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md transition hover:scale-105 hover:bg-white/25 sm:right-2"
                    >
                      <ChevronRight className="size-5" />
                    </button>
                  )}
                </div>
              </>
            );
          })()}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
