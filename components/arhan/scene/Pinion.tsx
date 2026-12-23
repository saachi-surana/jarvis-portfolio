"use client";

import { forwardRef, useState } from "react";
import { Html } from "@react-three/drei";
import type * as THREE from "three";
import { useCanvasPortal } from "@/components/reactor/useCanvasPortal";
import GearRing from "./GearRing";

// A small gear on the rim. In the HUD it is a button, like the main site's rings.
const Pinion = forwardRef<THREE.Group, {
  x: number; y: number; label: string; nav: boolean; edge: [number, number, number]; onClick: () => void;
}>(function Pinion({ x, y, label, nav, edge, onClick }, ref) {
  const [hover, setHover] = useState(false);
  const portal = useCanvasPortal();
  return (
    <group position={[x, y, 0]} scale={hover && nav ? 1.12 : 1}>
      <group ref={ref}><GearRing r={0.44} teeth={12} tooth={0.055} inner={0.12} holes={5} edge={edge} /></group>
      {nav && (
        <mesh onPointerOver={(e) => { e.stopPropagation(); setHover(true); }} onPointerOut={() => setHover(false)}
          onClick={(e) => { e.stopPropagation(); onClick(); }}>
          <circleGeometry args={[0.6, 20]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
      {nav && hover && (
        <Html center position={[0, -0.8, 0]} portal={portal} zIndexRange={[5, 0]} style={{ pointerEvents: "none", whiteSpace: "nowrap" }}>
          <span className="font-mono text-[0.85rem] tracking-[0.18em] uppercase text-[#d6d0ff] bg-black/75 px-1.5 py-0.5 border border-[#3820d8]">{label}</span>
        </Html>
      )}
    </group>
  );
});
export default Pinion;
