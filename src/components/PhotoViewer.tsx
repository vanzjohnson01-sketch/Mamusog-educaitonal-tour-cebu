import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { createPortal } from 'react-dom';
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ChevronLeft, ChevronRight, Minus, Plus, RotateCcw, X } from 'lucide-react';

interface ViewableImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

interface PhotoViewerProps {
  photos: readonly ViewableImage[];
  initialIndex: number;
  onClose: () => void;
}

interface PointerPosition {
  x: number;
  y: number;
}

const clampZoom = (value: number) => Math.min(4, Math.max(1, value));
const distanceBetween = (first: PointerPosition, second: PointerPosition) =>
  Math.hypot(first.x - second.x, first.y - second.y);

export default function PhotoViewer({ photos, initialIndex, onClose }: PhotoViewerProps) {
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [zoom, setZoom] = useState(1);
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef(onClose);
  const navigateRef = useRef<(step: 1 | -1) => void>(() => undefined);
  const pointerPositions = useRef(new Map<number, PointerPosition>());
  const swipeStart = useRef<PointerPosition | null>(null);
  const pinchStart = useRef<{ distance: number; zoom: number } | null>(null);
  const zoomRef = useRef(zoom);

  const activePhoto = photos[selectedIndex];
  closeRef.current = onClose;
  zoomRef.current = zoom;

  const navigate = (step: 1 | -1) => {
    if (photos.length < 2) return;
    setDirection(step);
    setSelectedIndex((current) => (current + step + photos.length) % photos.length);
    setZoom(1);
    pointerPositions.current.clear();
    swipeStart.current = null;
    pinchStart.current = null;
  };
  navigateRef.current = navigate;

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeRef.current();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        navigateRef.current(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        navigateRef.current(1);
      } else if (event.key === '+' || event.key === '=') {
        setZoom((current) => clampZoom(current + 0.25));
      } else if (event.key === '-') {
        setZoom((current) => clampZoom(current - 0.25));
      } else if (event.key === '0') {
        setZoom(1);
      } else if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll<HTMLButtonElement>('button:not([disabled])');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  const updatePointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointerPositions.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') return;
    event.currentTarget.setPointerCapture(event.pointerId);
    updatePointer(event);

    if (pointerPositions.current.size === 1) {
      swipeStart.current = { x: event.clientX, y: event.clientY };
    } else if (pointerPositions.current.size >= 2) {
      const [first, second] = Array.from(pointerPositions.current.values());
      pinchStart.current = {
        distance: distanceBetween(first, second),
        zoom: zoomRef.current,
      };
      swipeStart.current = null;
    }
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointerPositions.current.has(event.pointerId)) return;
    updatePointer(event);

    if (pointerPositions.current.size >= 2 && pinchStart.current) {
      event.preventDefault();
      const [first, second] = Array.from(pointerPositions.current.values());
      const distance = distanceBetween(first, second);
      if (pinchStart.current.distance > 0) {
        setZoom(clampZoom(pinchStart.current.zoom * distance / pinchStart.current.distance));
      }
    }
  };

  const finishPointer = (event: ReactPointerEvent<HTMLDivElement>, allowSwipe: boolean) => {
    const pointerCount = pointerPositions.current.size;
    const start = swipeStart.current;
    const deltaX = start ? event.clientX - start.x : 0;
    const deltaY = start ? event.clientY - start.y : 0;

    pointerPositions.current.delete(event.pointerId);
    if (pointerPositions.current.size < 2) pinchStart.current = null;
    if (pointerPositions.current.size === 0) swipeStart.current = null;

    if (
      allowSwipe &&
      pointerCount === 1 &&
      start &&
      zoomRef.current <= 1.01 &&
      Math.abs(deltaX) > 48 &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {
      navigate(deltaX < 0 ? 1 : -1);
    }
  };

  if (!activePhoto) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      ref={dialogRef}
      className="fixed inset-0 z-[80] flex flex-col bg-ink/95 p-4 text-canvas backdrop-blur-md md:p-8"
    >
      <button
        ref={closeButtonRef}
        type="button"
        aria-label="Close photo viewer"
        onClick={onClose}
        className="absolute top-4 right-4 z-20 grid size-11 place-items-center rounded-full bg-canvas/10 transition hover:bg-canvas/20 focus-visible:outline-2 focus-visible:outline-canvas md:top-6 md:right-6"
      >
        <X className="size-5" aria-hidden="true" />
      </button>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => navigate(-1)}
            className="absolute left-2 top-1/2 z-20 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-canvas/10 transition hover:bg-canvas/20 focus-visible:outline-2 focus-visible:outline-canvas md:left-6"
          >
            <ChevronLeft className="size-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => navigate(1)}
            className="absolute right-2 top-1/2 z-20 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-canvas/10 transition hover:bg-canvas/20 focus-visible:outline-2 focus-visible:outline-canvas md:right-6"
          >
            <ChevronRight className="size-6" aria-hidden="true" />
          </button>
        </>
      )}

      <figure className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col items-center justify-center">
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(event) => finishPointer(event, true)}
          onPointerCancel={(event) => finishPointer(event, false)}
          className="relative flex min-h-0 w-full flex-1 touch-none items-center justify-center overflow-hidden rounded-2xl"
          aria-label="Swipe left or right to browse, or pinch to zoom"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activePhoto.id}
              custom={direction}
              variants={{
                enter: (slideDirection: 1 | -1) => ({
                  opacity: 0,
                  x: slideDirection > 0 ? 72 : -72,
                  scale: 0.98,
                }),
                center: { opacity: 1, x: 0, scale: 1 },
                exit: (slideDirection: 1 | -1) => ({
                  opacity: 0,
                  x: slideDirection > 0 ? -72 : 72,
                  scale: 0.98,
                }),
              }}
              initial={reduceMotion ? false : 'enter'}
              animate="center"
              exit="exit"
              transition={{ duration: reduceMotion ? 0.01 : 0.6, ease: 'easeOut' }}
              className="flex h-full w-full items-center justify-center"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                draggable={false}
                className="max-h-full max-w-full select-none object-contain transition-transform duration-300 ease-out"
                style={{ transform: `scale(${zoom})` }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
        <figcaption className="mt-4 shrink-0 text-center">
          <span className="block text-base font-medium md:text-lg">{activePhoto.caption}</span>
          <span className="mt-1 block text-sm text-canvas/60">
            {selectedIndex + 1} / {photos.length} · {photos.length > 1 ? 'Swipe or use arrow keys to browse' : 'Use the controls or pinch to zoom'}
          </span>
        </figcaption>
      </figure>

      <div className="mt-4 flex shrink-0 items-center justify-center gap-2" role="group" aria-label="Photo zoom controls">
        <button
          type="button"
          aria-label="Zoom out"
          disabled={zoom <= 1}
          onClick={() => setZoom((current) => clampZoom(current - 0.5))}
          className="grid size-10 place-items-center rounded-full bg-canvas/10 transition hover:bg-canvas/20 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-canvas"
        >
          <Minus className="size-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Reset zoom"
          onClick={() => setZoom(1)}
          className="inline-flex h-10 min-w-16 items-center justify-center gap-1 rounded-full bg-canvas/10 px-3 text-sm transition hover:bg-canvas/20 focus-visible:outline-2 focus-visible:outline-canvas"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          {Math.round(zoom * 100)}%
        </button>
        <button
          type="button"
          aria-label="Zoom in"
          disabled={zoom >= 4}
          onClick={() => setZoom((current) => clampZoom(current + 0.5))}
          className="grid size-10 place-items-center rounded-full bg-canvas/10 transition hover:bg-canvas/20 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-canvas"
        >
          <Plus className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>,
    document.body,
  );
}
