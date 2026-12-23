import { gearOutline } from "@/lib/arhanShapes";

const pts = (r: number, n: number, d: number, cx = 0, cy = 0) => gearOutline(r, n, d).map(([x, y]) => `${(x + cx).toFixed(1)},${(y + cy).toFixed(1)}`).join(" ");
const PINIONS = [0.62, 2.55, 4.4].map((a) => [Math.cos(a) * 264, -Math.sin(a) * 264]);

// Drawn version of the reactor: shows before the 3D one loads, and stays when
// a browser has no WebGL.
export default function ReactorDrawing() {
  return (
    <svg aria-hidden viewBox="-310 -310 620 620" className="a-drawing" fill="none">
      <g className="a-spin"><polygon points={pts(220, 60, 5.5)} fill="#1a0202" stroke="#c01018" strokeWidth="2" /><circle r="198" fill="#000" stroke="#c01018" strokeWidth="2" /></g>
      {PINIONS.map(([x, y]) => <polygon key={x} points={pts(44, 12, 5.5, x, y)} fill="#1a0202" stroke="#6a50ff" strokeWidth="2" />)}
      <ellipse rx="186" ry="80" stroke="#c01018" strokeWidth="2" transform="rotate(-24)" />
      <ellipse rx="172" ry="104" stroke="#6a50ff" strokeWidth="2.5" transform="rotate(38)" />
      <ellipse rx="138" ry="60" stroke="#c01018" strokeWidth="2.5" transform="rotate(80)" />
      <polygon points={pts(42, 14, 4.5)} stroke="#6a50ff" strokeWidth="2" />
      <circle r="17" fill="#fff" />
    </svg>
  );
}
