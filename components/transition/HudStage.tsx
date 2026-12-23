"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useTransitionPose } from "@/lib/useTransitionPose";

// Wraps the HUD. It sits in normal flow right after the transition spacer.
// While the transition plays it is held at the top of the viewport
// (translateY(scrollY - d)) and powers on via --hud-on; at the end the
// transform is cleared and it scrolls like any page content.
// --hud-on eases toward its scroll target instead of jumping to it, so a
// coarse wheel notch or a fast flick still reads as one continuous fade.
// Frame time is capped, so a dropped frame slows the fade instead of skipping it.
const SMOOTH_MS = 170;

export default function HudStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const anim = useRef({ cur: 0, target: 0, raf: 0, last: 0, instant: false });

  useEffect(() => {
    const a = anim.current;
    a.instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => cancelAnimationFrame(a.raf);
  }, []);

  const write = (v: number) => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--hud-on", v.toFixed(4));
    el.dataset.on = v >= 1 ? "1" : "0";
  };
  const step = (now: number) => {
    const a = anim.current;
    const dt = Math.min(20, now - a.last);
    a.last = now;
    a.cur += (a.target - a.cur) * (1 - Math.exp(-dt / SMOOTH_MS));
    if (Math.abs(a.target - a.cur) < 0.002) a.cur = a.target;
    write(a.cur);
    a.raf = a.cur === a.target ? 0 : requestAnimationFrame(step);
  };

  useTransitionPose((ps, st) => {
    const el = ref.current;
    if (!el) return;
    const shift = Math.min(0, st.s - st.d);
    el.style.transform = shift < 0 ? `translate3d(0, ${shift}px, 0)` : "";
    el.style.pointerEvents = st.p >= 0.98 ? "" : "none";
    const a = anim.current;
    a.target = ps.hud;
    if (a.instant) { a.cur = a.target; write(a.cur); }
    else if (!a.raf && a.cur !== a.target) {
      a.last = performance.now();
      a.raf = requestAnimationFrame(step);
    }
  });
  return (
    <div id="hud" ref={ref} className="hud-stage relative z-10" style={{ ["--hud-on" as string]: 0 }}>
      {children}
    </div>
  );
}
