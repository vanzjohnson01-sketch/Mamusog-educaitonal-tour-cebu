import { days, routeStops, type DayId, type GpsPoint } from '../constants/itinerary';
import { estimateTravelMinutes, haversineKm } from './geoService';

export interface RouteLeg {
  km: number;
  minutes: number;
}

function buildRouteLegs(stops: readonly GpsPoint[]): RouteLeg[] {
  return stops.slice(1).map((stop, index) => {
    const km = haversineKm(stops[index], stop);
    return { km, minutes: estimateTravelMinutes(km) };
  });
}

function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

export const routeLegs = buildRouteLegs(routeStops);

export const routeTotals = {
  km: sum(routeLegs.map((leg) => leg.km)),
  minutes: sum(routeLegs.map((leg) => leg.minutes)),
};

export function legIntoStop(globalStopIndex: number): RouteLeg | undefined {
  return globalStopIndex > 0 ? routeLegs[globalStopIndex - 1] : undefined;
}

export function getDayRouteStats(dayId: DayId): { stops: number; km: number; minutes: number } {
  const day = days.find((d) => d.id === dayId);
  if (!day) return { stops: 0, km: 0, minutes: 0 };
  const legs = buildRouteLegs(day.destinations);
  return {
    stops: day.destinations.length,
    km: sum(legs.map((l) => l.km)),
    minutes: sum(legs.map((l) => l.minutes)),
  };
}

export function routeProgress(progress: number): { km: number; minutes: number } {
  const clamped = Math.max(0, Math.min(progress, routeStops.length - 1));
  const completedLegCount = Math.floor(clamped);
  const completedLegs = routeLegs.slice(0, completedLegCount);
  const activeLeg = routeLegs[completedLegCount];
  const fraction = clamped - completedLegCount;

  return {
    km: sum(completedLegs.map((leg) => leg.km)) + (activeLeg ? activeLeg.km * fraction : 0),
    minutes: sum(completedLegs.map((leg) => leg.minutes)) + (activeLeg ? activeLeg.minutes * fraction : 0),
  };
}

export function pointAlongRoute(progress: number): GpsPoint {
  const clamped = Math.max(0, Math.min(progress, routeStops.length - 1));
  const index = Math.min(Math.floor(clamped), routeStops.length - 1);
  const from = routeStops[index];
  const to = routeStops[index + 1];
  if (!to) return from;

  const t = Math.min(clamped - index, 1);
  return {
    lat: from.lat + (to.lat - from.lat) * t,
    lng: from.lng + (to.lng - from.lng) * t,
  };
}
