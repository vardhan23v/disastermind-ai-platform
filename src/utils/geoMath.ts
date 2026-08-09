import type { LatLng, GeoPolygon } from '../types';

const EARTH_RADIUS_M = 6_371_000;

/** Convert degrees to radians. */
function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Haversine distance between two LatLng points in metres.
 */
export function haversineDistance(a: LatLng, b: LatLng): number {
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);

  const h =
    sinDLat * sinDLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinDLng * sinDLng;

  return 2 * EARTH_RADIUS_M * Math.asin(Math.sqrt(h));
}

/**
 * Point-in-polygon test using the ray-casting algorithm.
 * Returns true if the point lies inside the polygon.
 */
export function pointInPolygon(point: LatLng, polygon: GeoPolygon): boolean {
  const { vertices } = polygon;
  const n = vertices.length;
  if (n < 3) return false;

  let inside = false;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = vertices[i].lng;
    const yi = vertices[i].lat;
    const xj = vertices[j].lng;
    const yj = vertices[j].lat;

    const intersect =
      yi > point.lat !== yj > point.lat &&
      point.lng < ((xj - xi) * (point.lat - yi)) / (yj - yi) + xi;

    if (intersect) inside = !inside;
  }
  return inside;
}

/**
 * Linear interpolation between two LatLng points.
 * t = 0 returns a, t = 1 returns b.
 */
export function interpolatePosition(a: LatLng, b: LatLng, t: number): LatLng {
  return {
    lat: a.lat + (b.lat - a.lat) * t,
    lng: a.lng + (b.lng - a.lng) * t,
  };
}

/**
 * Compute the centroid of a polygon (simple average of vertices).
 */
export function polygonCentroid(polygon: GeoPolygon): LatLng {
  const n = polygon.vertices.length;
  let latSum = 0;
  let lngSum = 0;
  for (const v of polygon.vertices) {
    latSum += v.lat;
    lngSum += v.lng;
  }
  return { lat: latSum / n, lng: lngSum / n };
}

/**
 * Approximate area of a polygon in square metres using the Shoelace formula
 * on lat/lng coordinates (treats degrees as planar — reasonable for small areas).
 */
export function polygonAreaM2(polygon: GeoPolygon): number {
  const { vertices } = polygon;
  const n = vertices.length;
  if (n < 3) return 0;

  // Convert lat/lng degrees to approximate metres using a reference point.
  const ref = polygonCentroid(polygon);
  const latM = (111_320 * Math.cos(toRad(ref.lat))); // metres per degree longitude
  const lngM = 111_320; // metres per degree latitude

  let area = 0;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const xi = vertices[i].lng * latM;
    const yi = vertices[i].lat * lngM;
    const xj = vertices[j].lng * latM;
    const yj = vertices[j].lat * lngM;
    area += xi * yj - xj * yi;
  }
  return Math.abs(area) / 2;
}