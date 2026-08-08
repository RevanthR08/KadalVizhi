"use client";

import type { ElementType } from "react";
import { AlertTriangle, Bell, Gauge, Radar as RadarIcon } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { OceanMap } from "@/components/map/OceanMap";
import { VesselDetailPanel } from "@/components/vessels/VesselDetailPanel";
import { StatusPill } from "@/components/ui/StatusPill";
import { useMission } from "@/lib/mission-context";
import { fisherAlerts, missionTimeline, launchInfo } from "@/lib/mockData";
import { formatWindow } from "@/lib/format";

function QuickStat({
  icon: Icon,
  label,
  value,
  tone = "default",
}: {
  icon: ElementType;
  label: string;
  value: string;
  tone?: "default" | "go" | "hold";
}) {
  const toneClass =
    tone === "go"
      ? "text-emerald-600"
      : tone === "hold"
        ? "text-red-600"
        : "text-slate-900";
  return (
    <Panel className="flex items-center gap-3.5">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-(--surface-raised) border border-(--border-subtle)">
        <Icon className="h-5 w-5 text-(--accent)" />
      </div>
      <div>
        <p className="text-[11px] text-(--muted)">{label}</p>
        <p className={`text-xl font-semibold tracking-tight ${toneClass}`}>{value}</p>
      </div>
    </Panel>
  );
}

export default function CommandCenterPage() {
  const { vessels, selectedVesselId, selectVessel, launchStatus, clearanceProbability, vesselsInHazard } =
    useMission();

  const selectedVessel = vessels.find((v) => v.id === selectedVesselId) ?? null;

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        eyebrow="Kadal Vizhi · Command Center"
        title="Is it safe to launch right now?"
        description={`${launchInfo.missionName} · Launch window ${formatWindow(launchInfo.windowStart)} – ${formatWindow(launchInfo.windowEnd)}`}
        right={
          <div
            className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 ${
              launchStatus === "GO"
                ? "border-emerald-200 bg-emerald-50"
                : "border-red-200 bg-red-50"
            }`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${launchStatus === "GO" ? "bg-emerald-500" : "bg-red-500 animate-soft-glow"}`}
            />
            <span
              className={`text-lg font-bold tracking-wide ${launchStatus === "GO" ? "text-emerald-700" : "text-red-700"}`}
            >
              {launchStatus === "GO" ? "GO FOR LAUNCH" : "HOLD"}
            </span>
          </div>
        }
      />

      <div className="flex-1 space-y-5 p-8">
        <div className="grid grid-cols-4 gap-4">
          <QuickStat
            icon={Gauge}
            label="Clearance confidence"
            value={`${Math.round(clearanceProbability * 100)}%`}
            tone={launchStatus === "GO" ? "go" : "hold"}
          />
          <QuickStat
            icon={AlertTriangle}
            label="Boats in the hazard zone"
            value={`${vesselsInHazard.length}`}
            tone={vesselsInHazard.length > 0 ? "hold" : "go"}
          />
          <QuickStat icon={RadarIcon} label="Boats being tracked" value={`${vessels.length}`} />
          <QuickStat icon={Bell} label="Fisher alerts sent" value={`${fisherAlerts.length}`} />
        </div>

        <div className="grid grid-cols-3 gap-5 items-start">
          <div className="col-span-2 space-y-5">
            <Panel padded={false} className="h-[520px] p-2">
              <div className="h-full">
                <OceanMap
                  vessels={vessels}
                  selectedVesselId={selectedVesselId}
                  onSelectVessel={selectVessel}
                />
              </div>
            </Panel>

            <Panel>
              <PanelHeader
                title="How this decision gets made"
                subtitle="Kadal Vizhi walks through the same eight steps every time"
              />
              <div className="grid grid-cols-4 gap-3">
                {missionTimeline.map((step, i) => (
                  <div
                    key={step.key}
                    className="rounded-lg border border-(--border-subtle) bg-(--surface-raised) p-3"
                  >
                    <p className="font-(family-name:--font-mono) text-[11px] text-(--accent)">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="text-sm font-medium text-slate-900 mt-1">{step.label}</p>
                    <p className="text-[11px] text-(--muted) mt-1 leading-snug">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </Panel>
          </div>

          <div className="space-y-5">
            {selectedVessel ? (
              <VesselDetailPanel vessel={selectedVessel} />
            ) : (
              <Panel>
                <p className="text-sm text-(--muted)">
                  Select a boat on the map to see its details.
                </p>
              </Panel>
            )}

            <Panel>
              <PanelHeader title="Boats near the hazard zone" />
              <div className="space-y-2">
                {vessels
                  .slice()
                  .sort((a, b) => b.stats.riskScore - a.stats.riskScore)
                  .slice(0, 5)
                  .map((v) => (
                    <button
                      key={v.id}
                      onClick={() => selectVessel(v.id)}
                      className={`w-full flex items-center justify-between rounded-lg border px-3 py-2.5 text-left transition-colors ${
                        v.id === selectedVesselId
                          ? "border-(--accent)/40 bg-(--accent)/5"
                          : "border-(--border-subtle) hover:bg-(--surface-raised)"
                      }`}
                    >
                      <div>
                        <p className="text-sm text-slate-900 font-medium">{v.label}</p>
                        <p className="text-[11px] text-(--muted) font-(family-name:--font-mono)">
                          {v.id} · {v.hasAis ? "AIS" : "No AIS"}
                        </p>
                      </div>
                      <StatusPill status={v.stats.status} />
                    </button>
                  ))}
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </div>
  );
}
