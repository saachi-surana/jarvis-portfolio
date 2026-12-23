import * as THREE from "three";

// Energy core (Chunk 5): a plasma ball. Animated 3D value noise swirls bright
// filaments over a hot center; a fresnel rim keeps the silhouette crisp.
// Output is scaled by uIntensity (> 1), so it feeds the selective bloom.
const VERT = /* glsl */ `
varying vec3 vPos;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vPos = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const FRAG = /* glsl */ `
uniform float uTime;
uniform float uIntensity;
uniform vec3 uColor;
varying vec3 vPos;
varying vec3 vNormal;
varying vec3 vView;

float hash(vec3 p) { return fract(sin(dot(p, vec3(17.1, 113.7, 41.3))) * 43758.5453); }
float noise(vec3 p) {
  vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p *= 2.03; a *= 0.5; } return s; }

void main() {
  vec3 p = normalize(vPos) * 3.0;
  float t = uTime * 0.6;
  float n = fbm(p + vec3(t, -t * 0.7, t * 0.4));
  float filaments = smoothstep(0.45, 0.75, fbm(p * 1.7 - vec3(0.0, t, 0.0) + n));
  float facing = clamp(dot(vNormal, vView), 0.0, 1.0);
  float rim = pow(1.0 - facing, 2.5);
  vec3 hot = mix(uColor, vec3(1.0), 0.65 * smoothstep(0.3, 1.0, uColor.g));
  vec3 col = mix(uColor * 0.8, hot, facing * 0.8 + filaments * 0.6) + uColor * rim * 1.5;
  // uIntensity runs 2 to 25 (mode/hover/click); scaled so filaments stay
  // visible while the hottest parts still exceed 1 and bloom.
  gl_FragColor = vec4(col * (0.16 * uIntensity) * (0.7 + 0.5 * n), 1.0);
}`;

export function createCoreMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 8 },
      uColor: { value: new THREE.Color("#ffffff") },
    },
    toneMapped: false,
  });
}
