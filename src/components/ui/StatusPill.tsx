import type { VesselStatus } from "@/lib/types";
import { statusColor, riskLabel } from "@/lib/format";

export function StatusPill({ status }: { status: VesselStatus }) {
  const c = statusColor(status);
  const label = status === "hazard" ? "In hazard zone" : status === "monitor" ? "Watching" : "Clear";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${c.bg} ${c.text} ${c.ring}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
      {label}
    </span>
  );
}

export function RiskPill({ score }: { score: number }) {
  const status = score >= 65 ? "hazard" : score >= 25 ? "monitor" : "clear";
  const c = statusColor(status);
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${c.bg} ${c.text} ${c.ring}`}>
      {riskLabel(score)}
    </span>
  );
}
