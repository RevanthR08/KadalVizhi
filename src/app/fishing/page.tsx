"use client";

import type { ElementType } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { OceanMap } from "@/components/map/OceanMap";
import { useMission } from "@/lib/mission-context";
import { fishingZones } from "@/lib/mockData";
import { Info, Navigation, Thermometer, Waves, TrendingUp } from "lucide-react";

function ScoreRow({
  icon: Icon,
  label,
  value,
}: {
  icon: ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="flex items-center gap-2 text-[12px] text-(--muted)">
        <Icon className="h-3.5 w-3.5" /> {label}
      </span>
      <span className="text-[12px] font-(family-name:--font-mono) text-slate-800">{value}</span>
    </div>
  );
}

export default function FishingZonesPage() {
  const { vessels } = useMission();
  const sorted = fishingZones.slice().sort((a, b) => b.opportunityScore - a.opportunityScore);

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        eyebrow="Fishing Zones"
        title="Where conditions look good today"
        description="Built from sea temperature, chlorophyll, currents and past fishing activity near this coast. This is a helpful estimate, not a guarantee — it does not claim to know exactly where fish are."
      />

      <div className="flex-1 grid grid-cols-3 gap-5 p-8">
        <div className="col-span-2 space-y-5">
          <Panel padded={false} className="h-[420px] p-2">
            <OceanMap vessels={vessels} showFishingZones />
          </Panel>

          <Panel className="flex items-start gap-3">
            <Info className="h-4 w-4 text-(--accent) mt-0.5 shrink-0" />
            <p className="text-[12px] text-(--muted) leading-relaxed">
              Kadal Vizhi estimates fishing opportunity using ocean conditions and historical
              activity — it does not detect fish directly. Always combine this with local
              knowledge and official weather advisories before heading out.
            </p>
          </Panel>
        </div>

        <div className="space-y-4">
          {sorted.map((zone, i) => (
            <Panel key={zone.id}>
              <div className="flex items-start justify-between mb-1">
                <div>
                  <p className="text-[11px] text-(--muted)">
                    {i === 0 ? "Best option today" : `Option ${i + 1}`}
                  </p>
                  <h3 className="text-base font-semibold text-slate-900 mt-0.5">{zone.name}</h3>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold font-(family-name:--font-mono) text-emerald-600">
                    {zone.opportunityScore}
                  </p>
                  <p className="text-[10px] text-(--muted)">out of 100</p>
                </div>
              </div>
              <p className="text-[12px] text-(--muted) mb-3">{zone.note}</p>
              <div className="border-t border-(--border-subtle) pt-2">
                <ScoreRow icon={Navigation} label="Direction & distance" value={`${zone.distanceKm} km ${zone.directionFromPort}`} />
                <ScoreRow icon={Thermometer} label="Sea surface temperature" value={`${zone.seaSurfaceTempC}°C`} />
                <ScoreRow icon={Waves} label="Ocean current" value={zone.currentStrength} />
                <ScoreRow icon={TrendingUp} label="Past activity here" value={zone.historicalActivity} />
              </div>
            </Panel>
          ))}
        </div>
      </div>
    </div>
  );
}
