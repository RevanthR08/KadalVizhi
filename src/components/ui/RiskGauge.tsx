import { statusColor } from "@/lib/format";
import type { VesselStatus } from "@/lib/types";

export function RiskGauge({
  score,
  status,
  size = 120,
}: {
  score: number;
  status: VesselStatus;
  size?: number;
}) {
  const c = statusColor(status);
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(100, score)) / 100;
  const dash = circumference * progress;

  const colorVar =
    status === "hazard" ? "#ef4444" : status === "monitor" ? "#f59e0b" : "#22c55e";

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colorVar}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-2xl font-bold tabular-nums font-(family-name:--font-mono) ${c.text}`}>
          {score}
        </span>
        <span className="text-[10px] text-(--muted)">risk / 100</span>
      </div>
    </div>
  );
}
