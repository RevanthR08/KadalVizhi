export function formatClock(date: Date): string {
  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

export function formatWindow(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function riskLabel(score: number): string {
  if (score >= 65) return "High risk";
  if (score >= 25) return "Watch closely";
  return "Low risk";
}

export function statusColor(status: "clear" | "monitor" | "hazard") {
  switch (status) {
    case "hazard":
      return { text: "text-red-700", bg: "bg-red-50", ring: "ring-red-200", dot: "bg-red-500" };
    case "monitor":
      return { text: "text-amber-700", bg: "bg-amber-50", ring: "ring-amber-200", dot: "bg-amber-500" };
    default:
      return { text: "text-emerald-700", bg: "bg-emerald-50", ring: "ring-emerald-200", dot: "bg-emerald-500" };
  }
}
