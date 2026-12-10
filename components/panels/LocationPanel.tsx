"use client";

import { useEffect, useState } from "react";
import Panel from "@/components/ui/Panel";
import DataRow from "@/components/ui/DataRow";
import { devDateOverride, getQuarterLabel, seattleToday } from "@/lib/quarter";

interface LocationPanelProps {
  shouldAnimate?: boolean;
}

export default function LocationPanel(_props: LocationPanelProps) {
  // Page is statically prerendered, so compute the quarter on the client.
  const [quarter, setQuarter] = useState("--");
  useEffect(() => setQuarter(getQuarterLabel(devDateOverride() ?? seattleToday())), []);

  const ROWS = [
    { label: "CITY",    value: "SEATTLE WA",           color: "white"  as const },
    { label: "WEATHER", value: "RAIN",                  color: "cyan"   as const },
    { label: "QUARTER", value: quarter,                 color: "white"  as const },
    { label: "COORDS",  value: "47.6062°N 122.3321°W", color: "muted"  as const },
  ];

  return (
    <Panel label="// LOCATION">
      <div className="flex flex-col gap-[2px]">
        {ROWS.map((r) => (
          <DataRow key={r.label} label={r.label} value={r.value} valueColor={r.color} />
        ))}
      </div>
    </Panel>
  );
}
