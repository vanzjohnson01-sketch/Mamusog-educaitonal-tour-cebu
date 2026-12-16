import { useState } from 'react';
import {
  Bus,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  GraduationCap,
  Landmark,
  MapPin,
  Maximize2,
  Navigation,
} from 'lucide-react';
import type { Destination } from '../../constants/itinerary';
import { photosByDestination } from '../../constants/photos';
import { useTourContext } from '../../context/TourContext';
import { googleMapsDirectionsUrl } from '../../services/geoService';
import { legIntoStop } from '../../services/routeService';
import { formatCoordinates, formatDistance, formatMinutes } from '../../utils/formatters';
import ProgressiveImage from '../common/ProgressiveImage';
import TiltCard from '../common/TiltCard';
import Tooltip from '../common/Tooltip';

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  const photos = photosByDestination[destination.id];
  const [photoIdx, setPhotoIdx] = useState(0);
  const { openLightbox, focusDestinationOnMap } = useTourContext();
  const leg = legIntoStop(destination.globalOrder - 1);

  const lightboxPayload = photos.map((p, idx) => ({
    id: `${destination.id}-${idx}`,
    src: p.src,
    alt: `${destination.name} — photo ${idx + 1}`,
    caption: `${destination.name} (${destination.city})`,
  }));

  const currentPhoto = photos[photoIdx];

  return (
    <TiltCard maxTilt={4} className="rounded-[1.85rem]">
      <article className="glass-panel hover-lift group flex h-full flex-col overflow-hidden rounded-[1.85rem]">
        {/* Media Header */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
          {currentPhoto ? (
            <>
              <ProgressiveImage
                key={currentPhoto.thumbnailSrc}
                src={currentPhoto.thumbnailSrc}
                alt={`${destination.name} — photo ${photoIdx + 1}`}
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-106"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-slate-950/20" />

              <div className="absolute top-3 right-3">
                <Tooltip label="Open Lightbox">
                  <button
                    type="button"
                    onClick={() => openLightbox(lightboxPayload, photoIdx)}
                    aria-label={`View ${destination.name} photos at full size`}
                    className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-slate-950/45 text-white backdrop-blur-md transition hover:scale-105 hover:bg-slate-950/75"
                  >
                    <Maximize2 className="size-4" />
                  </button>
                </Tooltip>
              </div>

              {photos.length > 1 && (
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between">
                  <span className="rounded-full bg-slate-950/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                    {photoIdx + 1} / {photos.length}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPhotoIdx((i) => (i - 1 + photos.length) % photos.length)}
                      aria-label="Previous destination photo"
                      className="flex size-7 cursor-pointer items-center justify-center rounded-full bg-slate-950/55 text-white backdrop-blur-md transition hover:scale-105 hover:bg-slate-950/80"
                    >
                      <ChevronLeft className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhotoIdx((i) => (i + 1) % photos.length)}
                      aria-label="Next destination photo"
                      className="flex size-7 cursor-pointer items-center justify-center rounded-full bg-slate-950/55 text-white backdrop-blur-md transition hover:scale-105 hover:bg-slate-950/80"
                    >
                      <ChevronRight className="size-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2563EB]/20 via-[#3B82F6]/15 to-[#60A5FA]/25 p-6 text-center">
              <span className="icon-glow flex size-14 items-center justify-center rounded-2xl bg-surface/85 text-accent shadow-md">
                <Landmark className="size-7" />
              </span>
              <p className="mt-3 font-display text-sm font-bold text-ink">{destination.highlight}</p>
              <p className="mt-1 text-xs text-muted">
                Historic Heritage Checkpoint · {destination.city}
              </p>
            </div>
          )}

          {/* Top-left badge */}
          <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2">
            <span className="rounded-full bg-slate-950/60 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
              #{String(destination.globalOrder).padStart(2, '0')}
            </span>
            <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-slate-900 shadow-sm backdrop-blur-md">
              {destination.categoryLabel}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
              {destination.timeSlot}
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-ink leading-snug">
              {destination.name}
            </h3>
            <p className="mt-2.5 text-sm text-muted leading-relaxed">{destination.description}</p>

            {/* Info blocks */}
            <div className="mt-5 space-y-2.5 rounded-2xl border border-border bg-surface-alt/55 p-3.5 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="icon-glow mt-0.5 size-4 shrink-0 text-accent" />
                <div>
                  <span className="font-semibold text-ink">{destination.address}</span>
                  <p className="font-mono text-[11px] text-muted">
                    GPS: {formatCoordinates(destination)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Bus className="icon-glow mt-0.5 size-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" />
                <div className="text-muted">
                  <span className="font-semibold text-ink">Travel: </span>
                  {destination.travelInfo}
                  {leg && (
                    <span className="ml-1 inline-block rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent">
                      {formatDistance(leg.km)} · ~{formatMinutes(leg.minutes)}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <GraduationCap className="icon-glow mt-0.5 size-4 shrink-0 text-[#60A5FA]" />
                <div className="text-muted">
                  <span className="font-semibold text-ink">Learning Goal: </span>
                  {destination.learningObjective}
                </div>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-2">
            <a
              href={googleMapsDirectionsUrl(destination)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#2563EB]/25 transition hover:shadow-lg hover:shadow-[#60A5FA]/35 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Navigation className="size-3.5" />
              <span>Google Maps</span>
              <ExternalLink className="size-3 opacity-80" />
            </a>

            <Tooltip label="Fly Route Map to this stop">
              <button
                type="button"
                onClick={() => focusDestinationOnMap(destination.id)}
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-border bg-surface/80 px-4 py-2.5 text-xs font-semibold text-ink transition hover:border-accent/40 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Compass className="size-3.5" />
                <span>Pin on Map</span>
              </button>
            </Tooltip>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
