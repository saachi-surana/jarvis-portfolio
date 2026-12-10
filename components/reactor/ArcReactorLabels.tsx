"use client";

import { Html } from "@react-three/drei";
import { useCanvasPortal } from "./useCanvasPortal";
import { C_CYAN_DIM } from "@/lib/constants";

const LABEL_STYLE: React.CSSProperties = {
  fontFamily:    "'Space Mono', monospace",
  fontSize:      "0.6rem",
  letterSpacing: "0.18em",
  color:         `rgba(0,184,204,0.75)`,
  textTransform: "uppercase" as const,
  whiteSpace:    "nowrap",
  pointerEvents: "none",
  userSelect:    "none",
};

const LABELS = [
  { pos: [0,  3.6, 0] as [number,number,number], text: "47.6062°N",    anchor: "center" },
  { pos: [0, -3.6, 0] as [number,number,number], text: "122.3321°W",   anchor: "center" },
  // Side labels overflow the viewport edge on phones, so they hide below 640px.
  { pos: [-3.8, 0, 0] as [number,number,number], text: "ALT: 52M",     anchor: "right", side: true },
  { pos: [ 3.8, 0, 0] as [number,number,number], text: "SEC: NOMINAL", anchor: "left",  side: true },
];

// Suppress unused-import warning; C_CYAN_DIM used for the base rgba
void C_CYAN_DIM;

// Below 640px the side labels always hide (they overflow the viewport). On the
// full-screen splash the top/bottom coordinates hide too, so they don't clip
// at the screen edge or collide with the name block.
export function DataLabels({ hideAllOnMobile = false }: { hideAllOnMobile?: boolean }) {
  const portal = useCanvasPortal();
  return (
    <>
      {LABELS.map((l) => (
        <Html key={l.text} position={l.pos} portal={portal} zIndexRange={[5, 0]} style={{ pointerEvents: "none" }}>
          <span
            className={"side" in l ? "hidden lg:block" : hideAllOnMobile ? "hidden sm:block" : "block"}
            style={{ ...LABEL_STYLE, textAlign: l.anchor as "center" | "left" | "right" }}
          >
            {l.text}
          </span>
        </Html>
      ))}
    </>
  );
}
