import { GEARS } from "@/lib/arhanShapes";
import { JET_HEADING } from "@/lib/arhanJet";

const nose = `vec3(${Math.cos(JET_HEADING).toFixed(4)}, ${Math.sin(JET_HEADING).toFixed(4)}, 0.0)`;
const g = GEARS.map((x) => `vec2(${x.x.toFixed(3)}, ${x.y.toFixed(3)})`);

// Morphs each particle from one shape to the next. Particles leave at
// different times and swirl on the way, so the cloud dissolves and re-forms.
export const CLOUD_VERT = /* glsl */ `
  attribute vec4 aFrom; attribute vec4 aTo; attribute vec4 aSeed;
  uniform float uMix, uTime, uKindFrom, uKindTo, uSize, uBurst, uSwell;
  uniform vec3 uPointer, uBurstAt;
  varying float vTint, vGlow;

  vec2 turn(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }

  // Living versions of the shapes: 0 cell breathes, 1 gears mesh, 2 candles tick, 3 jet rocks, 5 heart beats.
  vec3 alive(vec4 q, float kind) {
    vec3 p = q.xyz;
    if (kind < 0.5) {
      p *= 1.0 + 0.02 * sin(uTime * 1.1); // breathes evenly, stays round
      p.xz = turn(p.xz, uTime * 0.12);
    } else if (kind < 1.5) {
      vec2 c = q.w < 0.5 ? ${g[0]} : ${g[1]};
      p.xy = c + turn(p.xy - c, q.w < 0.5 ? uTime * 0.35 : -uTime * 0.56 + 0.12);
    } else if (kind < 2.5) {
      if (p.y > -1.44) p.y += 0.07 * sin(uTime * 1.3 + floor((p.x + 1.66) / 0.415) * 1.7);
    } else if (kind < 3.5) {
      if (q.w > 1.5) { // exhaust streams off the engines
        float f = fract(uTime * 0.9 + aSeed.y); f *= f;
        p += (-${nose} + (aSeed.zwx - 0.5) * 0.16) * f * 0.85;
      }
      float a = 0.2 * sin(uTime * 0.7); // rocks gently around its nose
      p = p * cos(a) + cross(${nose}, p) * sin(a) + ${nose} * dot(${nose}, p) * (1.0 - cos(a));
    } else if (kind > 4.5 && kind < 5.5) {
      p *= 1.0 + 0.05 * pow(max(0.0, sin(uTime * 2.2)), 8.0);
    }
    return p;
  }

  void main() {
    float m = smoothstep(aSeed.x * 0.4, 0.6 + aSeed.x * 0.4, uMix);
    vec3 p = mix(alive(aFrom, uKindFrom), alive(aTo, uKindTo), m);
    float jet = mix(1.0 - step(0.5, abs(uKindFrom - 3.0)), 1.0 - step(0.5, abs(uKindTo - 3.0)), m); // finer and brighter
    float loose = sin(m * 3.14159);
    p += (aSeed.yzw - 0.5) * loose * 2.4;
    p.xy = turn(p.xy, loose * (aSeed.y - 0.2) * 1.4);
    p += 0.018 * (1.0 - 0.8 * jet) * sin(uTime * (0.6 + aSeed.y) + aSeed.zwx * 40.0);
    // A few strays drift around the shape.
    p *= 1.0 + step(0.93, aSeed.w) * (0.25 + 0.6 * aSeed.z) * uSwell * (1.0 - jet);

    vec4 w = modelMatrix * vec4(p, 1.0);
    vec2 d = w.xy - uPointer.xy;
    // The cursor and clicks only light molecules up. They never move them.
    float near = max(0.0, 1.0 - length(d) / (1.9 * uSwell + 0.3)) * uPointer.z;
    vec2 e = w.xy - uBurstAt.xy; float r = length(e);
    float wave = exp(-pow((r - uBurst * 5.0) * 2.0, 2.0)) * max(0.0, 1.0 - uBurst);

    vec4 mv = viewMatrix * w;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = min(uSize, uSize * (0.55 + aSeed.z * 0.9) * (1.0 - 0.1 * jet) * (1.0 + 0.3 * near + 0.3 * wave) / max(0.5, -mv.z)); // capped for the dive
    vTint = min(1.0, mix(aFrom.w, aTo.w, m));
    vGlow = (0.5 + 0.5 * sin(uTime * (0.8 + aSeed.y * 2.0) + aSeed.x * 60.0)) * 0.5 + 0.6 + near + wave * 1.5 + 0.55 * jet;
  }`;

export const CLOUD_FRAG = /* glsl */ `
  varying float vTint, vGlow;
  uniform float uAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.05, d);
    vec3 red = vec3(1.0, 0.008, 0.02), indigo = vec3(0.42, 0.3, 1.0);
    vec3 c = mix(red, indigo * 0.62, vTint) * vGlow + mix(vec3(0.5, 0.02, 0.03), vec3(0.22, 0.2, 0.32), vTint) * smoothstep(0.2, 0.0, d) * vGlow;
    gl_FragColor = vec4(c * a * uAlpha, 1.0);
  }`;
