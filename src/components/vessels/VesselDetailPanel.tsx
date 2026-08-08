"use client";

import Link from "next/link";
import { ArrowRight, Navigation, Radio, Satellite, Signal } from "lucide-react";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { StatusPill } from "@/components/ui/StatusPill";
import { RiskGauge } from "@/components/ui/RiskGauge";
import { useMission, type EnrichedVessel } from "@/lib/mission-context";
import { toApproxLatLon } from "@/lib/geo";

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] text-(--muted)">{label}</p>
      <p className="font-(family-name:--font-mono) text-sm text-slate-900 mt-0.5">
        {value}
      </p>
    </div>
  );
}

export function VesselDetailPanel({ vessel }: { vessel: EnrichedVessel }) {
  const { moveDemoVesselToHazard, moveDemoVesselToClear, demoVesselInHazard } =
    useMission();
  const { lat, lon } = toApproxLatLon(vessel);

  return (
    <Panel className="animate-fade-in-up">
      <PanelHeader
        title={vessel.hasAis ? "AIS vessel" : "Dark vessel — no AIS signal"}
        subtitle={vessel.label}
        right={<StatusPill status={vessel.stats.status} />}
      />

      <div className="flex items-center gap-5 border-b border-(--border-subtle) pb-5 mb-5">
        <RiskGauge score={vessel.stats.riskScore} status={vessel.stats.status} size={96} />
        <div className="flex-1 grid grid-cols-2 gap-y-3 gap-x-4">
          <Stat label="Boat type" value={vessel.kind} />
          <Stat
            label="Detected by"
            value={vessel.source}
          />
          <Stat label="Confidence" value={`${Math.round(vessel.confidence * 100)}%`} />
          <Stat
            label="Position"
            value={`${lat.toFixed(3)}°N, ${lon.toFixed(3)}°E`}
          />
          <Stat
            label="Distance to hazard zone"
            value={
              vessel.stats.insideHazardZone
                ? "Inside the zone"
                : `${vessel.stats.distanceToHazardKm} km`
            }
          />
          <Stat
            label="Time until it enters"
            value={
              vessel.stats.insideHazardZone
                ? "Already inside"
                : vessel.stats.etaMinutes === null
                  ? "Not heading that way"
                  : `${vessel.stats.etaMinutes} min`
            }
          />
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-(--muted) mb-5">
        {vessel.hasAis ? (
          <Signal className="h-3.5 w-3.5 text-emerald-600" />
        ) : (
          <Satellite className="h-3.5 w-3.5 text-amber-600" />
        )}
        <span>
          {vessel.hasAis
            ? "This boat broadcasts its own location — position is confirmed."
            : "This boat has no tracker. Position comes from satellite radar, so treat it as an estimate."}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Link
          href="/fisher"
          className="inline-flex items-center gap-1.5 rounded-lg bg-(--accent) px-3.5 py-2 text-sm font-medium text-white hover:bg-(--accent-strong) transition-colors"
        >
          <Radio className="h-4 w-4" />
          Send fisher alert
        </Link>

        {vessel.movable && (
          <button
            onClick={demoVesselInHazard ? moveDemoVesselToClear : moveDemoVesselToHazard}
            className="inline-flex items-center gap-1.5 rounded-lg border border-(--border-subtle) bg-(--surface-raised) px-3.5 py-2 text-sm font-medium text-slate-700 hover:border-(--accent)/40 hover:text-slate-900 transition-colors"
          >
            <Navigation className="h-4 w-4" />
            {demoVesselInHazard ? "Simulate: move to clear water" : "Simulate: move into hazard zone"}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </Panel>
  );
}
