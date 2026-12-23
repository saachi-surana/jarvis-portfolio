"use client";

import { useEffect, useState } from "react";

export interface PingData { ms: number; city: string | null }

// Visitor's real round trip to this site: fastest of three small requests (the
// first also pays for connection setup). Null until measured, or if offline.
export function usePing(enabled: boolean): PingData | null {
  const [data, setData] = useState<PingData | null>(null);
  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    (async () => {
      let best = Infinity;
      let city: string | null = null;
      try {
        for (let i = 0; i < 3; i++) {
          const t = performance.now();
          const r = await fetch("/api/ping", { cache: "no-store" });
          best = Math.min(best, performance.now() - t);
          city = (await r.json()).city ?? null;
        }
        if (alive) setData({ ms: Math.max(1, Math.round(best)), city });
      } catch {
        /* offline: the panel says so */
      }
    })();
    return () => { alive = false; };
  }, [enabled]);
  return data;
}
