// Three HUD dials drawn from the tagline: cells, machines, markets. SVG + CSS
// only; decorative, the tagline carries the meaning.
const LINE = "#d6d0ff";
const Frame = ({ rev = false, children }: { rev?: boolean; children: React.ReactNode }) => (
  <svg viewBox="0 0 200 200" className="block w-full h-auto">
    <circle cx="100" cy="100" r="95" fill="#1a0202" stroke="#3820d8" strokeWidth="2" />
    <g className={`a-spin ${rev ? "a-spin-rev" : ""}`}>
      <circle cx="100" cy="100" r="86" fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="3" strokeDasharray="30 15" />
    </g>
    {children}
  </svg>
);

const gear = (cx: number, cy: number, r: number, teeth: number) => {
  const pts: string[] = [];
  for (let i = 0; i < teeth * 4; i++) {
    const a = ((i + 0.5) / (teeth * 4)) * Math.PI * 2;
    const rr = i % 4 < 2 ? r : r * 0.8;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(" ");
};

const BARS = [[58, 104, 28, 94, 140], [79, 88, 30, 78, 126], [100, 94, 20, 80, 122], [121, 70, 32, 60, 110], [142, 58, 26, 50, 92]];

export default function CuriosityDials() {
  return (
    <div aria-hidden className="grid grid-cols-3 gap-3 sm:gap-6">
      <Frame>
        <path d="M100 42c34-2 58 22 57 54-1 36-24 62-58 61-35-1-57-25-56-59 1-32 24-54 57-56z" fill="#3820d8" fillOpacity="0.35" stroke={LINE} strokeWidth="2.5" />
        <g className="a-drift">
          <circle cx="106" cy="98" r="21" fill="#3820d8" stroke={LINE} strokeWidth="2.5" />
          <circle cx="111" cy="94" r="7" fill="#fff" />
        </g>
        <ellipse cx="72" cy="80" rx="12" ry="6" transform="rotate(-35 72 80)" fill="none" stroke={LINE} strokeWidth="2.5" />
        <ellipse cx="128" cy="134" rx="12" ry="6" transform="rotate(-25 128 134)" fill="none" stroke={LINE} strokeWidth="2.5" />
        <circle cx="74" cy="122" r="4.5" fill={LINE} /><circle cx="88" cy="136" r="3" fill={LINE} /><circle cx="131" cy="72" r="4" fill={LINE} />
      </Frame>
      <Frame rev>
        <g className="a-gear">
          <polygon points={gear(84, 88, 40, 12)} fill="#3820d8" stroke={LINE} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="84" cy="88" r="13" fill="#1a0202" stroke={LINE} strokeWidth="2.5" />
        </g>
        <g className="a-gear a-gear-small">
          <polygon points={gear(132, 131, 25, 8)} fill="#740505" stroke={LINE} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="132" cy="131" r="7" fill="#1a0202" stroke={LINE} strokeWidth="2.5" />
        </g>
      </Frame>
      <Frame>
        {BARS.map(([x, y, h, top, bottom], i) => (
          <g key={x} stroke={LINE} strokeWidth="2.5">
            <line x1={x} x2={x} y1={top} y2={bottom} />
            <rect x={x - 7} y={y} width="14" height={h} fill={i === 2 ? "#740505" : "#3820d8"} />
          </g>
        ))}
      </Frame>
    </div>
  );
}
