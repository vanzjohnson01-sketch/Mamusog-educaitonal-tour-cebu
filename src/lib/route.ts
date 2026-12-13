import { routeStops } from '../data/itinerary';
import { estimateTravelMinutes, haversineKm, type GeoPoint } from './geo';

export interface RouteLeg {
  km: number;
  minutes: number;
}

function buildRouteLegs(stops: readonly GeoPoint[]): RouteLeg[] {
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

export function legIntoStop(stopIndex: number): RouteLeg | undefined {
  return stopIndex > 0 ? routeLegs[stopIndex - 1] : undefined;
}

/**
 * Progress is a fractional stop index: 0 is the first stop, routeStops.length - 1 is the last.
 */
export function routeProgress(progress: number): { km: number; minutes: number } {
  const completedLegCount = Math.floor(progress);
  const completedLegs = routeLegs.slice(0, completedLegCount);
  const activeLeg = routeLegs[completedLegCount];
  const fraction = progress - completedLegCount;

  return {
    km: sum(completedLegs.map((leg) => leg.km)) + (activeLeg ? activeLeg.km * fraction : 0),
    minutes: sum(completedLegs.map((leg) => leg.minutes)) + (activeLeg ? activeLeg.minutes * fraction : 0),
  };
}

export function pointAlongRoute(progress: number): GeoPoint {
  const index = Math.min(Math.floor(progress), routeStops.length - 1);
  const from = routeStops[index];
  const to = routeStops[index + 1];
  if (!to) return from;

  const t = Math.min(progress - index, 1);
  return {
    lat: from.lat + (to.lat - from.lat) * t,
    lng: from.lng + (to.lng - from.lng) * t,
  };
}
