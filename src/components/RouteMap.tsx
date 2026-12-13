import 'leaflet/dist/leaflet.css';
import * as L from 'leaflet';
import { useEffect, useRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Bus, LocateFixed, Minus, Pause, Play, Plus, RotateCcw } from 'lucide-react';
import { routeStops, type Destination } from '../data/itinerary';
import {
  escapeHtml,
  formatCoordinates,
  formatDistance,
  formatMinutes,
  googleMapsDirectionsUrl,
  type GeoPoint,
} from '../lib/geo';
import { legIntoStop, pointAlongRoute, routeLegs, routeProgress, routeTotals } from '../lib/route';
import Google3DMap from './Google3DMap';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

type StopState = 'completed' | 'current' | 'upcoming';

interface UserPosition extends GeoPoint {
  accuracy: number;
}

interface MapLayers {
  routeBase: L.Polyline;
  routeDone: L.Polyline;
  stopMarkers: L.Marker[];
  stopStates: StopState[];
  busMarker: L.Marker;
  userMarker?: L.CircleMarker;
  accuracyCircle?: L.Circle;
}

const SEGMENT_DURATION_MS = 1800;
const LAST_INDEX = routeStops.length - 1;
const ROUTE_BOUNDS_PADDING: L.PointTuple = [40, 40];
const routeLatLngs: L.LatLngTuple[] = routeStops.map((stop) => [stop.lat, stop.lng]);
const routeBounds = L.latLngBounds(routeLatLngs);

const STOP_COLOR_CLASSES: Record<StopState, string> = {
  completed: 'bg-success',
  current: 'bg-accent',
  upcoming: 'bg-muted',
};

const STOP_LABELS: Record<StopState, string> = {
  completed: 'Completed',
  current: 'Current stop',
  upcoming: 'Upcoming',
};

const BUS_ICON_MARKUP = renderToStaticMarkup(<Bus size={18} aria-hidden="true" />);

function stopStateFor(index: number, progress: number): StopState {
  const currentIndex = Math.floor(progress);
  if (index < currentIndex) return 'completed';
  if (index === currentIndex) return 'current';
  return 'upcoming';
}

function createStopIcon(index: number, state: StopState): L.DivIcon {
  return L.divIcon({
    className: 'route-stop',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
    html: `<span class="grid size-8 place-items-center rounded-full text-xs font-semibold text-canvas shadow-lg ring-4 ring-canvas ${STOP_COLOR_CLASSES[state]}">${index + 1}</span>`,
  });
}

const stopIcons = routeStops.map((_, index) => ({
  completed: createStopIcon(index, 'completed'),
  current: createStopIcon(index, 'current'),
  upcoming: createStopIcon(index, 'upcoming'),
}));

const busIcon = L.divIcon({
  className: 'route-bus',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  html: `<span class="grid size-9 place-items-center rounded-full bg-accent text-canvas shadow-lg ring-4 ring-canvas">${BUS_ICON_MARKUP}</span>`,
});

function popupMarkup(stop: Destination, index: number): string {
  const leg = legIntoStop(index);
  const legText = leg
    ? `About ${formatDistance(leg.km)} direct · ${formatMinutes(leg.minutes)} estimated from the previous stop`
    : 'Starting point of the tour';

  return `<div class="min-w-48 text-sm text-ink">
    <p class="text-xs text-muted">Stop ${index + 1} of ${routeStops.length}</p>
    <p class="mt-1 font-semibold">${escapeHtml(stop.name)}</p>
    <p class="mt-1">Visit order: stop ${stop.visitOrder}</p>
    <p class="mt-1">${escapeHtml(stop.address)}</p>
    <p class="mt-1">${escapeHtml(legText)}</p>
    <p class="mt-1 tabular-nums text-muted">GPS ${escapeHtml(formatCoordinates(stop))}</p>
    <a class="mt-2 inline-block font-medium text-accent" href="${escapeHtml(googleMapsDirectionsUrl(stop))}" target="_blank" rel="noopener noreferrer">Navigate in Google Maps</a>
  </div>`;
}

export default function RouteMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layersRef = useRef<MapLayers | null>(null);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userPosition, setUserPosition] = useState<UserPosition | null>(null);
  const [locationMessage, setLocationMessage] = useState('Select Locate Me to show your position in blue.');

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const map = L.map(container, { zoomControl: false, scrollWheelZoom: false });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    const routeBase = L.polyline(routeLatLngs, { className: 'route-line-upcoming', interactive: false }).addTo(map);
    const routeDone = L.polyline([routeLatLngs[0]], {
      className: 'route-line-completed',
      interactive: false,
    }).addTo(map);

    const stopMarkers = routeStops.map((stop, index) =>
      L.marker([stop.lat, stop.lng], { icon: stopIcons[index].upcoming, title: stop.name, keyboard: true })
        .bindPopup(popupMarkup(stop, index))
        .addTo(map),
    );

    const busMarker = L.marker(routeLatLngs[0], {
      icon: busIcon,
      zIndexOffset: 1000,
      interactive: false,
      keyboard: false,
    }).addTo(map);

    map.fitBounds(routeBounds, { padding: ROUTE_BOUNDS_PADDING });
    mapRef.current = map;
    layersRef.current = {
      routeBase,
      routeDone,
      stopMarkers,
      stopStates: routeStops.map(() => 'upcoming'),
      busMarker,
    };

    return () => {
      map.remove();
      mapRef.current = null;
      layersRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layers = layersRef.current;
    if (!map || !layers) return;

    const currentIndex = Math.floor(progress);
    const bus = pointAlongRoute(progress);
    const busLatLng: L.LatLngTuple = [bus.lat, bus.lng];

    layers.routeDone.setLatLngs([...routeLatLngs.slice(0, currentIndex + 1), busLatLng]);
    layers.busMarker.setLatLng(busLatLng);

    layers.stopMarkers.forEach((marker, index) => {
      const state = stopStateFor(index, progress);
      if (layers.stopStates[index] !== state) {
        marker.setIcon(stopIcons[index][state]);
        layers.stopStates[index] = state;
      }
    });

    if (isPlaying) map.panInside(busLatLng, { padding: [80, 80], animate: false });
  }, [progress, isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;

    let frameId = 0;
    let previousTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - previousTime;
      previousTime = now;
      setProgress((current) => Math.min(LAST_INDEX, current + elapsed / SEGMENT_DURATION_MS));
      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying]);

  useEffect(() => {
    if (progress >= LAST_INDEX) setIsPlaying(false);
  }, [progress]);

  useEffect(() => {
    const map = mapRef.current;
    const layers = layersRef.current;
    if (!map || !layers || !userPosition) return;

    layers.userMarker?.remove();
    layers.accuracyCircle?.remove();

    const latLng: L.LatLngTuple = [userPosition.lat, userPosition.lng];
    layers.accuracyCircle = L.circle(latLng, {
      radius: userPosition.accuracy,
      className: 'user-accuracy',
      interactive: false,
    }).addTo(map);
    layers.userMarker = L.circleMarker(latLng, {
      radius: 9,
      className: 'user-location',
      interactive: false,
    }).addTo(map);
  }, [userPosition]);

  const { km: coveredKm, minutes: coveredMinutes } = routeProgress(progress);
  const remainingKm = Math.max(0, routeTotals.km - coveredKm);
  const remainingMinutes = Math.max(0, Math.round(routeTotals.minutes - coveredMinutes));
  const percent = Math.round((progress / LAST_INDEX) * 100);
  const currentIndex = Math.floor(progress);
  const hasArrived = progress >= LAST_INDEX;
  const statusText = hasArrived
    ? 'Arrived at the final stop.'
    : `Next stop: ${routeStops[currentIndex + 1].name}`;

  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (hasArrived) setProgress(0);
    setIsPlaying(true);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setProgress(0);
    mapRef.current?.fitBounds(routeBounds, { padding: ROUTE_BOUNDS_PADDING });
  };

  const handleLocate = () => {
    if (!navigator.geolocation) {
      setLocationMessage('Location is not supported in this browser.');
      return;
    }
    setLocationMessage('Locating you…');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setUserPosition({ lat: coords.latitude, lng: coords.longitude, accuracy: coords.accuracy });
        mapRef.current?.flyTo([coords.latitude, coords.longitude], 15, { duration: 1 });
        setLocationMessage('Your location is shown in blue on the map.');
      },
      () => setLocationMessage('Location unavailable. Check browser permissions and try again.'),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  };

  const focusStop = (index: number) => {
    const map = mapRef.current;
    const layers = layersRef.current;
    if (!map || !layers) return;
    const stop = routeStops[index];
    map.flyTo([stop.lat, stop.lng], 15, { duration: 0.8 });
    layers.stopMarkers[index].openPopup();
  };

  const controlButtonClass =
    'grid size-10 place-items-center rounded-full bg-canvas/90 text-ink shadow-lg backdrop-blur transition hover:bg-canvas focus-visible:outline-2 focus-visible:outline-accent';

  return (
    <section
      aria-labelledby="route-map-title"
      className="border-t border-ink/10 bg-ink/5"
    >
      <div className="mx-auto max-w-6xl px-4 py-24 md:px-8">
        <Reveal>
          <SectionHeading
            id="route-map"
            eyebrow="GPS route"
            title="Follow Cebu, stop by stop."
            description="Explore every location in the three-day tour. The 3D Google view needs an API key; the interactive route map below remains available without one."
          />
        </Reveal>

        <div className="mt-10">
          <Reveal>
            <Google3DMap stops={routeStops} />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <Reveal className="min-w-0">
            <div className="relative overflow-hidden rounded-3xl ring-1 ring-ink/10">
              <div
                ref={containerRef}
                role="region"
                aria-label="Interactive map of tour stops"
                className="h-[28rem] w-full md:h-[36rem]"
              />
              <div className="absolute top-4 left-4 z-[1000] flex flex-col gap-2">
                <button type="button" onClick={() => mapRef.current?.zoomIn()} aria-label="Zoom in" className={controlButtonClass}>
                  <Plus className="size-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => mapRef.current?.zoomOut()} aria-label="Zoom out" className={controlButtonClass}>
                  <Minus className="size-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={handleLocate} aria-label="Locate me" className={controlButtonClass}>
                  <LocateFixed className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal className="h-full">
            <aside aria-label="Route progress" className="flex h-full flex-col gap-6 rounded-3xl bg-canvas p-6 ring-1 ring-ink/10">
              <div>
                <p className="text-sm text-muted">Navigation progress</p>
                <div
                  role="progressbar"
                  aria-label="Route progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percent}
                  aria-valuetext={`${percent}% complete`}
                  className="mt-3 h-2 overflow-hidden rounded-full bg-ink/10"
                >
                  <div className="h-full rounded-full bg-success transition-[width] duration-300" style={{ width: `${percent}%` }} />
                </div>
                <p className="mt-3 text-sm font-medium">{statusText}</p>
              </div>

              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-muted">Covered</dt>
                  <dd className="font-semibold tabular-nums">{formatDistance(coveredKm)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Remaining</dt>
                  <dd className="font-semibold tabular-nums">{formatDistance(remainingKm)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Direct route distance</dt>
                  <dd className="font-semibold tabular-nums">{formatDistance(routeTotals.km)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Est. transfer time left</dt>
                  <dd className="font-semibold">{formatMinutes(remainingMinutes)}</dd>
                </div>
              </dl>
              <p className="text-xs text-muted">
                Distance is measured directly between coordinates; estimated transfer times are illustrative, not live road directions.
              </p>

              <ul className="space-y-1">
                {routeStops.map((stop, index) => {
                  const state = stopStateFor(index, progress);
                  return (
                    <li key={stop.id}>
                      <button
                        type="button"
                        onClick={() => focusStop(index)}
                        className="flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left transition hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-accent"
                      >
                        <span aria-hidden="true" className={`size-3 shrink-0 rounded-full ${STOP_COLOR_CLASSES[state]}`} />
                        <span className="flex-1 text-sm font-medium">{stop.name}</span>
                        <span className="text-xs text-muted">{STOP_LABELS[state]}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handlePlayToggle}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-canvas transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {isPlaying ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
                  {isPlaying ? 'Pause route' : hasArrived ? 'Replay route' : 'Play route'}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 rounded-full bg-ink/5 px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-ink/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  Reset route
                </button>
              </div>
              <p aria-live="polite" className="text-sm text-muted">
                {locationMessage}
              </p>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
