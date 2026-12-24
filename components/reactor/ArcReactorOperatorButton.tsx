"use client";

import { useProfile } from "@/lib/profile";

// "// OPERATOR" button under the HUD reactor; opens the operator overlay.
export default function ArcReactorOperatorButton({ onOpen }: { onOpen: () => void }) {
  const me = useProfile(); // his reactor is denser, so the label sits lower on a dark plate
  return (
    <button
      onClick={onOpen}
      className="absolute left-1/2 z-10 flex flex-col items-center gap-[3px] group"
      style={{ top: me ? "70%" : "58%", transform: "translateX(-50%)", background: me ? "rgb(var(--c-overlay) / calc(0.82 * var(--glow)))" : "var(--operator-plate, transparent)", border: "none", padding: "4px 10px" }}
      aria-label="View operator profile"
    >
      <span className="font-mono text-[0.8rem] tracking-[0.22em] uppercase select-none transition-colors duration-200 group-hover:text-[#e3264a]"
        style={{ color: "rgb(var(--c-label))", animation: "operatorPulse 3s ease-in-out infinite" }}>
        // OPERATOR
      </span>
      <span className="block w-3 h-px transition-colors duration-200 group-hover:bg-[#b80f2e]"
        style={{ background: "rgb(var(--c-red) / calc(0.25 * var(--glow)))" }} />
    </button>
  );
}
