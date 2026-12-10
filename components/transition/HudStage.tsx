"use client";

import { useRef, type ReactNode } from "react";
import { useTransitionPose } from "@/lib/useTransitionPose";

// Wraps the HUD. It sits in normal flow right after the transition spacer.
// While the transition plays it is held at the top of the viewport
// (translateY(scrollY - d)) and powers on via --hud-on; at the end the
// transform is cleared and it scrolls like any page content.
export default function HudStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useTransitionPose((ps, st) => {
    const el = ref.current;
    if (!el) return;
    const shift = Math.min(0, st.s - st.d);
    el.style.transform = shift < 0 ? `translate3d(0, ${shift}px, 0)` : "";
    el.style.setProperty("--hud-on", ps.hud.toFixed(3));
    el.style.pointerEvents = st.p >= 0.98 ? "" : "none";
    el.dataset.on = ps.hud >= 1 ? "1" : "0";
  });
  return (
    <div id="hud" ref={ref} className="hud-stage relative z-10" style={{ ["--hud-on" as string]: 0 }}>
      {children}
    </div>
  );
}
