"use client";

import { useCallback, useEffect } from "react";
import { GlitchTitle } from "@/components/effects/GlitchEffect";
import { useProfile } from "@/lib/profile";
import ThemeSwitch from "@/components/ui/ThemeSwitch";
import ContactButton from "./ContactButton";
import { scrollToTop } from "@/lib/scrollProgress";

export default function TopBar() {
  const me = useProfile();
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
      className="flex items-center justify-between gap-3 px-4 sm:px-6 bg-[#0e0407] shrink-0 overflow-hidden relative"
      style={{ borderBottom: "1px solid rgb(var(--c-red) / calc(0.25 * var(--glow)))", height: 52 }}
    >
        {/* Horizontal scan line sweeping left to right */}
        <div
          className="topbar-scan"
          aria-hidden
          style={{ position: "absolute", top: 0, left: "-4px", width: 4, height: "100%", background: "rgb(var(--c-red) / calc(0.15 * var(--glow)))", pointerEvents: "none", zIndex: 10 }}
        />

        <div className="flex items-center gap-4 sm:gap-6 relative z-0 min-w-0">
          {/* HOME — far left, very muted */}
          <button
            onClick={goHome}
            className="font-mono tracking-[0.06em] sm:tracking-[0.2em] uppercase text-[#b3a3a7] hover:text-[#e3264a] transition-colors duration-200 shrink-0"
            style={{ fontSize: "0.8rem", background: "transparent", border: "none", cursor: "pointer", padding: 0 }}
          >
            // HOME
          </button>

          <div className={`flex flex-col gap-[2px] ${me ? "" : "max-[349px]:hidden"}`}>
            <GlitchTitle
              text="J.A.R.V.I.S"
              className="font-display text-[0.95rem] tracking-[0.08em] sm:text-[1.05rem] sm:tracking-[0.2em] text-[#e3264a] uppercase leading-none"
            />
            <span
              className="font-mono uppercase hidden lg:block whitespace-nowrap"
              style={{ fontSize: "0.75rem", letterSpacing: "0.06em", color: "rgb(var(--c-label))", lineHeight: 1 }}
            >
              JUST A RATHER VERY INTELLIGENT SYSTEM
            </span>
          </div>
          <span className="font-mono text-[0.85rem] text-[#b3a3a7] tracking-[0.2em] uppercase hidden xl:inline whitespace-nowrap">
            // INTERFACE v7.3.1
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 relative z-0 shrink-0">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("jarvis:palette"))}
            className="hidden md:inline-flex items-center font-mono text-[0.85rem] tracking-[0.2em] uppercase text-[#b3a3a7] hover:text-[#e3264a] px-2 min-h-[32px] whitespace-nowrap"
            aria-label="Open command palette (Command K)"
          >
            // CMD <span className="ml-1 text-[#c2a5ac]">&#8984;K</span>
          </button>
          {!me && <ContactButton />}
          <span className="font-mono text-[0.85rem] text-[#b3a3a7] tracking-[0.2em] uppercase hidden xl:inline">
            // SYSTEM ONLINE
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#b80f2e] animate-pulse" />
            <span className="hidden sm:inline font-mono text-[0.85rem] text-[#e3264a] tracking-[0.2em] uppercase">
              ACTIVE
            </span>
          </span>
          {!me && <ThemeSwitch />}
        </div>
    </header>
  );
}
