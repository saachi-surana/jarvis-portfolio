import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

// Share image used by the home page and every project page: the reactor mark on
// the left, text in the site's own fonts (assets/fonts, SIL Open Font License).
export const OG_SIZE = { width: 1200, height: 630 };
const font = (f: string) => readFile(path.join(process.cwd(), "assets/fonts", f));

const ring = (d: number, w: number, color: string, glow = 0) => ({
  position: "absolute" as const, width: d, height: d, borderRadius: "50%",
  border: `${w}px solid ${color}`, boxShadow: `0 0 ${glow}px ${color}`,
});

function Reactor() {
  return (
    <div style={{ position: "relative", width: 330, height: 330, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <div style={ring(320, 2, "#7d0a22")} />
      <div style={ring(270, 5, "#b80f2e", 26)} />
      <div style={ring(212, 4, "#8e2a80", 22)} />
      <div style={ring(156, 5, "#d1102f", 24)} />
      <div style={ring(96, 6, "#ffffff", 22)} />
      <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#ffffff", boxShadow: "0 0 30px #ffffff" }} />
    </div>
  );
}

export async function ogImage({ label, title, text }: { label: string; title: string; text: string }) {
  const [ui, mono] = await Promise.all([font("rajdhani-latin-600-normal.woff"), font("space-mono-latin-400-normal.woff")]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#000000", padding: "0 70px" }}>
        <Reactor />
        <div style={{ display: "flex", flexDirection: "column", flex: 1, marginLeft: 66 }}>
          <div style={{ fontFamily: "Mono", fontSize: 25, letterSpacing: 4, color: "#c2a5ac" }}>{label}</div>
          <div style={{ fontFamily: "Rajdhani", fontSize: title.length > 14 ? 84 : 110, color: "#ffffff", lineHeight: 0.95, marginTop: 20 }}>{title}</div>
          <div style={{ fontFamily: "Rajdhani", fontSize: 40, color: "#e9e0e2", lineHeight: 1.25, marginTop: 26 }}>{text}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "Rajdhani", data: ui, weight: 600 }, { name: "Mono", data: mono, weight: 400 }] },
  );
}
