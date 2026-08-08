import type { ReactNode } from "react";
import { MissionClock } from "./MissionClock";

export function PageHeader({
  eyebrow,
  title,
  description,
  right,
  showClock = true,
}: {
  eyebrow: string;
  title: string;
  description: string;
  right?: ReactNode;
  showClock?: boolean;
}) {
  return (
    <header className="flex items-start justify-between gap-6 border-b border-(--border-subtle) bg-(--surface)/60 px-8 py-6">
      <div>
        <p className="text-[11px] font-medium uppercase tracking-wide text-(--accent)">
          {eyebrow}
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
          {title}
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-(--muted)">{description}</p>
      </div>
      <div className="flex items-center gap-5 shrink-0">
        {right}
        {showClock && <MissionClock />}
      </div>
    </header>
  );
}
