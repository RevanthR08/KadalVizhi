"use client";

import { useEffect, useState } from "react";
import { launchInfo } from "@/lib/mockData";

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export function MissionClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!now) {
    return <div className="font-(family-name:--font-mono) text-2xl font-semibold text-slate-900">--:--:--</div>;
  }

  const windowStart = new Date(launchInfo.windowStart);
  const diffMs = windowStart.getTime() - now.getTime();
  const past = diffMs <= 0;
  const abs = Math.abs(diffMs);
  const hh = Math.floor(abs / 3_600_000);
  const mm = Math.floor((abs % 3_600_000) / 60_000);
  const ss = Math.floor((abs % 60_000) / 1000);

  return (
    <div className="text-right">
      <p className="text-[11px] uppercase tracking-wide text-(--muted)">
        {past ? "Elapsed since window opened" : "Time to launch window"}
      </p>
      <p className="font-(family-name:--font-mono) text-2xl font-semibold text-slate-900 tabular-nums">
        {past ? "+" : "T-"}
        {pad(hh)}:{pad(mm)}:{pad(ss)}
      </p>
    </div>
  );
}
