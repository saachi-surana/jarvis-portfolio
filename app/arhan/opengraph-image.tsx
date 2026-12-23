import { ImageResponse } from "next/og";
import { ARHAN } from "@/lib/arhan";

export const alt = ARHAN.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const corner = { position: "absolute" as const, width: 70, height: 70 };
const INDIGO = "10px solid #3820d8";

// Share preview for /arhan: his name on his red, with the indigo brackets.
export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#000000", padding: 44 }}>
        <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", background: "#740505", padding: "0 84px" }}>
          <div style={{ ...corner, top: -10, left: -10, borderTop: INDIGO, borderLeft: INDIGO }} />
          <div style={{ ...corner, bottom: -10, right: -10, borderBottom: INDIGO, borderRight: INDIGO }} />
          <div style={{ fontSize: 142, color: "#ffffff", letterSpacing: -4, lineHeight: 1 }}>{ARHAN.name}</div>
          <div style={{ fontSize: 42, color: "#ffffff", marginTop: 34 }}>{`${ARHAN.school}, ${ARHAN.classOf}`}</div>
          <div style={{ fontSize: 34, color: "#f3dada", marginTop: 16, maxWidth: 900, lineHeight: 1.35 }}>{ARHAN.tagline}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
