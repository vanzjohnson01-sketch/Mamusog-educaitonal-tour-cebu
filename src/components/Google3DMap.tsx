import { ExternalLink, MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Destination } from '../data/itinerary';
import { formatCoordinates, googleMapsDirectionsUrl } from '../lib/geo';

interface GooglePolyline3DElement extends HTMLElement {
  path: { lat: number; lng: number }[];
  strokeColor: string;
  strokeWidth: number;
  outerColor: string;
  outerWidth: number;
  altitudeMode: string;
  drawsOccludedSegments: boolean;
}

interface GoogleMarker3DElement extends HTMLElement {
  position: { lat: number; lng: number };
  label: string;
  title: string;
}

const customElementNames = ['gmp-map-3d', 'gmp-polyline-3d', 'gmp-marker-3d-interactive'];
let mapApiPromise: Promise<void> | null = null;

function loadGoogleMaps3d(apiKey: string): Promise<void> {
  if (customElements.get('gmp-map-3d')) return Promise.resolve();
  if (mapApiPromise) return mapApiPromise;

  mapApiPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://maps.googleapis.com/maps/api/js?loading=async&key=${encodeURIComponent(apiKey)}&libraries=maps3d`;
    script.addEventListener(
      'load',
      () => {
        Promise.all(customElementNames.map((name) => customElements.whenDefined(name)))
          .then(() => resolve())
          .catch(reject);
      },
      { once: true },
    );
    script.addEventListener(
      'error',
      () => reject(new Error('Google Maps could not be loaded. Check the API key and Maps JavaScript API settings.')),
      { once: true },
    );
    document.head.append(script);
  });

  return mapApiPromise;
}

interface Google3DMapProps {
  stops: Destination[];
}

export default function Google3DMap({ stops }: Google3DMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedStop, setSelectedStop] = useState<Destination | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY?.trim();

  useEffect(() => {
    if (!apiKey) return;

    let isMounted = true;
    loadGoogleMaps3d(apiKey)
      .then(() => {
        const container = containerRef.current;
        if (!container || !isMounted) return;

        const map = document.createElement('gmp-map-3d');
        map.setAttribute('mode', 'HYBRID');
        map.setAttribute('center', '10.305,123.9,0');
        map.setAttribute('range', '26000');
        map.setAttribute('tilt', '58');
        map.setAttribute('heading', '325');
        map.setAttribute('gesture-handling', 'COOPERATIVE');
        map.setAttribute('description', 'Photorealistic 3D map showing all ten Cebu educational tour stops.');

        const route = document.createElement('gmp-polyline-3d') as GooglePolyline3DElement;
        route.path = stops.map(({ lat, lng }) => ({ lat, lng }));
        route.strokeColor = '#b25e3d';
        route.strokeWidth = 8;
        route.outerColor = '#f7f5ef';
        route.outerWidth = 0.35;
        route.altitudeMode = 'RELATIVE_TO_GROUND';
        route.drawsOccludedSegments = true;
        map.append(route);

        stops.forEach((stop, index) => {
          const marker = document.createElement('gmp-marker-3d-interactive') as GoogleMarker3DElement;
          marker.position = { lat: stop.lat, lng: stop.lng };
          marker.label = String(index + 1);
          marker.title = stop.name;
          marker.addEventListener('gmp-click', () => {
            setSelectedStop(stop);
            map.setAttribute('center', `${stop.lat},${stop.lng},0`);
            map.setAttribute('range', '1500');
          });
          map.append(marker);
        });

        container.replaceChildren(map);
      })
      .catch((error: unknown) => {
        if (!isMounted) return;
        setErrorMessage(error instanceof Error ? error.message : 'Google Maps could not be loaded.');
      });

    return () => {
      isMounted = false;
      containerRef.current?.replaceChildren();
    };
  }, [apiKey, stops]);

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-ink/10 bg-canvas">
      <div className="flex flex-col gap-2 border-b border-ink/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">Google Maps · 3D flyover</p>
          <h3 className="mt-1 text-lg font-semibold">See the Cebu route from above.</h3>
        </div>
        <span className="inline-flex items-center gap-2 text-xs text-muted">
          <MapPin className="size-4 text-accent" aria-hidden="true" />
          {stops.length} numbered locations
        </span>
      </div>

      {apiKey ? (
        <>
          <div
            ref={containerRef}
            role="region"
            aria-label="Google 3D map of Cebu educational tour stops"
            className="h-[26rem] w-full bg-ink/5 md:h-[36rem]"
          />
          {selectedStop && (
            <div className="flex flex-col gap-3 border-t border-ink/10 p-5 sm:flex-row sm:items-center sm:justify-between md:px-6">
              <div>
                <p className="font-semibold">{selectedStop.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {selectedStop.address} · {formatCoordinates(selectedStop)}
                </p>
              </div>
              <a
                href={googleMapsDirectionsUrl(selectedStop)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-accent hover:underline"
              >
                Directions
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>
          )}
          {errorMessage && (
            <p role="alert" className="border-t border-ink/10 px-5 py-4 text-sm text-red-700 md:px-6">
              {errorMessage}
            </p>
          )}
        </>
      ) : (
        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
          <p className="max-w-3xl text-sm text-muted">
            Add a restricted Google Maps JavaScript API key as <code className="rounded bg-ink/5 px-1.5 py-0.5">VITE_GOOGLE_MAPS_API_KEY</code> in
            your local <code className="rounded bg-ink/5 px-1.5 py-0.5">.env.local</code> to enable photorealistic 3D
            imagery. The interactive route map below works without a key.
          </p>
          <a
            href="https://developers.google.com/maps/documentation/javascript/get-api-key"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-accent hover:underline"
          >
            Get a Google Maps key
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
