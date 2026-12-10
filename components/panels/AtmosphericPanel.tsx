"use client";

import Panel from "@/components/ui/Panel";
import CircularGauge from "@/components/ui/CircularGauge";
import { useLiveData, type WeatherData } from "@/lib/useLiveData";

interface AtmosphericPanelProps {
  shouldAnimate?: boolean;
}

// Barometric pressure in Seattle, live from Open-Meteo (cached server-side for
// 15 min). Gauge maps 28.0–31.0 inHg. Falls back to the HUD default offline.
const DEFAULT_INHG = 29.91;
const toPct = (inHg: number) => Math.round(((inHg - 28.0) / (31.0 - 28.0)) * 100);

export default function AtmosphericPanel({ shouldAnimate = true }: AtmosphericPanelProps) {
  const wx = useLiveData<WeatherData>("/api/weather");
  const inHg = wx?.pressureInHg ?? DEFAULT_INHG;
  return (
    <Panel label="// ATMOSPHERIC">
      <div className="flex flex-col items-center gap-2">
        <CircularGauge
          key={wx ? "live" : "hud"}
          value={toPct(inHg)}
          label="BARO PRESSURE"
          size={104}
          color="cyan"
          unit="%"
          shouldAnimate={shouldAnimate}
        />
        <div className="flex items-baseline gap-2 mt-1">
          <span className="font-mono text-[1.1rem] tracking-[0.04em] text-[#00e5ff] tabular-nums">
            {inHg.toFixed(2)}
          </span>
          <span className="font-mono text-[0.62rem] tracking-[0.15em] text-[#64748b] uppercase">
            inHg
          </span>
        </div>
        {wx && (
          <p className="font-mono text-[0.55rem] tracking-[0.15em] text-[#64748b] uppercase">
            LIVE // SEATTLE // OPEN-METEO
          </p>
        )}
      </div>
    </Panel>
  );
}
