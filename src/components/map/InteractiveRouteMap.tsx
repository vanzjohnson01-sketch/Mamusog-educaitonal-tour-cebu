import { useCallback, useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  CheckCircle2,
  Compass,
  Crosshair,
  ExternalLink,
  MapPin,
  Minus,
  Navigation,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Video,
} from 'lucide-react';
import { days, routeStops, type DayId } from '../../constants/itinerary';
import { useTourContext } from '../../context/TourContext';
import { googleMapsDirectionsUrl } from '../../services/geoService';
import { pointAlongRoute, routeProgress, routeTotals } from '../../services/routeService';
import { escapeHtml, formatCoordinates, formatDistance, formatMinutes } from '../../utils/formatters';
import { cn } from '../../utils/cn';
import Tooltip from '../common/Tooltip';

const MAX_PROGRESS = routeStops.length - 1;

function createStopIcon(order: number, isActive: boolean, isCompleted: boolean): L.DivIcon {
  const bg = isActive
    ? 'linear-gradient(135deg,#2563EB,#60A5FA)'
    : isCompleted
      ? 'linear-gradient(135deg,#1D4ED8,#3B82F6)'
      : '#334155';
  const glow = isActive
    ? '0 0 22px rgba(96,165,250,0.85), 0 6px 16px rgba(37,99,235,0.45)'
    : isCompleted
      ? '0 0 14px rgba(37,99,235,0.55), 0 4px 12px rgba(15,23,42,0.35)'
      : '0 4px 12px rgba(15,23,42,0.35)';
  const ring = isActive
    ? '<span class="animate-pulse-ring" style="position:absolute;inset:-7px;border-radius:9999px;border:2.5px solid #60A5FA;"></span>'
    : '';

  return L.divIcon({
    className: 'route-stop-marker',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18],
    html: `
      <div style="position:relative;width:36px;height:36px;display:flex;align-items:center;justify-content:center;">
        ${ring}
        <div style="width:32px;height:32px;border-radius:9999px;background:${bg};color:#fff;font-weight:700;font-size:12px;display:flex;align-items:center;justify-content:center;border:2.5px solid #fff;box-shadow:${glow};transition:transform 220ms ease;">
          ${order}
        </div>
      </div>
    `,
  });
}

function createBusIcon(): L.DivIcon {
  return L.divIcon({
    className: 'route-bus-marker',
    iconSize: [44, 44],
    iconAnchor: [22, 22],
    html: `
      <div style="position:relative;width:44px;height:44px;display:flex;align-items:center;justify-content:center;">
        <span class="animate-pulse-ring" style="position:absolute;inset:-4px;border-radius:16px;border:2px solid #60A5FA;"></span>
        <div style="width:42px;height:42px;border-radius:14px;background:linear-gradient(135deg,#2563EB,#60A5FA);border:2.5px solid #fff;box-shadow:0 0 24px rgba(96,165,250,0.7), 0 10px 24px rgba(37,99,235,0.55);display:flex;align-items:center;justify-content:center;color:#fff;">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/>
            <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/>
            <circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>
          </svg>
        </div>
      </div>
    `,
  });
}

export default function InteractiveRouteMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const completedLineRef = useRef<L.Polyline | null>(null);
  const glowLineRef = useRef<L.Polyline | null>(null);
  const busMarkerRef = useRef<L.Marker | null>(null);
  const stopMarkersRef = useRef<L.Marker[]>([]);
  const userLayerRef = useRef<L.LayerGroup | null>(null);

  const { focusedDestinationId, clearFocusedDestination } = useTourContext();

  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [followCamera, setFollowCamera] = useState(true);
  const [speed, setSpeed] = useState<1 | 2>(1);
  const [selectedDay, setSelectedDay] = useState<DayId | 'all'>('all');
  const [locationStatus, setLocationStatus] = useState<string | null>(null);

  const activeIndex = Math.min(Math.round(progress), MAX_PROGRESS);
  const completedCount = Math.min(Math.floor(progress) + 1, routeStops.length);
  const activeStop = routeStops[activeIndex] ?? routeStops[0];
  const traveled = routeProgress(progress);

  // Initialize Leaflet map once
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapRef.current) return;

    const map = L.map(container, {
      center: [10.305, 123.91],
      zoom: 12,
      zoomControl: false,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    const allCoords: L.LatLngExpression[] = routeStops.map((s) => [s.lat, s.lng]);

    // Upcoming animated dashed route
    L.polyline(allCoords, {
      weight: 4,
      className: 'route-line-upcoming',
    }).addTo(map);

    // Glowing completed halo
    const glowLine = L.polyline([allCoords[0]], {
      weight: 12,
      className: 'route-line-glow',
    }).addTo(map);

    // Completed solid route
    const completedLine = L.polyline([allCoords[0]], {
      weight: 5,
      className: 'route-line-completed',
    }).addTo(map);

    // Stop markers
    const markers = routeStops.map((stop, idx) => {
      const marker = L.marker([stop.lat, stop.lng], {
        icon: createStopIcon(stop.globalOrder, idx === 0, idx === 0),
        title: stop.name,
      }).addTo(map);

      const popupHtml = `
        <div style="padding:14px 16px;min-width:220px;max-width:265px;">
          <div style="font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#3B82F6;">
            Stop #${String(stop.globalOrder).padStart(2, '0')} · ${escapeHtml(stop.categoryLabel)}
          </div>
          <div style="margin-top:4px;font-weight:700;font-size:14px;line-height:1.3;">
            ${escapeHtml(stop.name)}
          </div>
          <div style="margin-top:4px;font-size:12px;opacity:0.78;">
            ${escapeHtml(stop.address)}
          </div>
          <a
            href="${googleMapsDirectionsUrl(stop)}"
            target="_blank"
            rel="noopener noreferrer"
            style="display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:6px 12px;border-radius:9999px;background:linear-gradient(90deg,#2563EB,#60A5FA);color:#fff;font-size:11px;font-weight:600;text-decoration:none;"
          >
            Open in Google Maps &rarr;
          </a>
        </div>
      `;

      marker.bindPopup(popupHtml);
      marker.on('click', () => {
        setIsPlaying(false);
        setProgress(idx);
      });

      return marker;
    });

    const busMarker = L.marker([routeStops[0].lat, routeStops[0].lng], {
      icon: createBusIcon(),
      zIndexOffset: 1000,
    }).addTo(map);

    const userLayer = L.layerGroup().addTo(map);
    map.fitBounds(L.latLngBounds(allCoords), { padding: [46, 46] });

    mapRef.current = map;
    glowLineRef.current = glowLine;
    completedLineRef.current = completedLine;
    busMarkerRef.current = busMarker;
    stopMarkersRef.current = markers;
    userLayerRef.current = userLayer;

    return () => {
      map.remove();
      mapRef.current = null;
      glowLineRef.current = null;
      completedLineRef.current = null;
      busMarkerRef.current = null;
      stopMarkersRef.current = [];
      userLayerRef.current = null;
    };
  }, []);

  // Update bus position, glowing route path, markers & smooth camera tracking
  useEffect(() => {
    const pos = pointAlongRoute(progress);
    busMarkerRef.current?.setLatLng([pos.lat, pos.lng]);

    const completedPoints: L.LatLngExpression[] = routeStops
      .slice(0, Math.floor(progress) + 1)
      .map((s) => [s.lat, s.lng]);
    completedPoints.push([pos.lat, pos.lng]);

    glowLineRef.current?.setLatLngs(completedPoints);
    completedLineRef.current?.setLatLngs(completedPoints);

    if (isPlaying && followCamera && mapRef.current) {
      mapRef.current.panTo([pos.lat, pos.lng], { animate: true, duration: 0.35, noMoveStart: true });
    }

    stopMarkersRef.current.forEach((marker, idx) => {
      const isCurrent = idx === activeIndex;
      const isDone = idx <= Math.floor(progress);
      marker.setIcon(createStopIcon(routeStops[idx].globalOrder, isCurrent, isDone));
    });
  }, [progress, activeIndex, isPlaying, followCamera]);

  // Smooth 60 FPS bus animation loop
  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      setProgress((prev) => {
        const next = prev + dt * 0.45 * speed;
        if (next >= MAX_PROGRESS) {
          setIsPlaying(false);
          return MAX_PROGRESS;
        }
        return next;
      });
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed]);

  // Jump to destination when triggered from DestinationCard
  useEffect(() => {
    if (!focusedDestinationId || !mapRef.current) return;
    const idx = routeStops.findIndex((s) => s.id === focusedDestinationId);
    if (idx >= 0) {
      setIsPlaying(false);
      setProgress(idx);
      const stop = routeStops[idx];
      mapRef.current.flyTo([stop.lat, stop.lng], 15, { duration: 1.05 });
      stopMarkersRef.current[idx]?.openPopup();
    }
    clearFocusedDestination();
  }, [focusedDestinationId, clearFocusedDestination]);

  const handleSelectStop = useCallback((idx: number) => {
    setIsPlaying(false);
    setProgress(idx);
    const stop = routeStops[idx];
    if (stop && mapRef.current) {
      mapRef.current.flyTo([stop.lat, stop.lng], 14, { duration: 0.9 });
      stopMarkersRef.current[idx]?.openPopup();
    }
  }, []);

  const handleFitAll = useCallback(() => {
    if (!mapRef.current) return;
    const bounds = L.latLngBounds(routeStops.map((s) => [s.lat, s.lng] as L.LatLngExpression));
    mapRef.current.flyToBounds(bounds, { padding: [46, 46], duration: 0.85 });
  }, []);

  const handleResetRoute = useCallback(() => {
    setIsPlaying(false);
    setProgress(0);
    setSelectedDay('all');
    handleFitAll();
  }, [handleFitAll]);

  const handleDayFilter = (dayId: DayId | 'all') => {
    setSelectedDay(dayId);
    if (!mapRef.current) return;
    if (dayId === 'all') {
      handleFitAll();
      return;
    }
    const dayStops = routeStops.filter((s) => s.dayId === dayId);
    if (dayStops.length > 0) {
      const bounds = L.latLngBounds(dayStops.map((s) => [s.lat, s.lng] as L.LatLngExpression));
      mapRef.current.flyToBounds(bounds, { padding: [55, 55], duration: 0.85 });
    }
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      setLocationStatus('Geolocation is not supported by your browser.');
      return;
    }
    setLocationStatus('Locating you…');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        if (mapRef.current && userLayerRef.current) {
          userLayerRef.current.clearLayers();
          L.circle([latitude, longitude], {
            radius: Math.min(accuracy, 400),
            className: 'user-accuracy-ring',
          }).addTo(userLayerRef.current);
          L.circleMarker([latitude, longitude], {
            radius: 8,
            className: 'user-location-dot',
          })
            .bindPopup(
              '<div style="padding:10px 12px;font-weight:600;font-size:12px;">Your Current Location</div>',
            )
            .addTo(userLayerRef.current);
          mapRef.current.flyTo([latitude, longitude], 14, { duration: 1 });
        }
        setLocationStatus(`Located (${latitude.toFixed(3)}, ${longitude.toFixed(3)})`);
      },
      () => {
        setLocationStatus('Location permission declined or unavailable.');
      },
      { enableHighAccuracy: true, timeout: 8000 },
    );
  };

  const visibleStops =
    selectedDay === 'all'
      ? routeStops
      : routeStops.filter((stop) => stop.dayId === selectedDay);

  // Day 1–3 Journey progress segments
  const dayRanges: readonly { id: DayId; label: string; start: number; end: number }[] = [
    { id: 'day-1', label: 'Day 1', start: 0, end: 2 },
    { id: 'day-2', label: 'Day 2', start: 3, end: 5 },
    { id: 'day-3', label: 'Day 3', start: 6, end: 9 },
  ];

  return (
    <div className="space-y-6">
      {/* Live Navigation HUD */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="glass-panel rounded-2xl p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Current Location
          </p>
          <p className="mt-1 truncate font-display text-sm font-bold text-ink sm:text-base">
            {activeStop.shortName}
          </p>
          <p className="truncate font-mono text-[11px] text-muted">
            {formatCoordinates(activeStop)}
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Distance Covered
          </p>
          <p className="mt-1 font-display text-base font-bold text-ink sm:text-lg">
            {formatDistance(traveled.km)}{' '}
            <span className="text-xs font-medium text-muted">/ {formatDistance(routeTotals.km)}</span>
          </p>
          <p className="text-[11px] text-accent">Glowing GPS route</p>
        </div>

        <div className="glass-panel rounded-2xl p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Estimated Time
          </p>
          <p className="mt-1 font-display text-base font-bold text-ink sm:text-lg">
            {formatMinutes(traveled.minutes)}{' '}
            <span className="text-xs font-medium text-muted">/ {formatMinutes(routeTotals.minutes)}</span>
          </p>
          <p className="text-[11px] text-muted">Tour bus pace</p>
        </div>

        <div className="glass-panel rounded-2xl p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Checkpoints
          </p>
          <p className="mt-1 font-display text-base font-bold text-ink sm:text-lg">
            {completedCount}{' '}
            <span className="text-xs font-medium text-muted">/ {routeStops.length} completed</span>
          </p>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#60A5FA] transition-all duration-300"
              style={{ width: `${(completedCount / routeStops.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Animated Day 1 -> Day 2 -> Day 3 Journey Bar */}
      <div className="glass-panel grid grid-cols-3 gap-3 rounded-2xl p-4">
        {dayRanges.map((seg) => {
          const span = seg.end - seg.start;
          const pct = Math.max(0, Math.min(100, ((progress - seg.start) / Math.max(span, 1)) * 100));
          const isCurrentDay = activeStop.dayId === seg.id;
          return (
            <button
              key={seg.id}
              type="button"
              onClick={() => handleSelectStop(seg.start)}
              className="cursor-pointer text-left"
            >
              <div className="flex items-center justify-between text-xs">
                <span className={cn('font-display font-bold', isCurrentDay ? 'text-accent' : 'text-ink')}>
                  {seg.label}
                </span>
                <span className="text-[11px] font-medium text-muted">{Math.round(pct)}%</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Map + Checkpoint Drawer */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-panel relative overflow-hidden rounded-[2rem] p-2.5 lg:col-span-8">
          <div className="relative h-[440px] w-full overflow-hidden rounded-[1.5rem] sm:h-[540px]">
            <div ref={mapContainerRef} className="h-full w-full" />

            {/* Top-left Day Filter Pills */}
            <div className="absolute top-3 left-3 z-[400] flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => handleDayFilter('all')}
                className={cn(
                  'cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold shadow-md backdrop-blur-md transition',
                  selectedDay === 'all'
                    ? 'bg-accent text-white'
                    : 'bg-surface/90 text-ink hover:bg-surface',
                )}
              >
                All Stops
              </button>
              {days.map((day) => (
                <button
                  key={day.id}
                  type="button"
                  onClick={() => handleDayFilter(day.id)}
                  className={cn(
                    'cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold shadow-md backdrop-blur-md transition',
                    selectedDay === day.id
                      ? 'bg-accent text-white'
                      : 'bg-surface/90 text-ink hover:bg-surface',
                  )}
                >
                  {day.label}
                </button>
              ))}
            </div>

            {/* Right Floating Map Controls with Tooltips */}
            <div className="absolute top-3 right-3 z-[400] flex flex-col gap-2">
              <Tooltip label="Zoom In">
                <button
                  type="button"
                  onClick={() => mapRef.current?.zoomIn()}
                  aria-label="Zoom in"
                  className="flex size-9 cursor-pointer items-center justify-center rounded-xl bg-surface/90 text-ink shadow-md backdrop-blur-md transition hover:bg-surface hover:text-accent"
                >
                  <Plus className="size-4" />
                </button>
              </Tooltip>
              <Tooltip label="Zoom Out">
                <button
                  type="button"
                  onClick={() => mapRef.current?.zoomOut()}
                  aria-label="Zoom out"
                  className="flex size-9 cursor-pointer items-center justify-center rounded-xl bg-surface/90 text-ink shadow-md backdrop-blur-md transition hover:bg-surface hover:text-accent"
                >
                  <Minus className="size-4" />
                </button>
              </Tooltip>
              <Tooltip label={followCamera ? 'Camera Follow: On' : 'Camera Follow: Off'}>
                <button
                  type="button"
                  onClick={() => setFollowCamera((f) => !f)}
                  aria-label="Toggle smooth camera follow"
                  className={cn(
                    'flex size-9 cursor-pointer items-center justify-center rounded-xl shadow-md backdrop-blur-md transition',
                    followCamera
                      ? 'bg-accent text-white'
                      : 'bg-surface/90 text-ink hover:bg-surface hover:text-accent',
                  )}
                >
                  <Video className="size-4" />
                </button>
              </Tooltip>
              <Tooltip label="Locate Me">
                <button
                  type="button"
                  onClick={handleLocateMe}
                  aria-label="Locate me"
                  className="flex size-9 cursor-pointer items-center justify-center rounded-xl bg-surface/90 text-ink shadow-md backdrop-blur-md transition hover:bg-surface hover:text-accent"
                >
                  <Crosshair className="size-4" />
                </button>
              </Tooltip>
              <Tooltip label="Reset Route">
                <button
                  type="button"
                  onClick={handleResetRoute}
                  aria-label="Reset route"
                  className="flex size-9 cursor-pointer items-center justify-center rounded-xl bg-surface/90 text-ink shadow-md backdrop-blur-md transition hover:bg-surface hover:text-accent"
                >
                  <RotateCcw className="size-4" />
                </button>
              </Tooltip>
            </div>

            {/* Bottom Playback Bar */}
            <div className="absolute right-3 bottom-3 left-3 z-[400] flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-surface/92 px-4 py-3 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (progress >= MAX_PROGRESS) setProgress(0);
                    setIsPlaying((p) => !p);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] px-4 py-1.5 text-xs font-semibold text-white shadow-md shadow-[#2563EB]/25 transition hover:brightness-110"
                >
                  {isPlaying ? <Pause className="size-3.5" /> : <Play className="size-3.5 fill-current" />}
                  <span>{isPlaying ? 'Pause Bus' : 'Animate Bus'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSpeed((s) => (s === 1 ? 2 : 1))}
                  className="cursor-pointer rounded-full border border-border bg-surface-alt px-2.5 py-1.5 text-xs font-bold text-ink transition hover:border-accent/40"
                >
                  {speed}x
                </button>
              </div>

              <div className="flex min-w-[140px] flex-1 items-center gap-3">
                <input
                  type="range"
                  min={0}
                  max={MAX_PROGRESS}
                  step={0.05}
                  value={progress}
                  aria-label="Scrub bus route progress"
                  onChange={(e) => {
                    setIsPlaying(false);
                    setProgress(parseFloat(e.target.value));
                  }}
                  className="h-1.5 w-full cursor-pointer accent-[#2563EB]"
                />
              </div>

              <a
                href={googleMapsDirectionsUrl(activeStop)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
              >
                <Navigation className="size-3.5" />
                <span>Navigate</span>
                <ExternalLink className="size-3" />
              </a>
            </div>
          </div>

          {locationStatus && (
            <p className="mt-2.5 px-2 text-xs text-muted">
              <Compass className="mr-1.5 inline size-3.5 text-accent" />
              {locationStatus}
            </p>
          )}
        </div>

        {/* Interactive Checkpoint List */}
        <div className="glass-panel flex max-h-[568px] flex-col rounded-[2rem] p-5 lg:col-span-4">
          <div className="flex items-center justify-between border-b border-border pb-3.5">
            <div>
              <h3 className="font-display text-base font-bold text-ink">Route Checkpoints</h3>
              <p className="text-xs text-muted">Select any stop to fly the camera</p>
            </div>
            <span className="rounded-full bg-accent/12 px-2.5 py-1 text-xs font-bold text-accent">
              {visibleStops.length} Stops
            </span>
          </div>

          <div className="mt-3 flex-1 space-y-2 overflow-y-auto pr-1">
            {visibleStops.map((stop) => {
              const globalIdx = stop.globalOrder - 1;
              const isCurrent = globalIdx === activeIndex;
              const isDone = globalIdx <= Math.floor(progress);

              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => handleSelectStop(globalIdx)}
                  className={cn(
                    'flex w-full cursor-pointer items-start gap-3 rounded-2xl border p-3 text-left transition',
                    isCurrent
                      ? 'border-accent/55 bg-accent/12 shadow-sm'
                      : 'border-transparent bg-surface-alt/45 hover:border-border hover:bg-surface-alt/80',
                  )}
                >
                  <span
                    className={cn(
                      'mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                      isCurrent
                        ? 'bg-accent text-white shadow-md shadow-[#2563EB]/45'
                        : isDone
                          ? 'bg-[#60A5FA]/20 text-[#2563EB] dark:text-[#60A5FA]'
                          : 'bg-ink/10 text-muted',
                    )}
                  >
                    {isDone && !isCurrent ? <CheckCircle2 className="size-4" /> : stop.globalOrder}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-sm font-bold text-ink">
                      {stop.shortName}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-muted">
                      <MapPin className="size-3 shrink-0" />
                      <span>{stop.address}</span>
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
