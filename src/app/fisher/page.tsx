"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { PhoneMock } from "@/components/fisher/PhoneMock";
import { useMission } from "@/lib/mission-context";
import { fisherAlerts, fishingZones, launchInfo } from "@/lib/mockData";
import { formatWindow } from "@/lib/format";
import { CheckCheck, Clock, Send } from "lucide-react";

export default function FisherAlertsPage() {
  const { vesselsInHazard } = useMission();
  const bestZone = fishingZones.slice().sort((a, b) => b.opportunityScore - a.opportunityScore)[0];
  const isClear = vesselsInHazard.length === 0;

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        eyebrow="Fisher Alerts"
        title="What fishermen actually see on their phone"
        description="When a boat is inside the launch hazard zone, Kadal Vizhi sends a simple warning in Tamil — and always points to a nearby spot where fishing is still good."
      />

      <div className="flex-1 grid grid-cols-3 gap-6 p-8">
        <div>
          <Panel className="sticky top-6">
            <PanelHeader
              title={isClear ? "Current broadcast" : "Live alert preview"}
              subtitle={
                isClear
                  ? "No boats are in the hazard zone right now"
                  : `Sent to ${vesselsInHazard.length} boat${vesselsInHazard.length > 1 ? "s" : ""} in the hazard zone`
              }
            />
            <PhoneMock
              clear={isClear}
              windowStart={formatWindow(launchInfo.windowStart)}
              windowEnd={formatWindow(launchInfo.windowEnd)}
              messageTamil={fisherAlerts[0].messageTamil}
              messageEnglish={fisherAlerts[0].messageEnglish}
              alternativeZone={bestZone.name}
              distanceLabel={`${bestZone.distanceKm} km ${bestZone.directionFromPort.toLowerCase()}`}
              opportunityScore={bestZone.opportunityScore}
            />
          </Panel>
        </div>

        <div className="col-span-2 space-y-5">
          <Panel>
            <PanelHeader
              title="Why this message works"
              subtitle="Three design choices that make it usable in a real boat, on a real phone"
            />
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-lg border border-(--border-subtle) bg-(--surface-raised) p-4">
                <p className="text-sm font-medium text-slate-900">Plain language, Tamil first</p>
                <p className="text-[12px] text-(--muted) mt-1.5 leading-relaxed">
                  No technical terms. Just what to avoid and when.
                </p>
              </div>
              <div className="rounded-lg border border-(--border-subtle) bg-(--surface-raised) p-4">
                <p className="text-sm font-medium text-slate-900">An alternative, not just a ban</p>
                <p className="text-[12px] text-(--muted) mt-1.5 leading-relaxed">
                  Every warning comes with a nearby spot that's still open and worth fishing.
                </p>
              </div>
              <div className="rounded-lg border border-(--border-subtle) bg-(--surface-raised) p-4">
                <p className="text-sm font-medium text-slate-900">Clear time window</p>
                <p className="text-[12px] text-(--muted) mt-1.5 leading-relaxed">
                  Shows exactly when the area is closed, so boats know when it reopens.
                </p>
              </div>
            </div>
          </Panel>

          <Panel padded={false}>
            <div className="border-b border-(--border-subtle) px-5 py-4">
              <PanelHeader title="Alert log" subtitle="Recent warnings sent to boats near the hazard zone" />
            </div>
            <div className="divide-y divide-(--border-subtle)">
              {fisherAlerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-(--surface-raised) border border-(--border-subtle)">
                      {alert.status === "Acknowledged" ? (
                        <CheckCheck className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <Send className="h-4 w-4 text-(--accent)" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{alert.vesselLabel}</p>
                      <p className="text-[11px] text-(--muted)">
                        Told to move toward {alert.alternativeZone} · opportunity score {alert.opportunityScore}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5 text-[11px] text-(--muted) font-(family-name:--font-mono)">
                      <Clock className="h-3 w-3" /> {alert.sentAt}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        alert.status === "Acknowledged"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-(--accent)/10 text-(--accent-strong)"
                      }`}
                    >
                      {alert.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
