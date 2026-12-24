"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { createGlowMaterial } from "./glowMaterial";
import { usePalette } from "./palette";
import { useCanvasPortal } from "./useCanvasPortal";
import * as THREE from "three";
import type { ReactorMode } from "@/lib/store";
import { MODE_INTENSITY_MULT, MODE_SPEED_MULT, CYAN_BORDER } from "@/lib/constants";

export type RingSpec = {
  radius: number; tube: number;
  speed: number; axis: [number,number,number]; tilt: [number,number,number];
  tubeSeg: number; sectionId: string; sectionLabel: string;
};

export interface RingProps extends RingSpec {
  mode: ReactorMode;
  index: number; // place in RINGS, picks its colors from the palette
  onHoverChange: (hovered: boolean, sectionId: string) => void;
  onRingClick:   (sectionId: string) => void;
  isHovered:     boolean;
  zoneAccent?:   string; // outer ring only — zone-based color tint
  diving?:       boolean; // red theme: the white rings turn red during the dive
  disableNav?:   boolean; // when true: hide hit area + hover label (splash mode)
}

// Colors live in palette.ts, one set per theme.
export const RINGS: RingSpec[] = [
  { radius: 2.80, tube: 0.010, speed:  0.12, axis: [0,   1,   0  ], tilt: [0,    0,    0   ], tubeSeg: 220, sectionId: "projects",       sectionLabel: "// ACTIVE_PROJECTS"  },
  { radius: 2.55, tube: 0.013, speed: -0.20, axis: [1,   0,   0  ], tilt: [0,    0,    0.3 ], tubeSeg: 200, sectionId: "github",          sectionLabel: "// GITHUB"           },
  { radius: 2.30, tube: 0.015, speed:  0.32, axis: [0.7, 1,   0  ], tilt: [0.5,  0,    0   ], tubeSeg: 190, sectionId: "about",           sectionLabel: "// ABOUT"            },
  { radius: 2.05, tube: 0.018, speed: -0.27, axis: [0,   0,   1  ], tilt: [0.2,  0.4,  0   ], tubeSeg: 170, sectionId: "skills",          sectionLabel: "// SKILLS"           },
  { radius: 1.80, tube: 0.020, speed:  0.50, axis: [1,   1,   0  ], tilt: [-0.3, 0,    0.5 ], tubeSeg: 160, sectionId: "contact",         sectionLabel: "// CONTACT"          },
  { radius: 1.50, tube: 0.022, speed: -0.65, axis: [1,   0,   0.7], tilt: [0,    0.6,  0   ], tubeSeg: 150, sectionId: "jarvis",          sectionLabel: "// JARVIS"           },
  { radius: 1.20, tube: 0.025, speed:  0.85, axis: [0,   1,   1  ], tilt: [0.4,  0,   -0.4 ], tubeSeg: 140, sectionId: "studysync",       sectionLabel: "// STUDYSYNC"        },
  { radius: 0.90, tube: 0.028, speed: -1.20, axis: [1,   1,   1  ], tilt: [0,    0,    0   ], tubeSeg: 120, sectionId: "notion-planner",  sectionLabel: "// NOTION-PLANNER"   },
  { radius: 0.60, tube: 0.032, speed:  1.60, axis: [0,   0,   1  ], tilt: [0.5,  0.3,  0   ], tubeSeg: 100, sectionId: "query",           sectionLabel: "// QUERY"            },
  { radius: 0.42, tube: 0.026, speed: -2.20, axis: [1,   0,   0  ], tilt: [0,    0.5,  0   ], tubeSeg:  80, sectionId: "snip",            sectionLabel: "// SNIP"             },
];

export function Ring({
  index, radius, tube, speed, axis, tilt, tubeSeg,
  sectionId, sectionLabel, mode, onHoverChange, onRingClick, isHovered, zoneAccent,
  disableNav = false, diving = false,
}: RingProps) {
  const palette  = usePalette();
  const { color, intensity, hot = false, halo: look } = palette.rings[index];
  const meshRef  = useRef<THREE.Mesh>(null!);
  const portal   = useCanvasPortal();
  const rotAxis  = useRef(new THREE.Vector3(...axis).normalize());
  const curColor = useRef(new THREE.Color(color));
  const curEI    = useRef(intensity);
  const halo     = useMemo(() => look ? createGlowMaterial(look.color, look.strength, look.falloff) : null, [look]);
  const haloTube = Math.min(0.2, 0.07 + radius * 0.06) * (look?.width ?? 1); // thinner near the core

  useFrame((_, delta) => {
    const baseColor = (mode !== "online" && palette.mode.ring[mode]) || (diving && hot && palette.dive.ring) || (zoneAccent ?? color);
    const targetColor = new THREE.Color(baseColor);
    curColor.current.lerp(targetColor, (hot ? 10 : 5) * delta);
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
      <torusGeometry args={[radius, tube * (hot ? 1 : palette.thick), 8, tubeSeg]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={intensity} toneMapped={false} />
      {halo && mode === "online" && !(diving && hot && palette.dive.ring) && (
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
            letterSpacing: "0.18em", color: "rgb(var(--c-red-dim))", textTransform: "uppercase",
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
