"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "@/components/layout/PageHeader";
import { Panel, PanelHeader } from "@/components/ui/Panel";
import { environmentSeries, launchInfo } from "@/lib/mockData";
import { CheckCircle2, FileText, Info } from "lucide-react";

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { name: string; value: number; color: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-(--border-subtle) bg-(--surface-raised) px-3 py-2 text-xs shadow-lg">
      <p className="text-(--muted) mb-1 font-(family-name:--font-mono)">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
}

export default function EnvironmentPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        eyebrow="Environment Monitor"
        title="What changed in the water after launch"
        description="Once the rocket has cleared the coast, Kadal Vizhi keeps watching the sea for anything unusual and builds a short report automatically."
      />

      <div className="flex-1 space-y-5 p-8">
        <div className="grid grid-cols-3 gap-4">
          <Panel className="flex items-center gap-3">
            <CheckCircle2 className="h-8 w-8 text-emerald-600" />
            <div>
              <p className="text-[11px] text-(--muted)">Mission status</p>
              <p className="text-lg font-semibold text-slate-900">Launch complete</p>
            </div>
          </Panel>
          <Panel>
            <p className="text-[11px] text-(--muted)">Peak change reading</p>
            <p className="text-lg font-semibold text-slate-900">15 / 100 at T+30 min</p>
            <p className="text-[11px] text-(--muted) mt-0.5">Back to normal by T+120 min</p>
          </Panel>
          <Panel>
            <p className="text-[11px] text-(--muted)">Area watched</p>
            <p className="text-lg font-semibold text-slate-900">Hazard corridor + 5 km buffer</p>
          </Panel>
        </div>

        <Panel>
          <PanelHeader
            title="Ocean change over time"
            subtitle="Turbidity (cloudiness of the water) measured every 15–30 minutes after launch"
          />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={environmentSeries} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="turbidity" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0891b2" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#0891b2" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="timeLabel" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} width={30} />
                <Tooltip content={<ChartTooltip />} />
                <Area
                  type="monotone"
                  dataKey="turbidityIndex"
                  name="Turbidity index"
                  stroke="#0891b2"
                  strokeWidth={2}
                  fill="url(#turbidity)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel className="flex items-start gap-3">
          <Info className="h-4 w-4 text-(--accent) mt-0.5 shrink-0" />
          <p className="text-[12px] text-(--muted) leading-relaxed">
            This is a prototype monitoring framework, not physical debris recovery. It shows how
            satellite and sensor readings could be used to track ocean conditions and flag
            unusual changes after a launch.
          </p>
        </Panel>

        <Panel>
          <PanelHeader
            title="Automated report"
            subtitle={`${launchInfo.missionName} · Generated after launch`}
            right={
              <button className="flex items-center gap-1.5 rounded-lg border border-(--border-subtle) bg-(--surface-raised) px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 transition-colors">
                <FileText className="h-3.5 w-3.5" /> Download report
              </button>
            }
          />
          <ul className="space-y-2 text-sm text-slate-700">
            <li className="flex gap-2">
              <span className="text-(--accent)">•</span>
              Hazard corridor was clear of vessels at the moment of launch.
            </li>
            <li className="flex gap-2">
              <span className="text-(--accent)">•</span>
              A short-lived rise in water turbidity was observed near the corridor, peaking 30
              minutes after launch and returning to baseline within two hours.
            </li>
            <li className="flex gap-2">
              <span className="text-(--accent)">•</span>
              No unusual readings were recorded outside the monitored area.
            </li>
            <li className="flex gap-2">
              <span className="text-(--accent)">•</span>
              Fishing zones outside the corridor remained open throughout the launch window.
            </li>
          </ul>
        </Panel>
      </div>
    </div>
  );
}
