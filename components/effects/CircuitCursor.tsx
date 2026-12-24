"use client";

import { useEffect, useRef } from "react";
import { CircuitField, type CursorField } from "@/lib/circuitField";
import { useProfile } from "@/lib/profile";
import { useTheme } from "@/lib/theme";
import { scrollStore } from "@/lib/scrollProgress";

// Full-screen overlay for the circuit field (lib/circuitField.ts). Strong on
// the splash, where traces run into the reactor; dimmed over the HUD and the
// project pages so text stays readable. Mouse: move and click. Touch: tap or
// drag. The loop only runs while something is lit. Off under reduced motion.
const SPLASH = 0.78;
const QUIET = 0.28;
const QUIET_DENSITY = 0.4; // share of traces that appear over content

interface Props {
  page?: "home" | "project";
  Field?: new (accent?: string, main?: string, head?: string) => CursorField; // /arhan grows molecules instead
}

export default function CircuitCursor({ page = "home", Field = CircuitField }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const own = useProfile()?.accent.trace;
  const blue = useTheme() === "blue";
  const trace = own ?? (blue ? "#1af0ff" : "#b8429f");
  const main = blue ? "#12b85a" : own ? undefined : "#ee1a3e";
  const head = blue || own ? undefined : "#fff1de"; // warm white in the red theme

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const field = new Field(trace, main, head);
    let raf = 0, w = 0, h = 0;
    const resize = () => {
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const onSplash = () => page === "home" && scrollStore.getState().p < 0.6;
    const frame = () => {
      const now = performance.now();
      const splash = onSplash();
      ctx.clearRect(0, 0, w, h);
      field.step(now, splash ? { x: w / 2, y: h / 2 } : null);
      field.draw(ctx, now, splash ? SPLASH : QUIET);
      raf = field.alive ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const onMove = (e: PointerEvent) => { field.move(e.clientX, e.clientY, performance.now(), onSplash() ? 1 : QUIET_DENSITY); wake(); };
    const onDown = (e: PointerEvent) => { field.pulse(e.clientX, e.clientY, performance.now()); wake(); };
    const onLeave = () => field.leave();

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onLeave);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onLeave);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [page, trace, main, head, Field]);

  return <canvas ref={ref} aria-hidden className="circuit-cursor" />;
}
