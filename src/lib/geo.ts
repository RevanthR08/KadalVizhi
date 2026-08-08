// Geometry + risk-scoring helpers for the tactical map.
// The map plane is a normalized 0-100 x 0-100 grid; we treat 100 units as
// roughly 42km across the demo stretch of the Gulf of Mannar. This is a
// prototype approximation for demo purposes only.

import type { DerivedVesselStats, Vessel } from "./types";

const KM_PER_UNIT = 0.42;

export interface Point {
  x: number;
  y: number;
}

export function pointInPolygon(point: Point, polygon: Point[]): boolean {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i].x;
    const yi = polygon[i].y;
    const xj = polygon[j].x;
    const yj = polygon[j].y;
    const intersect =
      yi > point.y !== yj > point.y &&
      point.x < ((xj - xi) * (point.y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function distanceToSegment(p: Point, a: Point, b: Point): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lengthSq = dx * dx + dy * dy;
  let t = lengthSq === 0 ? 0 : ((p.x - a.x) * dx + (p.y - a.y) * dy) / lengthSq;
  t = Math.max(0, Math.min(1, t));
  const projX = a.x + t * dx;
  const projY = a.y + t * dy;
  return Math.hypot(p.x - projX, p.y - projY);
}

export function distanceToPolygonEdgeKm(point: Point, polygon: Point[]): number {
  let min = Infinity;
  for (let i = 0; i < polygon.length; i++) {
    const a = polygon[i];
    const b = polygon[(i + 1) % polygon.length];
    min = Math.min(min, distanceToSegment(point, a, b));
  }
  return min * KM_PER_UNIT;
}

export function toApproxLatLon(point: Point): { lat: number; lon: number } {
  const lat = 8.46 - (point.y / 100) * 0.32;
  const lon = 78.0 + (point.x / 100) * 0.38;
  return { lat, lon };
}

export function deriveVesselStats(
  vessel: Vessel,
  hazardPolygon: Point[],
): DerivedVesselStats {
  const inside = pointInPolygon(vessel, hazardPolygon);
  const distanceToHazardKm = inside ? 0 : distanceToPolygonEdgeKm(vessel, hazardPolygon);

  const speedKmh = Math.max(vessel.speedKn * 1.852, 0.1);
  const etaMinutes = inside
    ? 0
    : distanceToHazardKm < 25
      ? Math.round((distanceToHazardKm / speedKmh) * 60)
      : null;

  let riskScore: number;
  if (inside) {
    riskScore = Math.round(70 + vessel.confidence * 30);
  } else {
    const proximityFactor = Math.max(0, 1 - distanceToHazardKm / 14);
    const urgencyFactor = etaMinutes !== null ? Math.max(0, 1 - etaMinutes / 60) : 0;
    riskScore = Math.round(
      (proximityFactor * 55 + urgencyFactor * 30) * vessel.confidence,
    );
  }
  riskScore = Math.max(0, Math.min(100, riskScore));

  const status: DerivedVesselStats["status"] =
    riskScore >= 65 ? "hazard" : riskScore >= 25 ? "monitor" : "clear";

  return {
    distanceToHazardKm: Math.round(distanceToHazardKm * 10) / 10,
    etaMinutes,
    riskScore,
    status,
    insideHazardZone: inside,
  };
}
