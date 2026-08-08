"use client";

import { useMemo } from "react";
import { launchInfo, fishingZones } from "@/lib/mockData";
import type { EnrichedVessel } from "@/lib/mission-context";

const COASTLINE = "0,0 6,4 4,14 8,24 5,36 9,48 4,60 8,74 3,88 6,100 0,100";

function polyToPoints(poly: { x: number; y: number }[]) {
  return poly.map((p) => `${p.x},${p.y}`).join(" ");
}

export function OceanMap({
  vessels,
  selectedVesselId,
  onSelectVessel,
  showFishingZones = false,
}: {
  vessels: EnrichedVessel[];
  selectedVesselId?: string | null;
  onSelectVessel?: (id: string) => void;
  showFishingZones?: boolean;
}) {
  const trajectoryPath = useMemo(() => {
    const pts = launchInfo.trajectory;
    return pts
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
      .join(" ");
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#050b13]">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <radialGradient id="oceanGlow" cx="70%" cy="35%" r="80%">
            <stop offset="0%" stopColor="#0e2536" />
            <stop offset="55%" stopColor="#081726" />
            <stop offset="100%" stopColor="#040a12" />
          </radialGradient>
          <linearGradient id="landGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#141c1a" />
            <stop offset="100%" stopColor="#0c1614" />
          </linearGradient>
          <pattern id="grid" width="5" height="5" patternUnits="userSpaceOnUse">
            <path d="M 5 0 L 0 0 0 5" fill="none" stroke="#12212f" strokeWidth="0.15" />
          </pattern>
          <radialGradient id="hazardFill" cx="30%" cy="50%" r="80%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0.06" />
          </radialGradient>
        </defs>

        {/* Ocean base */}
        <rect x="0" y="0" width="100" height="100" fill="url(#oceanGlow)" />
        <rect x="0" y="0" width="100" height="100" fill="url(#grid)" />

        {/* Land mass (Tamil Nadu coast) */}
        <polygon points={COASTLINE} fill="url(#landGrad)" stroke="#233530" strokeWidth="0.3" />

        {/* Fishing zones (optional layer) */}
        {showFishingZones &&
          fishingZones.map((z) => (
            <g key={z.id}>
              <circle
                cx={z.x}
                cy={z.y}
                r={5.5}
                fill="#22c55e"
                fillOpacity={0.08 + (z.opportunityScore / 100) * 0.12}
                stroke="#22c55e"
                strokeOpacity={0.4}
                strokeWidth={0.25}
              />
              <circle cx={z.x} cy={z.y} r={0.9} fill="#22c55e" />
              <text
                x={z.x}
                y={z.y - 7}
                textAnchor="middle"
                fontSize="2.6"
                fill="#86efac"
                className="font-(family-name:--font-mono)"
              >
                {z.opportunityScore}
              </text>
            </g>
          ))}

        {/* Hazard corridor */}
        <polygon
          points={polyToPoints(launchInfo.hazardPolygon)}
          fill="url(#hazardFill)"
          stroke="#ef4444"
          strokeOpacity={0.65}
          strokeWidth={0.35}
          strokeDasharray="1.4 1"
        />

        {/* Trajectory */}
        <path
          d={trajectoryPath}
          fill="none"
          stroke="#22d3ee"
          strokeOpacity={0.55}
          strokeWidth={0.3}
          strokeDasharray="0.8 1"
        />

        {/* Launch site */}
        <g>
          <circle cx={launchInfo.launchPoint.x} cy={launchInfo.launchPoint.y} r={1.6} fill="#22d3ee" />
          <circle
            cx={launchInfo.launchPoint.x}
            cy={launchInfo.launchPoint.y}
            r={1.6}
            fill="none"
            stroke="#22d3ee"
            strokeWidth={0.3}
            className="pulse-ring"
            style={{ transformOrigin: `${launchInfo.launchPoint.x}px ${launchInfo.launchPoint.y}px` }}
          />
          <text
            x={launchInfo.launchPoint.x + 2.6}
            y={launchInfo.launchPoint.y - 2}
            fontSize="2.6"
            fill="#e2f8ff"
            className="font-medium"
          >
            Kulasekarapattinam
          </text>
          <text
            x={launchInfo.launchPoint.x + 2.6}
            y={launchInfo.launchPoint.y + 1.6}
            fontSize="2.2"
            fill="#5c7c8c"
          >
            Spaceport
          </text>
        </g>

        {/* Vessels */}
        {vessels.map((v) => {
          const selected = v.id === selectedVesselId;
          const color =
            v.stats.status === "hazard"
              ? "#ef4444"
              : v.stats.status === "monitor"
                ? "#f59e0b"
                : "#22c55e";
          return (
            <g
              key={v.id}
              onClick={() => onSelectVessel?.(v.id)}
              className={onSelectVessel ? "cursor-pointer" : ""}
              style={{ transition: "transform 0.7s ease" }}
              transform={`translate(${v.x} ${v.y})`}
            >
              {selected && (
                <circle r={3.2} fill="none" stroke={color} strokeWidth={0.25} strokeDasharray="0.6 0.6" />
              )}
              {v.hasAis ? (
                <circle r={1.15} fill={color} stroke="#04101a" strokeWidth={0.25} />
              ) : (
                <rect
                  x={-1.15}
                  y={-1.15}
                  width={2.3}
                  height={2.3}
                  fill={color}
                  fillOpacity={0.85}
                  stroke="#04101a"
                  strokeWidth={0.25}
                  transform="rotate(45)"
                />
              )}
              {v.stats.status === "hazard" && (
                <circle
                  r={1.15}
                  fill="none"
                  stroke={color}
                  strokeWidth={0.25}
                  className="pulse-ring"
                  style={{ transformOrigin: "center" }}
                />
              )}
              <text
                x={0}
                y={-2.6}
                textAnchor="middle"
                fontSize="2.1"
                fill={selected ? "#ffffff" : "#9fb3c4"}
                className="font-(family-name:--font-mono) pointer-events-none select-none"
              >
                {v.id}
              </text>
            </g>
          );
        })}

        {/* Hazard label */}
        <text x={55} y={30} fontSize="2.6" fill="#fca5a5" fontWeight={600} textAnchor="middle">
          HAZARD CORRIDOR
        </text>
      </svg>

      {/* Legend */}
      <div className="absolute bottom-3 left-3 flex items-center gap-4 rounded-lg border border-(--border-subtle) bg-black/40 px-3 py-2 backdrop-blur-sm text-[11px] text-slate-300">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-slate-300" /> AIS vessel
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rotate-45 bg-slate-300" /> Dark vessel
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-500" /> Hazard corridor
        </span>
      </div>
    </div>
  );
}
