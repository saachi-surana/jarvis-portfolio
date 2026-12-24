"use client";

export interface OrbitalDisplay {
  id:            string;
  label:         string;
  size:          number;
  ringColor:     string;
  centerColor:   string;
  glowColor:     string;
  duration:      string;
  centerPulse:   boolean;
  centerOpacity: number;
  glow?:         number; // strength of the glow behind the dial (default 0.18)
}

export default function OrbitalDisplayItem({ d, sub, active = false }: { d: OrbitalDisplay; sub?: string; active?: boolean }) {
  const { size, ringColor, centerColor, glowColor, duration, centerPulse, centerOpacity, label } = d;
  const half  = size / 2;
  const rOuter = half - 2;
  const rSpin  = half - 6;
  const rInner = half - 16;
  const innerDur = `${parseFloat(duration) * 1.7}s`;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ width: size, height: size, position: "relative", flexShrink: 0 }}>

        {/* Static outer border */}
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ position: "absolute", inset: 0 }}>
          <circle cx={half} cy={half} r={rOuter} fill="none" stroke="rgb(var(--c-red) / calc(0.12 * var(--glow)))" strokeWidth="1" />
          <circle cx={half} cy={half} r={rOuter} fill="none" stroke={ringColor} strokeWidth="0.5" opacity="0.25" />
        </svg>

        {/* Rotating dashed ring */}
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}
          style={{ position: "absolute", inset: 0, animation: `orbital-spin ${duration} linear infinite`, filter: `drop-shadow(0 0 4px ${ringColor})${d.glow ? ` drop-shadow(0 0 10px ${ringColor})` : ""}` }}>
          <circle cx={half} cy={half} r={rSpin} fill="none" stroke={ringColor}
            strokeWidth="1.5" strokeDasharray="6 14" strokeLinecap="square" />
        </svg>

        {/* Counter-rotating inner tick ring */}
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}
          style={{ position: "absolute", inset: 0, animation: `orbital-spin-rev ${innerDur} linear infinite`, opacity: 0.5 }}>
          <circle cx={half} cy={half} r={rInner} fill="none" stroke={ringColor}
            strokeWidth="1" strokeDasharray="2 10" strokeLinecap="square" />
        </svg>

        {/* Center dot */}
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          width: 6, height: 6, borderRadius: "50%",
          background: centerColor, opacity: centerOpacity,
          boxShadow: `0 0 8px ${glowColor}, 0 0 16px ${glowColor}`,
          animation: centerPulse ? "orbital-dot-pulse 1.8s ease-in-out infinite" : undefined,
        }} />

        {/* Glow overlay */}
        <div style={{
          position: "absolute", inset: 0, borderRadius: "50%",
          background: `radial-gradient(ellipse at center, ${glowColor} 0%, transparent 65%)`,
          opacity: d.glow ?? 0.18, pointerEvents: "none",
        }} />
      </div>

      <span style={{
        fontFamily: "var(--font-space-mono), monospace", fontSize: "0.8rem",
        letterSpacing: "0.06em", color: active ? "rgb(var(--c-red-text))" : "rgb(var(--c-label))",
        textTransform: "uppercase", textAlign: "center", lineHeight: 1.25, userSelect: "none",
      }}>
        {label}
      </span>
      {sub && (
        <span style={{
          fontFamily: "var(--font-space-mono), monospace", fontSize: "0.8rem", letterSpacing: "0.04em",
          color: active ? "rgb(var(--c-white))" : "rgb(var(--c-second))", textTransform: "uppercase", whiteSpace: "nowrap",
          marginTop: -4, borderBottom: `1px solid ${active ? "rgb(var(--c-red))" : "transparent"}`,
        }}>
          {sub}
        </span>
      )}
    </div>
  );
}
