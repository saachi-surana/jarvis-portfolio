"use client";

import Panel from "@/components/ui/Panel";
import DataRow from "@/components/ui/DataRow";
import RadarDisplay from "@/components/ui/RadarDisplay";
import { usePing } from "@/lib/usePing";

interface NetworkPanelProps {
  shouldAnimate?: boolean;
}

// The visitor's own connection to this site, measured live once the HUD is on.
export default function NetworkPanel({ shouldAnimate = false }: NetworkPanelProps) {
  const ping = usePing(shouldAnimate);
  return (
    <Panel noPadding sectionId="network">
      {/* Top-left corner bracket — Panel already renders it */}

      {/* Header row */}
      <div
        className="px-4 pt-4 pb-3"
        style={{ borderBottom: "1px solid rgb(var(--c-red) / calc(0.08 * var(--glow)))" }}
      >
        <h2 className="font-mono text-[0.85rem] tracking-[0.2em] text-[#c2a5ac] uppercase">
          // GLOBAL_UPLINK
        </h2>
        <p className="font-mono text-[0.8rem] tracking-[0.18em] text-[#b3a3a7] uppercase mt-[3px]">
          YOUR LINK TO THIS SITE
        </p>
      </div>

      {/* Radar + data rows */}
      <div className="flex items-center gap-4 px-4 py-3">
        <RadarDisplay size={80} />
        <div className="flex flex-col gap-[3px] flex-1 min-w-0">
          <DataRow label="PING"   value={ping ? `${ping.ms} ms` : "--"} valueColor="cyan" />
          {ping?.city && <DataRow label="FROM" value={ping.city.toUpperCase()} valueColor="white" />}
          <DataRow label="STATUS" value={ping ? "CONNECTED" : "MEASURING"} valueColor="cyan" />
        </div>
      </div>
    </Panel>
  );
}
