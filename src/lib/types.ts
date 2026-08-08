// Core data shapes for the Kadal Vizhi prototype.
// Everything here is mock / simulated data used to demonstrate the product loop.

export type VesselSource = "AIS Transponder" | "Sentinel-1 SAR" | "Coastal Radar" | "Drone Patrol";

export type VesselKind =
  | "Traditional fishing boat"
  | "Mechanised trawler"
  | "Cargo vessel"
  | "Patrol craft";

export type VesselStatus = "clear" | "monitor" | "hazard";

export interface Vessel {
  id: string;
  label: string;
  hasAis: boolean;
  kind: VesselKind;
  source: VesselSource;
  confidence: number; // 0 - 1
  speedKn: number;
  headingDeg: number;
  // Position on the normalized tactical map, 0-100 on each axis.
  x: number;
  y: number;
  lastSeenSecondsAgo: number;
  movable?: boolean; // true for the demo vessel the operator can drag/simulate
}

export interface DerivedVesselStats {
  distanceToHazardKm: number;
  etaMinutes: number | null;
  riskScore: number;
  status: VesselStatus;
  insideHazardZone: boolean;
}

export type LaunchStatus = "GO" | "HOLD" | "SCHEDULED";

export interface LaunchInfo {
  missionName: string;
  vehicle: string;
  site: string;
  windowStart: string; // ISO
  windowEnd: string; // ISO
  hazardPolygon: { x: number; y: number }[];
  trajectory: { x: number; y: number }[];
  launchPoint: { x: number; y: number };
}

export interface FishingZone {
  id: string;
  name: string;
  directionFromPort: string;
  distanceKm: number;
  x: number;
  y: number;
  opportunityScore: number; // 0-100
  seaSurfaceTempC: number;
  chlorophyll: number; // mg/m3
  currentStrength: "Weak" | "Moderate" | "Strong";
  historicalActivity: "Low" | "Moderate" | "High";
  note: string;
}

export interface FisherAlert {
  id: string;
  vesselLabel: string;
  zoneName: string;
  windowStart: string;
  windowEnd: string;
  messageTamil: string;
  messageEnglish: string;
  sentAt: string;
  status: "Delivered" | "Sending" | "Acknowledged";
  alternativeZone: string;
  opportunityScore: number;
}

export interface EnvironmentReading {
  timeLabel: string;
  turbidityIndex: number;
  waterTempC: number;
  changeScore: number;
}

export interface TimelineStep {
  key: string;
  label: string;
  description: string;
}
