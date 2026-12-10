"use client";

import { useCallback, useEffect } from "react";
import { GlitchTitle } from "@/components/effects/GlitchEffect";
import ContactButton from "./ContactButton";
import { scrollToTop } from "@/lib/scrollProgress";

export default function TopBar() {
  // Single-page architecture: the splash and HUD are stacked sections on the
  // same URL. "// HOME" / Escape scroll back up to the splash — no routing.
  const goHome = useCallback(() => {
    scrollToTop();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") goHome(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goHome]);

  return (
    <header
      className="flex items-center justify-between gap-3 px-4 sm:px-6 bg-[#070d0d] shrink-0 overflow-hidden relative"
      style={{ borderBottom: "1px solid rgba(0,229,255,0.25)", height: 52 }}
    >
        {/* Horizontal scan line sweeping left to right */}
        <div
          className="topbar-scan"
          aria-hidden
          style={{ position: "absolute", top: 0, left: "-4px", width: 4, height: "100%", background: "rgba(0,229,255,0.15)", pointerEvents: "none", zIndex: 10 }}
        />

        <div className="flex items-center gap-4 sm:gap-6 relative z-0 min-w-0">
          {/* HOME — far left, very muted */}
          <button
            onClick={goHome}
            className="font-mono tracking-[0.2em] uppercase text-[#2d3748] hover:text-[#475569] transition-colors duration-200 shrink-0"
            style={{ fontSize: "0.55rem", background: "transparent", border: "none", cursor: "pointer", padding: 0 }}
          >
            // HOME
          </button>

          <div className="flex flex-col gap-[2px]">
            <GlitchTitle
              text="J.A.R.V.I.S"
              className="font-display text-xs tracking-[0.2em] text-[#00e5ff] uppercase leading-none"
            />
            <span
              className="font-mono uppercase hidden md:block whitespace-nowrap"
              style={{ fontSize: "0.5rem", letterSpacing: "0.3em", color: "rgba(0,229,255,0.4)", lineHeight: 1 }}
            >
              JUST A RATHER VERY INTELLIGENT SYSTEM
            </span>
          </div>
          <span className="font-mono text-[0.65rem] text-[#475569] tracking-[0.2em] uppercase hidden lg:inline whitespace-nowrap">
            // INTERFACE v7.3.1
          </span>
        </div>

        <div className="flex items-center gap-4 relative z-0 shrink-0">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("jarvis:palette"))}
            className="hidden md:inline-flex items-center font-mono text-[0.65rem] tracking-[0.2em] uppercase text-[#94a3b8] hover:text-[#00e5ff] px-2 min-h-[32px] whitespace-nowrap"
            aria-label="Open command palette (Command K)"
          >
            // CMD <span className="ml-1 text-[#00b8cc]">&#8984;K</span>
          </button>
          <ContactButton />
          <span className="font-mono text-[0.65rem] text-[#475569] tracking-[0.2em] uppercase hidden lg:inline">
            // SYSTEM ONLINE
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff] animate-pulse" />
            <span className="font-mono text-[0.65rem] text-[#00e5ff] tracking-[0.2em] uppercase">
              ACTIVE
            </span>
          </span>
        </div>
    </header>
  );
}
