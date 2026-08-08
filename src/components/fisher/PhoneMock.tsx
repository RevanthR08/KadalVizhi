import { CheckCircle2, MapPin, TriangleAlert } from "lucide-react";

export function PhoneMock({
  windowStart,
  windowEnd,
  messageTamil,
  messageEnglish,
  alternativeZone,
  distanceLabel,
  opportunityScore,
  clear = false,
}: {
  windowStart: string;
  windowEnd: string;
  messageTamil: string;
  messageEnglish: string;
  alternativeZone: string;
  distanceLabel: string;
  opportunityScore: number;
  clear?: boolean;
}) {
  return (
    <div className="mx-auto w-[300px] rounded-[2.2rem] border-[6px] border-[#1a2432] bg-[#0a0f16] p-2.5 shadow-2xl shadow-slate-900/20">
      <div className="rounded-[1.6rem] bg-white px-4 pb-6 pt-3 min-h-[560px] flex flex-col">
        <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
          <span>10:30</span>
          <span className="h-1 w-16 rounded-full bg-slate-200" />
          <span>●●●</span>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <span className="text-xl">🌊</span>
          <span className="text-[15px] font-semibold text-slate-900">Kadal Vizhi</span>
        </div>
        <p className="text-[11px] text-slate-500 mt-0.5">Fisherman safety alert</p>

        {!clear ? (
          <>
            <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4">
              <div className="flex items-center gap-2 text-red-600">
                <TriangleAlert className="h-4 w-4" />
                <span className="text-[13px] font-semibold">Avoid this area</span>
              </div>
              <p
                lang="ta"
                className="mt-2 text-[15px] leading-relaxed text-red-900 font-(family-name:--font-tamil)"
              >
                {messageTamil}
              </p>
              <p className="mt-2 text-[11px] text-red-700/80">{messageEnglish}</p>
              <div className="mt-3 flex items-center justify-center rounded-lg bg-red-100 py-1.5 font-(family-name:--font-mono) text-sm text-red-800 tracking-wide">
                {windowStart} – {windowEnd}
              </div>
            </div>

            <div className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="flex items-center gap-2 text-emerald-700">
                <MapPin className="h-4 w-4" />
                <span className="text-[13px] font-semibold">Try fishing here instead</span>
              </div>
              <p className="mt-2 text-[15px] font-medium text-slate-900">{alternativeZone}</p>
              <p className="text-[12px] text-emerald-700/80">{distanceLabel}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[11px] text-emerald-700/70">Fishing conditions today</span>
                <span className="font-(family-name:--font-mono) text-base font-semibold text-emerald-700">
                  {opportunityScore}/100
                </span>
              </div>
            </div>
          </>
        ) : (
          <div className="mt-6 flex flex-1 flex-col items-center justify-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
            <CheckCircle2 className="h-10 w-10 text-emerald-600" />
            <p className="text-[15px] font-semibold text-slate-900">Safe to fish here</p>
            <p className="text-[12px] text-emerald-700/80">
              No launch activity affects your current area right now.
            </p>
          </div>
        )}

        <div className="mt-auto pt-5">
          <div className="rounded-xl bg-(--surface-raised) border border-(--border-subtle) py-2.5 text-center text-[12px] text-slate-600">
            View full map
          </div>
        </div>
      </div>
    </div>
  );
}
