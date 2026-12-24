"use client";

import { Html } from "@react-three/drei";
import { useCanvasPortal } from "./useCanvasPortal";
import { C_CYAN_DIM } from "@/lib/constants";

const LABEL_STYLE: React.CSSProperties = {
  fontFamily:    "var(--font-space-mono), monospace",
  fontSize:      "0.8rem",
  letterSpacing: "0.12em",
  color:         `rgb(var(--c-label))`,
  textTransform: "uppercase" as const,
  whiteSpace:    "nowrap",
  pointerEvents: "none",
  userSelect:    "none",
};

const LABELS = [
  { pos: [0,  3.6, 0] as [number,number,number], text: "47.6062°N", anchor: "center" },
  // Lower left, clear of the scroll cue.
  { pos: [-2.5, -3.05, 0] as [number,number,number], text: "122.3321°W", anchor: "center" },
  // Side labels overflow the viewport edge on phones, so they hide below 640px.
  { pos: [-3.8, 0, 0] as [number,number,number], text: "ALT: 52M",     anchor: "right", side: true },
  { pos: [ 3.8, 0, 0] as [number,number,number], text: "SEC: NOMINAL", anchor: "left",  side: true },
];

// Suppress unused-import warning; C_CYAN_DIM used for the base rgba
void C_CYAN_DIM;

// Splash only; the HUD shows the same readouts in ReactorReadouts. Side labels
// need >=1024px, the top one >=640px. The scroll cue docks at the bottom.
export function DataLabels() {
  const portal = useCanvasPortal();
  return (
    <>
      {LABELS.map((l) => (
        <Html key={l.text} position={l.pos} portal={portal} zIndexRange={[5, 0]} style={{ pointerEvents: "none" }}>
          <span
            className={"side" in l ? "hidden lg:block" : "hidden sm:block"}
            style={{ ...LABEL_STYLE, textAlign: l.anchor as "center" | "left" | "right" }}
          >
            {l.text}
          </span>
        </Html>
      ))}
    </>
  );
}
