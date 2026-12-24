"use client";

import { useMemo } from "react";
import * as THREE from "three";
import type { ReactorMode } from "@/lib/store";
import { usePalette } from "./palette";

// Background haze behind the reactor. In the blue theme this comes from the
// bloom pass; deep red is too dim to bloom, so it is drawn directly. The
// falloff is fitted to brightness samples of the blue theme. It dips toward
// the center so red never mixes into the white core (that turned it pink).
const SIZE = 14; // world units; the outer ring sits at ~3.4

export function ReactorHaze({ mode }: { mode: ReactorMode }) {
  const mat = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color() } },
    vertexShader: /* glsl */ `
      varying vec2 vP;
      void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; varying vec2 vP;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main() {
        float r = length(vP);
        float a = 0.18 * exp(-max(0.0, r - 1.1) / 1.25);
        a *= mix(0.12, 1.0, smoothstep(0.5, 2.2, r));
        a *= 1.0 - smoothstep(5.0, 7.0, r);
        a *= 0.94 + 0.12 * hash(gl_FragCoord.xy); // dither: no visible bands
        gl_FragColor = vec4(uColor * a, 1.0);
      }`,
    transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false,
  }), []);
  const haze = usePalette().haze;
  if (!haze) return null;
  mat.uniforms.uColor.value.set(haze[mode]);
  return (
    <mesh material={mat} renderOrder={-1} raycast={() => null}>
      <planeGeometry args={[SIZE, SIZE]} />
    </mesh>
  );
}
