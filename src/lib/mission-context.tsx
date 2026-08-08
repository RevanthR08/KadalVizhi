"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { deriveVesselStats } from "./geo";
import { initialVessels, launchInfo } from "./mockData";
import type { DerivedVesselStats, LaunchStatus, Vessel } from "./types";

export interface EnrichedVessel extends Vessel {
  stats: DerivedVesselStats;
}

// The two demo positions for the "movable" dark vessel: one inside the
// hazard corridor (the dramatic HOLD state), one clear of it (the GO state).
const HAZARD_POSITION = { x: 52, y: 44 };
const CLEAR_POSITION = { x: 93, y: 58 };

interface MissionContextValue {
  vessels: EnrichedVessel[];
  selectedVesselId: string | null;
  selectVessel: (id: string | null) => void;
  launchStatus: LaunchStatus;
  clearanceProbability: number;
  vesselsInHazard: EnrichedVessel[];
  demoVesselInHazard: boolean;
  moveDemoVesselToHazard: () => void;
  moveDemoVesselToClear: () => void;
  lastUpdatedSecondsAgo: number;
}

const MissionContext = createContext<MissionContextValue | null>(null);

export function MissionProvider({ children }: { children: React.ReactNode }) {
  const [rawVessels, setRawVessels] = useState<Vessel[]>(initialVessels);
  const [selectedVesselId, setSelectedVesselId] = useState<string | null>(
    "DARK-023",
  );

  const vessels = useMemo<EnrichedVessel[]>(
    () =>
      rawVessels.map((v) => ({
        ...v,
        stats: deriveVesselStats(v, launchInfo.hazardPolygon),
      })),
    [rawVessels],
  );

  const vesselsInHazard = useMemo(
    () => vessels.filter((v) => v.stats.status === "hazard"),
    [vessels],
  );

  const launchStatus: LaunchStatus = vesselsInHazard.length > 0 ? "HOLD" : "GO";

  const clearanceProbability = useMemo(() => {
    if (vessels.length === 0) return 0.99;
    const worst = Math.max(...vessels.map((v) => v.stats.riskScore));
    return Math.max(0.4, Math.min(0.995, 1 - worst / 105));
  }, [vessels]);

  const demoVessel = rawVessels.find((v) => v.id === "DARK-023");
  const demoVesselInHazard = demoVessel
    ? Math.abs(demoVessel.x - HAZARD_POSITION.x) < 2 &&
      Math.abs(demoVessel.y - HAZARD_POSITION.y) < 2
    : false;

  const moveDemoVesselToHazard = useCallback(() => {
    setRawVessels((prev) =>
      prev.map((v) =>
        v.id === "DARK-023" ? { ...v, ...HAZARD_POSITION } : v,
      ),
    );
  }, []);

  const moveDemoVesselToClear = useCallback(() => {
    setRawVessels((prev) =>
      prev.map((v) =>
        v.id === "DARK-023" ? { ...v, ...CLEAR_POSITION } : v,
      ),
    );
  }, []);

  const value: MissionContextValue = {
    vessels,
    selectedVesselId,
    selectVessel: setSelectedVesselId,
    launchStatus,
    clearanceProbability,
    vesselsInHazard,
    demoVesselInHazard,
    moveDemoVesselToHazard,
    moveDemoVesselToClear,
    lastUpdatedSecondsAgo: 4,
  };

  return (
    <MissionContext.Provider value={value}>{children}</MissionContext.Provider>
  );
}

export function useMission() {
  const ctx = useContext(MissionContext);
  if (!ctx) throw new Error("useMission must be used inside MissionProvider");
  return ctx;
}
