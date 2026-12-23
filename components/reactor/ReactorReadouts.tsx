"use client";

import { useEffect, useRef } from "react";
import { hudLayout } from "@/lib/reactorCamera";

// HUD readouts floating around the dashed ring (coordinates, altitude,
// sector), drifting a few px with the reactor's cursor tilt. Each starts at its
// own angle and slides toward the nearest corner until it clears the ring, so
// it fits whatever shape the reactor box is.
const READOUTS = [
  { text: "47.6062°N",    angle: 62 },
  { text: "ALT: 52M",     angle: 162 },
  { text: "122.3321°W",   angle: 242 },
  { text: "SEC: NOMINAL", angle: 342 },
];
const GAP = 8;   // px between the ring and the text
const INSET = 8; // px from the edge of the reactor box

export default function ReactorReadouts() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const place = () => {
      const W = el.clientWidth, H = el.clientHeight;
      if (!W || !H) return;
      const r = hudLayout(el.getBoundingClientRect()).r + GAP;
      Array.from(el.children).forEach((node, i) => {
        const span = node as HTMLElement;
        const hw = span.offsetWidth / 2, hh = span.offsetHeight / 2;
        const start = READOUTS[i].angle, corner = Math.floor(start / 90) * 90 + 45;
        let x = 0, y = 0;
        for (let k = 0; k <= 20; k++) {
          const a = ((start + ((corner - start) * k) / 20) * Math.PI) / 180;
          const c = Math.cos(a), s = -Math.sin(a);
          x = Math.max(-W / 2 + INSET + hw, Math.min(W / 2 - INSET - hw, c * r + Math.sign(c) * hw));
          y = Math.max(-H / 2 + INSET + hh, Math.min(H / 2 - INSET - hh, s * r + Math.sign(s) * hh));
          // nearest point of the text box to the center must be outside the ring
          if (Math.hypot(Math.max(0, Math.abs(x) - hw), Math.max(0, Math.abs(y) - hh)) >= r - 1) break;
        }
        span.style.left = `${W / 2 + x - hw}px`;
        span.style.top = `${H / 2 + y - hh}px`;
      });
    };
    place();
    document.fonts?.ready.then(place);
    const ro = new ResizeObserver(place);
    ro.observe(el);
    const drift = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      el.style.transform = `translate(${(e.clientX / innerWidth - 0.5) * 8}px, ${(e.clientY / innerHeight - 0.5) * 8}px)`;
    };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still) window.addEventListener("pointermove", drift, { passive: true });
    return () => { ro.disconnect(); window.removeEventListener("pointermove", drift); };
  }, []);

  return (
    <div ref={box} aria-hidden className="absolute inset-0 pointer-events-none select-none transition-transform duration-500 ease-out">
      {READOUTS.map((r) => (
        <span key={r.text} className="absolute font-mono text-[0.8rem] leading-none tracking-[0.06em] uppercase whitespace-nowrap text-[#a35564]">
          {r.text}
        </span>
      ))}
    </div>
  );
}
