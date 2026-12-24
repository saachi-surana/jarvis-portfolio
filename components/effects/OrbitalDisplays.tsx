"use client";

import OrbitalDisplayItem from "./OrbitalDisplayItem";
import type { OrbitalDisplay } from "./OrbitalDisplayItem";
import { useJarvisStore } from "@/lib/store";
import { useProfile, type Profile } from "@/lib/profile";
import { CATEGORY_LABELS, type ProjectCategory } from "@/lib/projects";

// The three dials double as project category filters for // ACTIVE_PROJECTS.
const CATEGORY: Record<string, ProjectCategory> = { neural: "ml", quantum: "systems", storage: "fullstack" };

const DISPLAYS: OrbitalDisplay[] = [
  {
    id: "neural", label: "NEURAL LINK", size: 82,
    ringColor: "rgb(var(--c-red))", centerColor: "rgb(var(--c-white))", glowColor: "rgb(var(--c-red) / calc(0.45 * var(--glow)))",
    duration: "2.8s", centerPulse: true, centerOpacity: 1,
  },
  {
    id: "quantum", label: "QUANTUM CORE", size: 90,
    ringColor: "var(--accent-lit, rgb(var(--c-purple-lit2)))", centerColor: "rgb(var(--c-white))", glow: 0.5, glowColor: "var(--accent-lit, rgb(var(--c-purple-lit4) / calc(0.95 * var(--glow))))",
    duration: "2.1s", centerPulse: false, centerOpacity: 1,
  },
  {
    id: "storage", label: "STORAGE ARRAY", size: 82,
    ringColor: "rgb(var(--c-red-dim))", centerColor: "rgb(var(--c-red-dim))", glowColor: "rgb(var(--c-red-dim) / calc(0.3 * var(--glow)))",
    duration: "4.5s", centerPulse: false, centerOpacity: 0.35,
  },
];

export default function OrbitalDisplays() {
  const me = useProfile();
  const labels = me?.categories ?? CATEGORY_LABELS;
  const filter = useJarvisStore((s) => s.projectFilter);
  const toggle = useJarvisStore((s) => s.toggleProjectFilter);
  return (
    <>
      <style>{`
        @keyframes orbital-spin     { from { transform: rotate(0deg); }   to { transform: rotate(360deg); } }
        @keyframes orbital-spin-rev { from { transform: rotate(0deg); }   to { transform: rotate(-360deg); } }
        @keyframes orbital-dot-pulse {
          0%, 100% { opacity: 0.4; transform: scale(0.7); }
          50%       { opacity: 1;   transform: scale(1.2); }
        }
      `}</style>

      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        gap: 4, padding: "10px 8px",
        borderTop:    "1px solid rgb(var(--c-red) / calc(0.25 * var(--glow)))",
        borderBottom: "1px solid rgb(var(--c-red) / calc(0.25 * var(--glow)))",
        background: "rgba(0,0,0,0.6)",
        position: "relative", flexShrink: 0,
      }}>
        <span aria-hidden style={{
          position: "absolute", top: -1, left: -1, width: 12, height: 12,
          borderTop: "2px solid rgb(var(--c-red))", borderLeft: "2px solid rgb(var(--c-red))", pointerEvents: "none",
        }} />
        <span aria-hidden style={{
          position: "absolute", bottom: -1, right: -1, width: 12, height: 12,
          borderBottom: "2px solid var(--accent, rgb(var(--c-purple)))", borderRight: "2px solid var(--accent, rgb(var(--c-purple)))", pointerEvents: "none", filter: "drop-shadow(0 0 6px var(--accent-lit, rgb(var(--c-purple-lit))))",
        }} />

        {DISPLAYS.map((d) => {
          const cat = (me?.dials ?? CATEGORY)[d.id as keyof Profile["dials"]];
          const on = filter === cat;
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => toggle(cat)}
              aria-pressed={on}
              aria-label={`Filter projects: ${labels[cat]}`}
              className="orbital-filter flex-1 min-w-0 bg-transparent border-0 p-1"
              style={{ opacity: filter && !on ? 0.45 : 1 }}
            >
              <OrbitalDisplayItem d={d} sub={labels[cat]} active={on} />
            </button>
          );
        })}
      </div>
    </>
  );
}
