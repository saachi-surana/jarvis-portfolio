"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { gearOutline } from "@/lib/arhanShapes";

// A machined ring gear: dark metal faces with hot edges. `inner` cuts the bore;
// `holes` drills lightening holes through the web.
export default function GearRing({ r, teeth, tooth, inner, depth = 0.16, holes = 0, edge }: {
  r: number; teeth: number; tooth: number; inner: number; depth?: number; holes?: number; edge: [number, number, number];
}) {
  const { solid, lines } = useMemo(() => {
    const shape = new THREE.Shape(gearOutline(r, teeth, tooth).map(([x, y]) => new THREE.Vector2(x, y)));
    const cut = (x: number, y: number, rad: number) => { const p = new THREE.Path(); p.absarc(x, y, rad, 0, Math.PI * 2, true); shape.holes.push(p); };
    cut(0, 0, inner);
    const mid = (inner + r - tooth) / 2;
    for (let i = 0; i < holes; i++) { const a = (i / holes) * Math.PI * 2; cut(Math.cos(a) * mid, Math.sin(a) * mid, (r - tooth - inner) * 0.27); }
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: holes ? 20 : 48 });
    g.translate(0, 0, -depth / 2);
    return { solid: g, lines: new THREE.EdgesGeometry(g, 24) };
  }, [r, teeth, tooth, inner, depth, holes]);
  return (
    <group>
      <mesh geometry={solid} raycast={() => null}>
        <meshStandardMaterial color="#5a0606" metalness={0.75} roughness={0.38} emissive="#740505" emissiveIntensity={0.35}
          polygonOffset polygonOffsetFactor={1} polygonOffsetUnits={1} />
      </mesh>
      <lineSegments geometry={lines} raycast={() => null}>
        <lineBasicMaterial color={new THREE.Color(...edge)} toneMapped={false} transparent opacity={0.85} />
      </lineSegments>
    </group>
  );
}
