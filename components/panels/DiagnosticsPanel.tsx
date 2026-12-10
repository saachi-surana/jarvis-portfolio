"use client";

import Panel from "@/components/ui/Panel";
import CircularGauge from "@/components/ui/CircularGauge";
import { useLiveData, type GithubData } from "@/lib/useLiveData";

interface DiagnosticsPanelProps {
  shouldAnimate?: boolean;
}

// HUD names stay; with live data each gauge carries a small real label
// (public GitHub activity for saachi-surana, cached server-side for an hour).
// If GitHub is unreachable or rate-limited, the decorative readout stays.
const DEFAULTS = [
  { value: 94,  label: "POWER",  color: "cyan"   as const },
  { value: 87,  label: "GRID",   color: "purple" as const },
  { value: 93,  label: "SHIELD", color: "cyan"   as const },
  { value: 100, label: "COMMS",  color: "cyan"   as const },
];

export default function DiagnosticsPanel({ shouldAnimate = true }: DiagnosticsPanelProps) {
  const gh = useLiveData<GithubData>("/api/github");
  const gauges = gh
    ? [
        { value: gh.commitsWeek, max: 50, unit: "", label: "POWER",  sub: "COMMITS / 7D", color: "cyan"   as const },
        { value: gh.prsWeek,     max: 10, unit: "", label: "GRID",   sub: "PRS / 7D",     color: "purple" as const },
        { value: gh.streak,      max: 30, unit: "D", label: "SHIELD", sub: "STREAK",      color: "cyan"   as const },
        { value: gh.repos,       max: 50, unit: "", label: "COMMS",  sub: "PUBLIC REPOS", color: "cyan"   as const },
      ]
    : DEFAULTS.map((g) => ({ ...g, max: 100, unit: "%", sub: undefined }));

  return (
    <Panel label="// DIAGNOSTICS">
      <div className="grid grid-cols-2 gap-x-3 gap-y-4 place-items-center">
        {gauges.map((g) => (
          <CircularGauge
            key={`${g.label}-${gh ? "live" : "hud"}`}
            value={g.value}
            max={g.max}
            unit={g.unit}
            label={g.label}
            sublabel={g.sub}
            color={g.color}
            size={86}
            shouldAnimate={shouldAnimate}
          />
        ))}
      </div>
      {gh && (
        <p className="font-mono text-[0.55rem] tracking-[0.15em] text-[#64748b] uppercase mt-3 text-right">
          LIVE // GITHUB.COM/SAACHI-SURANA
        </p>
      )}
    </Panel>
  );
}
