"use client";

import Panel from "@/components/ui/Panel";
import CircularGauge from "@/components/ui/CircularGauge";
import { LIGHTHOUSE } from "@/lib/lighthouse";

interface VitalsPanelProps {
  shouldAnimate?: boolean;
}

// This site's own health: its measured Lighthouse scores, out of 100.
export default function VitalsPanel({ shouldAnimate }: VitalsPanelProps) {
  return (
    <Panel label="// VITALS" sectionId="vitals">
      <div className="grid grid-cols-3 gap-x-1 place-items-center">
        {LIGHTHOUSE.scores.map((v) => (
          <CircularGauge
            key={v.label}
            value={v.value}
            label={v.label}
            sublabel={v.sub}
            unit=""
            size={96}
            color="purple"
            shouldAnimate={shouldAnimate}
          />
        ))}
      </div>
      <p className="font-mono text-[0.8rem] tracking-[0.06em] text-[#b3a3a7] uppercase mt-3 text-right">
        THIS SITE // LIGHTHOUSE, {LIGHTHOUSE.measured}
      </p>
    </Panel>
  );
}
