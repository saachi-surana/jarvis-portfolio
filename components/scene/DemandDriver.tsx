"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { scrollStore } from "@/lib/scrollProgress";

// Low-power mode (frameloop="demand"): draw a frame when scroll progress or the
// pointer changes, plus a slow 4 fps idle tick so the reactor isn't frozen.
export default function DemandDriver({ idleFps = 4 }: { idleFps?: number }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const unsub = scrollStore.subscribe(() => invalidate());
    const onMove = () => invalidate();
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onMove);
    const id = idleFps > 0 ? window.setInterval(() => invalidate(), 1000 / idleFps) : 0;
    invalidate();
    return () => {
      unsub();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onMove);
      if (id) window.clearInterval(id);
    };
  }, [invalidate, idleFps]);
  return null;
}
