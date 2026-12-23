import * as THREE from "three";

// Soft additive glow for colors too dark to trigger the bloom pass (deep red,
// dark raspberry). Brightest where the surface faces the camera and fading
// smoothly to nothing at the silhouette, so there are no visible edges.
export function createGlowMaterial(color: string, strength: number, falloff = 2.2): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(color) }, uStrength: { value: strength }, uFalloff: { value: falloff } },
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; uniform float uStrength; uniform float uFalloff;
      varying vec3 vN; varying vec3 vV;
      void main() {
        float f = pow(clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0), uFalloff);
        gl_FragColor = vec4(uColor * f * uStrength, 1.0);
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
  });
}
