"use client";

import OrbitalDisplayItem from "./OrbitalDisplayItem";
import type { OrbitalDisplay } from "./OrbitalDisplayItem";
import { useJarvisStore } from "@/lib/store";
import { CATEGORY_LABELS, type ProjectCategory } from "@/lib/projects";

// The three dials double as project category filters for // ACTIVE_PROJECTS.
const CATEGORY: Record<string, ProjectCategory> = { neural: "ml", quantum: "systems", storage: "fullstack" };

const DISPLAYS: OrbitalDisplay[] = [
  {
    id: "neural", label: "NEURAL LINK", size: 82,
    ringColor: "#00e5ff", centerColor: "#ffffff", glowColor: "rgba(0,229,255,0.45)",
    duration: "2.8s", centerPulse: true, centerOpacity: 1,
  },
  {
    id: "quantum", label: "QUANTUM CORE", size: 90,
    ringColor: "#c084fc", centerColor: "#ffffff", glowColor: "rgba(192,132,252,0.5)",
    duration: "2.1s", centerPulse: false, centerOpacity: 1,
  },
  {
    id: "storage", label: "STORAGE ARRAY", size: 82,
    ringColor: "#00b8cc", centerColor: "#00b8cc", glowColor: "rgba(0,184,204,0.3)",
    duration: "4.5s", centerPulse: false, centerOpacity: 0.35,
  },
];

export default function OrbitalDisplays() {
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
        borderTop:    "1px solid rgba(0,229,255,0.25)",
        borderBottom: "1px solid rgba(0,229,255,0.25)",
        background: "rgba(0,0,0,0.6)",
        position: "relative", flexShrink: 0,
      }}>
        <span aria-hidden style={{
          position: "absolute", top: -1, left: -1, width: 12, height: 12,
          borderTop: "2px solid #00e5ff", borderLeft: "2px solid #00e5ff", pointerEvents: "none",
        }} />
        <span aria-hidden style={{
          position: "absolute", bottom: -1, right: -1, width: 12, height: 12,
          borderBottom: "2px solid #c084fc", borderRight: "2px solid #c084fc", pointerEvents: "none",
        }} />

        {DISPLAYS.map((d) => {
          const cat = CATEGORY[d.id];
          const on = filter === cat;
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => toggle(cat)}
              aria-pressed={on}
              aria-label={`Filter projects: ${CATEGORY_LABELS[cat]}`}
              className="orbital-filter flex-1 min-w-0 bg-transparent border-0 p-1"
              style={{ opacity: filter && !on ? 0.45 : 1 }}
            >
              <OrbitalDisplayItem d={d} sub={CATEGORY_LABELS[cat]} active={on} />
            </button>
          );
        })}
      </div>
    </>
  );
}
