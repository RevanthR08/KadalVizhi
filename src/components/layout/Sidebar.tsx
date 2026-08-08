"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Anchor,
  Fish,
  LayoutDashboard,
  MessageCircleWarning,
  Radar,
  Waves,
} from "lucide-react";
import { useMission } from "@/lib/mission-context";

const NAV_ITEMS = [
  {
    href: "/",
    label: "Command Center",
    hint: "Overview & launch decision",
    icon: LayoutDashboard,
  },
  {
    href: "/vessels",
    label: "Vessel Tracking",
    hint: "Every boat on the water",
    icon: Radar,
  },
  {
    href: "/fisher",
    label: "Fisher Alerts",
    hint: "Warnings sent to boats",
    icon: MessageCircleWarning,
  },
  {
    href: "/fishing",
    label: "Fishing Zones",
    hint: "Good spots to fish today",
    icon: Fish,
  },
  {
    href: "/environment",
    label: "Environment Monitor",
    hint: "Ocean watch after launch",
    icon: Waves,
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { launchStatus } = useMission();

  return (
    <aside className="sticky top-0 h-screen w-[248px] shrink-0 border-r border-(--border-subtle) bg-(--surface) flex flex-col">
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-(--border-subtle)">
        <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-(--accent)/10 ring-1 ring-(--accent)/30">
          <Anchor className="h-4.5 w-4.5 text-(--accent)" strokeWidth={2} />
        </div>
        <div className="leading-tight">
          <p className="text-[15px] font-semibold tracking-tight text-slate-900">
            Kadal Vizhi
          </p>
          <p className="text-[11px] text-(--muted)">Maritime Intelligence</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                active
                  ? "bg-(--surface-raised) text-slate-900"
                  : "text-(--muted) hover:bg-(--surface-raised)/70 hover:text-slate-700"
              }`}
            >
              {active && (
                <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-(--accent)" />
              )}
              <Icon
                className={`h-4.5 w-4.5 shrink-0 ${active ? "text-(--accent)" : "text-(--muted) group-hover:text-slate-500"}`}
                strokeWidth={2}
              />
              <span className="flex flex-col">
                <span className="font-medium leading-tight">{item.label}</span>
                <span className="text-[11px] text-(--muted) leading-tight">
                  {item.hint}
                </span>
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="mx-3 mb-4 rounded-xl border border-(--border-subtle) bg-(--surface-raised) p-3.5">
        <p className="text-[11px] uppercase tracking-wide text-(--muted) mb-2">
          Launch status
        </p>
        <div className="flex items-center gap-2">
          <span
            className={`relative flex h-2.5 w-2.5 rounded-full ${
              launchStatus === "GO" ? "bg-emerald-500" : "bg-red-500"
            }`}
          >
            <span
              className={`absolute inset-0 rounded-full pulse-ring ${
                launchStatus === "GO" ? "bg-emerald-500" : "bg-red-500"
              }`}
            />
          </span>
          <span
            className={`text-lg font-bold tracking-tight ${
              launchStatus === "GO" ? "text-emerald-600" : "text-red-600"
            }`}
          >
            {launchStatus}
          </span>
        </div>
        <p className="mt-1 text-[11px] text-(--muted)">
          {launchStatus === "GO"
            ? "Sea corridor is clear."
            : "A boat is inside the hazard zone."}
        </p>
      </div>
    </aside>
  );
}
