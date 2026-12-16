import type { GpsPoint } from '../constants/itinerary';

const EARTH_RADIUS_KM = 6371;
const BUS_AVERAGE_SPEED_KMH = 24;

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

export function haversineKm(from: GpsPoint, to: GpsPoint): number {
  const dLat = toRadians(to.lat - from.lat);
  const dLng = toRadians(to.lng - from.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(from.lat)) * Math.cos(toRadians(to.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
}

export function estimateTravelMinutes(distanceKm: number): number {
  return Math.max(4, Math.round((distanceKm / BUS_AVERAGE_SPEED_KMH) * 60));
}

export function googleMapsDirectionsUrl(point: GpsPoint): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${point.lat},${point.lng}&travelmode=driving`;
}

export function googleMapsSearchUrl(point: GpsPoint, label?: string): string {
  const query = label ? `${label} @${point.lat},${point.lng}` : `${point.lat},${point.lng}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
