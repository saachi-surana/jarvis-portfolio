"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { createGlowMaterial } from "./glowMaterial";
import { useCanvasPortal } from "./useCanvasPortal";
import * as THREE from "three";
import type { ReactorMode } from "@/lib/store";
import { MODE_COLORS, MODE_INTENSITY_MULT, MODE_SPEED_MULT, CYAN_BORDER } from "@/lib/constants";

export type RingSpec = {
  radius: number; tube: number; color: string; intensity: number;
  speed: number; axis: [number,number,number]; tilt: [number,number,number];
  tubeSeg: number; sectionId: string; sectionLabel: string;
};

export interface RingProps extends RingSpec {
  mode: ReactorMode;
  onHoverChange: (hovered: boolean, sectionId: string) => void;
  onRingClick:   (sectionId: string) => void;
  isHovered:     boolean;
  zoneAccent?:   string; // outer ring only — zone-based color tint
  diving?:       boolean; // the white ring turns red during the dive
  disableNav?:   boolean; // when true: hide hit area + hover label (splash mode)
}

const PURPLES = new Set(["#8e2a80", "#6e2163"]);

export const RINGS: RingSpec[] = [
  { radius: 2.80, tube: 0.010, color: "#a80c28", intensity: 2.5, speed:  0.12, axis: [0,   1,   0  ], tilt: [0,    0,    0   ], tubeSeg: 220, sectionId: "projects",       sectionLabel: "// ACTIVE_PROJECTS"  },
  { radius: 2.55, tube: 0.013, color: "#980b25", intensity: 2.4, speed: -0.20, axis: [1,   0,   0  ], tilt: [0,    0,    0.3 ], tubeSeg: 200, sectionId: "github",          sectionLabel: "// GITHUB"           },
  { radius: 2.30, tube: 0.015, color: "#8e2a80", intensity: 1.35, speed:  0.32, axis: [0.7, 1,   0  ], tilt: [0.5,  0,    0   ], tubeSeg: 190, sectionId: "about",           sectionLabel: "// ABOUT"            },
  { radius: 2.05, tube: 0.018, color: "#a80c28", intensity: 2.5, speed: -0.27, axis: [0,   0,   1  ], tilt: [0.2,  0.4,  0   ], tubeSeg: 170, sectionId: "skills",          sectionLabel: "// SKILLS"           },
  { radius: 1.80, tube: 0.020, color: "#6e2163", intensity: 1.5, speed:  0.50, axis: [1,   1,   0  ], tilt: [-0.3, 0,    0.5 ], tubeSeg: 160, sectionId: "contact",         sectionLabel: "// CONTACT"          },
  { radius: 1.50, tube: 0.022, color: "#c40d2c", intensity: 2.5, speed: -0.65, axis: [1,   0,   0.7], tilt: [0,    0.6,  0   ], tubeSeg: 150, sectionId: "jarvis",          sectionLabel: "// JARVIS"           },
  { radius: 1.20, tube: 0.025, color: "#d1102f", intensity: 3.0, speed:  0.85, axis: [0,   1,   1  ], tilt: [0.4,  0,   -0.4 ], tubeSeg: 140, sectionId: "studysync",       sectionLabel: "// STUDYSYNC"        },
  { radius: 0.90, tube: 0.028, color: "#d0081a", intensity: 2.8, speed: -1.20, axis: [1,   1,   1  ], tilt: [0,    0,    0   ], tubeSeg: 120, sectionId: "notion-planner",  sectionLabel: "// NOTION-PLANNER"   },
  { radius: 0.60, tube: 0.032, color: "#d00010", intensity: 2.2, speed:  1.60, axis: [0,   0,   1  ], tilt: [0.5,  0.3,  0   ], tubeSeg: 100, sectionId: "query",           sectionLabel: "// QUERY"            },
  { radius: 0.42, tube: 0.026, color: "#ffffff", intensity: 2.2, speed: -2.20, axis: [1,   0,   0  ], tilt: [0,    0.5,  0   ], tubeSeg:  80, sectionId: "snip",            sectionLabel: "// SNIP"             },
];

export function Ring({
  radius, tube, color, intensity, speed, axis, tilt, tubeSeg,
  sectionId, sectionLabel, mode, onHoverChange, onRingClick, isHovered, zoneAccent,
  disableNav = false, diving = false,
}: RingProps) {
  const meshRef  = useRef<THREE.Mesh>(null!);
  const portal   = useCanvasPortal();
  const rotAxis  = useRef(new THREE.Vector3(...axis).normalize());
  const curColor = useRef(new THREE.Color(color));
  const curEI    = useRef(intensity);
  // Dark red and raspberry are too dim for the bloom pass, so rings carry their
  // own soft glow. Not the innermost (white, blooms by itself) or the three
  // outer red ones (thin clean lines, as in the cyan version).
  const halo     = useMemo(() => (
    color === "#ffffff" ? null
      : radius > 2 && !PURPLES.has(color) ? null
      : PURPLES.has(color) ? createGlowMaterial("#a02c8c", 0.45, 4)
      : createGlowMaterial("#d00a1e", 0.4, 6)
  ), [color, radius]);
  const haloTube = Math.min(0.2, 0.07 + radius * 0.06); // thinner near the core

  useFrame((_, delta) => {
    const baseColor = MODE_COLORS[mode] || (diving && color === "#ffffff" ? "#e00a10" : zoneAccent ?? color);
    const targetColor = new THREE.Color(baseColor);
    curColor.current.lerp(targetColor, (color === "#ffffff" ? 10 : 5) * delta);
    const mat = meshRef.current.material as THREE.MeshStandardMaterial;
    mat.color.copy(curColor.current);
    mat.emissive.copy(curColor.current);
    const targetEI = intensity * MODE_INTENSITY_MULT[mode] * (isHovered ? 1.6 : 1.0);
    curEI.current += (targetEI - curEI.current) * 5 * delta;
    mat.emissiveIntensity = curEI.current;
    meshRef.current.rotateOnAxis(rotAxis.current, speed * MODE_SPEED_MULT[mode] * delta);
  });

  return (
    <mesh ref={meshRef} rotation={tilt}>
      <torusGeometry args={[radius, tube, 8, tubeSeg]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={intensity} toneMapped={false} />
      {halo && mode === "online" && (
        <mesh material={halo}>
          <torusGeometry args={[radius, haloTube, 14, tubeSeg]} />
        </mesh>
      )}
      {!disableNav && (
        <mesh
          onPointerOver={(e) => { e.stopPropagation(); onHoverChange(true, sectionId); }}
          onPointerOut={(e)  => { e.stopPropagation(); onHoverChange(false, sectionId); }}
          onClick={(e)       => { e.stopPropagation(); onRingClick(sectionId); }}
        >
          <torusGeometry args={[radius, 0.12, 6, tubeSeg]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
      {isHovered && (
        <Html position={[radius + 0.2, 0, 0]} portal={portal} zIndexRange={[5, 0]} style={{ pointerEvents: "none", whiteSpace: "nowrap" }}>
          <span style={{
            fontFamily: "var(--font-space-mono), monospace", fontSize: "0.85rem",
            letterSpacing: "0.18em", color: "#7d0a22", textTransform: "uppercase",
            background: "rgba(0,0,0,0.75)", padding: "2px 6px",
            border: `1px solid ${CYAN_BORDER}`, userSelect: "none",
          }}>
            {sectionLabel}
          </span>
        </Html>
      )}
    </mesh>
  );
}
