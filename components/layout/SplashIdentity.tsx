"use client";

import { forwardRef } from "react";
import { useProfile } from "@/lib/profile";

// Operator name block on the splash. Plain text with no fade-in, so it reads
// from the very first frame (z-[60] sits above BootSequence's z-50).
//
// ≥640px: an OPERATOR_ID card styled like the HUD panels. Its left edge and top
// match the HUD left sidebar's first panel (12px, 64px), so the splash and the
// HUD line up. Phones: a compact readout at the bottom; the splash reactor is
// scaled down below 640px (lib/reactorCamera.ts) so the two don't touch.
// Position lives in globals.css (.splash-id).
const BRACKET = "hidden sm:block absolute w-3 h-3";

// Fixed in SplashLayer; SplashLayer flies it into the HUD's OPERATOR_ID panel.
const SplashIdentity = forwardRef<HTMLDivElement>(function SplashIdentity(_props, ref) {
  const me = useProfile();
  return (
    <div
      ref={ref}
      data-splash-card
      className="splash-id absolute z-[60] pointer-events-none select-none"
      style={{ transformOrigin: "top left", willChange: "transform, opacity" }}
    >
      <div
        data-identity-text
        className="sm:relative sm:px-4 sm:py-3 sm:bg-[rgba(14,4,7,0.82)] sm:border sm:border-[rgba(184,15,46,0.25)]"
      >
        <span aria-hidden className={`${BRACKET} top-[-1px] left-[-1px]`} style={{ borderTop: "2px solid rgb(var(--c-red))", borderLeft: "2px solid rgb(var(--c-red))" }} />
        <span aria-hidden className={`${BRACKET} bottom-[-1px] right-[-1px]`} style={{ borderBottom: "2px solid var(--accent, rgb(var(--c-purple)))", borderRight: "2px solid var(--accent, rgb(var(--c-purple)))", filter: "drop-shadow(0 0 5px var(--accent-lit, rgb(var(--c-purple-lit))))" }} />
        <p className="font-mono text-[0.8rem] tracking-[0.18em] text-[#c2a5ac] uppercase mb-2">
          // OPERATOR_ID
        </p>
        <h1
          className="font-ui font-semibold uppercase leading-[0.95] text-white tracking-[0.08em] text-[2.25rem] sm:text-[clamp(30px,3vw,44px)]"
          style={{ textShadow: "0 0 18px rgb(var(--c-red) / calc(0.35 * var(--glow))), 0 0 2px rgb(var(--c-white) / calc(0.4 * var(--glow)))" }}
        >
          <span className="sm:block">{me?.first ?? "Saachi"}</span> <span className="sm:block">{me?.last ?? "Surana"}</span>
        </h1>
        {/* Desktop lines are kept short so the card fits beside the reactor. */}
        <p className="font-mono text-[0.8rem] tracking-[0.08em] sm:text-[0.85rem] text-[#e3264a] uppercase mt-3">
          <span className="sm:hidden">{me?.phoneLines[0] ?? "CS & Data Science @ UW"}</span>
          <span className="hidden sm:inline">{me?.wideLines[0] ?? "CS & Data Science"}</span>
        </p>
        <p className="font-mono text-[0.8rem] sm:text-[0.85rem] tracking-[0.08em] text-[#b3a3a7] uppercase mt-1">
          <span className="sm:hidden">{me?.phoneLines[1] ?? "Seattle, WA"}</span>
          <span className="hidden sm:inline">{me?.wideLines[1] ?? "UW // Seattle, WA"}</span>
        </p>
      </div>
    </div>
  );
});

export default SplashIdentity;
