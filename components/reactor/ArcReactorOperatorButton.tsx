"use client";

// "// OPERATOR" button under the HUD reactor; opens the operator overlay.
export default function ArcReactorOperatorButton({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="absolute left-1/2 z-10 flex flex-col items-center gap-[3px] group"
      style={{ top: "58%", transform: "translateX(-50%)", background: "transparent", border: "none", padding: "4px 10px" }}
      aria-label="View operator profile"
    >
      <span className="font-mono text-[0.55rem] tracking-[0.22em] uppercase select-none transition-colors duration-200 group-hover:text-[#00e5ff]"
        style={{ color: "rgba(0,229,255,0.35)", animation: "operatorPulse 3s ease-in-out infinite" }}>
        // OPERATOR
      </span>
      <span className="block w-3 h-px transition-colors duration-200 group-hover:bg-[#00e5ff]"
        style={{ background: "rgba(0,229,255,0.25)" }} />
    </button>
  );
}
