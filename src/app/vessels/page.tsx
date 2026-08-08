"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { OceanMap } from "@/components/map/OceanMap";
import { VesselDetailPanel } from "@/components/vessels/VesselDetailPanel";
import { StatusPill } from "@/components/ui/StatusPill";
import { useMission } from "@/lib/mission-context";
import { Satellite, Signal } from "lucide-react";

type Filter = "all" | "ais" | "dark";

export default function VesselsPage() {
  const { vessels, selectedVesselId, selectVessel } = useMission();
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    return vessels
      .filter((v) => (filter === "ais" ? v.hasAis : filter === "dark" ? !v.hasAis : true))
      .slice()
      .sort((a, b) => b.stats.riskScore - a.stats.riskScore);
  }, [vessels, filter]);

  const selectedVessel = vessels.find((v) => v.id === selectedVesselId) ?? null;
  const darkCount = vessels.filter((v) => !v.hasAis).length;

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        eyebrow="Vessel Tracking"
        title="Every boat on the water, in one list"
        description="Boats that carry an AIS tracker show up automatically. Boats without one are still found using satellite radar, coastal radar and drones — they're marked as 'dark vessels' so you know the position is an estimate."
      />

      <div className="flex-1 grid grid-cols-3 gap-5 p-8">
        <div className="col-span-2 space-y-5">
          <div className="flex items-center gap-2">
            {[
              { key: "all", label: `All boats (${vessels.length})` },
              { key: "ais", label: `AIS boats (${vessels.length - darkCount})` },
              { key: "dark", label: `Dark boats (${darkCount})` },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key as Filter)}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors border ${
                  filter === f.key
                    ? "border-(--accent)/40 bg-(--accent)/10 text-(--accent)"
                    : "border-(--border-subtle) text-(--muted) hover:text-slate-700 hover:bg-(--surface-raised)"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <Panel padded={false} className="h-[380px] p-2">
            <OceanMap vessels={filtered} selectedVesselId={selectedVesselId} onSelectVessel={selectVessel} />
          </Panel>

          <Panel padded={false}>
            <div className="border-b border-(--border-subtle) px-5 py-4">
              <PanelHeader title="Boat list" subtitle="Sorted by risk, highest first" />
            </div>
            <div className="divide-y divide-(--border-subtle)">
              {filtered.map((v) => (
                <button
                  key={v.id}
                  onClick={() => selectVessel(v.id)}
                  className={`w-full flex items-center justify-between px-5 py-3.5 text-left transition-colors ${
                    v.id === selectedVesselId ? "bg-(--accent)/5" : "hover:bg-(--surface-raised)"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {v.hasAis ? (
                      <Signal className="h-4 w-4 text-emerald-600 shrink-0" />
                    ) : (
                      <Satellite className="h-4 w-4 text-amber-600 shrink-0" />
                    )}
                    <div>
                      <p className="text-sm font-medium text-slate-900">{v.label}</p>
                      <p className="text-[11px] text-(--muted) font-(family-name:--font-mono)">
                        {v.id} · {v.kind} · via {v.source}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-(--muted) font-(family-name:--font-mono)">
                      {v.stats.insideHazardZone ? "in zone" : `${v.stats.distanceToHazardKm} km away`}
                    </span>
                    <StatusPill status={v.stats.status} />
                  </div>
                </button>
              ))}
            </div>
          </Panel>
        </div>

        <div className="space-y-5">
          {selectedVessel ? (
            <VesselDetailPanel vessel={selectedVessel} />
          ) : (
            <Panel>
              <p className="text-sm text-(--muted)">Select a boat to see its full details.</p>
            </Panel>
          )}
        </div>
      </div>
    </div>
  );
}
