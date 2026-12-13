import { ExternalLink } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useMemo, useState } from 'react';
import type { Destination } from '../data/itinerary';
import { galleryImages } from '../data/itinerary';
import { formatCoordinates, formatDistance, formatMinutes, googleMapsDirectionsUrl } from '../lib/geo';
import type { RouteLeg } from '../lib/route';
import LocationArtwork from './LocationArtwork';
import PhotoViewer from './PhotoViewer';
import ScrollImage from './ScrollImage';

interface DestinationCardProps {
  destination: Destination;
  leg?: RouteLeg;
  weather: string;
}

export default function DestinationCard({ destination, leg, weather }: DestinationCardProps) {
  const photos = useMemo(
    () => galleryImages.filter((photo) => photo.destinationId === destination.id),
    [destination.id],
  );
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <>
      <motion.article
        id={destination.id}
        whileHover={reduceMotion ? undefined : { y: -3 }}
        transition={{ duration: reduceMotion ? 0.01 : 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="scroll-mt-24 flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-ink/5"
      >
        {photos.length ? (
          <div
            role="group"
            aria-label={`${destination.name} photos`}
            className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
          >
            {photos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View ${photo.alt} full size`}
                className="group relative aspect-[16/10] w-full min-w-full flex-none snap-center cursor-zoom-in overflow-hidden bg-ink/10 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent sm:min-w-[85%]"
              >
                <picture className="block size-full">
                  <source srcSet={photo.thumbnailSrc} type="image/webp" />
                  <ScrollImage
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover"
                  />
                </picture>
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/65 to-transparent px-4 pt-8 pb-3 text-left text-xs font-medium text-white">
                  <span>{destination.name}</span>
                  <span>{index + 1} / {photos.length}</span>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <LocationArtwork category={destination.category} />
        )}
        <div className="flex flex-1 flex-col gap-4 p-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
              Stop {String(destination.visitOrder).padStart(2, '0')}
            </p>
            <h4 className="mt-2 text-xl font-semibold text-balance">{destination.name}</h4>
            <p className="mt-2 text-muted">{destination.description}</p>
          </div>
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div className="col-span-2">
              <dt className="text-muted">Address</dt>
              <dd className="font-medium">{destination.address}</dd>
            </div>
            <div>
              <dt className="text-muted">Approx. direct distance</dt>
              <dd className="font-medium">{leg ? formatDistance(leg.km) : 'Starting point'}</dd>
            </div>
            <div>
              <dt className="text-muted">Est. transfer</dt>
              <dd className="font-medium">{leg ? formatMinutes(leg.minutes) : '—'}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-muted">GPS coordinates</dt>
              <dd className="font-medium tabular-nums">{formatCoordinates(destination)}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-muted">Weather</dt>
              <dd className="font-medium">{weather}</dd>
            </div>
          </dl>
          <a
            href={googleMapsDirectionsUrl(destination)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Navigate to ${destination.name} in Google Maps (opens in a new tab)`}
            className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-canvas transition-all duration-500 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Navigate in Google Maps
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </div>
      </motion.article>
      {selectedIndex !== null && (
        <PhotoViewer photos={photos} initialIndex={selectedIndex} onClose={() => setSelectedIndex(null)} />
      )}
    </>
  );
}
