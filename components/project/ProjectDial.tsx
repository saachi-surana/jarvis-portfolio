// Decorative HUD dial for project pages: counter-rotating rings (CSS spin from
// globals.css) around the project's number in the registry.
const RINGS = [
  { r: 188, w: 9,  dash: "26 14", dur: "90s", o: 0.35 },
  { r: 166, w: 1,  dash: "",      dur: "",    o: 0.5 },
  { r: 150, w: 2,  dash: "90 40", dur: "34s", o: 0.9, rev: true },
  { r: 128, w: 5,  dash: "3 9",   dur: "60s", o: 0.7, purple: true },
  { r: 106, w: 2,  dash: "160 60", dur: "22s", o: 0.8, purple: true },
  { r: 92,  w: 1,  dash: "",      dur: "",    o: 0.35 },
];

export default function ProjectDial({ id, total }: { id: string; total: number }) {
  return (
    <div aria-hidden className="relative aspect-square w-full">
      <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full" style={{ filter: "drop-shadow(0 0 6px rgb(var(--c-red) / calc(0.45 * var(--glow))))" }}>
        {RINGS.map((k) => (
          <circle key={k.r} cx="200" cy="200" r={k.r} fill="none" strokeWidth={k.w} opacity={k.o}
            stroke={k.purple ? "rgb(var(--c-purple))" : "rgb(var(--c-red))"} strokeDasharray={k.dash || undefined}
            className={k.dur ? "dial-ring" : undefined}
            style={k.dur ? { animationDuration: k.dur, animationDirection: k.rev ? "reverse" : "normal" } : undefined} />
        ))}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center font-mono text-[#e3264a]">
        <span className="text-[clamp(2.5rem,5vw,4.5rem)] leading-none tabular-nums" style={{ textShadow: "0 0 18px rgb(var(--c-red) / calc(0.5 * var(--glow)))" }}>{id}</span>
        <span className="mt-2 text-[0.9rem] tracking-[0.2em] text-[#b3a3a7]">OF {String(total).padStart(2, "0")}</span>
      </div>
    </div>
  );
}
