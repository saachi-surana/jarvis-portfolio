"use client";

// ─── Shared row sub-components for OperatorOverlay ───────────────────────────

export function OverlayDataRow({
  label, value, valueColor = "white",
}: {
  label: string; value: string; valueColor?: "white" | "cyan";
}) {
  return (
    <div className="flex justify-between items-baseline gap-3 py-[4px]">
      <span className="font-mono text-[0.8rem] tracking-[0.1em] text-[#b3a3a7] uppercase shrink-0">
        {label}
      </span>
      <span className={`font-ui font-semibold text-[1.15rem] text-right ${
        valueColor === "cyan" ? "text-[#e3264a]" : "text-white"
      }`}>
        {value}
      </span>
    </div>
  );
}

export function OverlayLinkRow({
  label, display, href, external = false,
}: {
  label: string; display: string; href: string; external?: boolean;
}) {
  return (
    <div
      className="flex justify-between items-baseline gap-3 py-[4px]"
      style={{ borderBottom: "1px solid rgb(var(--c-red) / calc(0.06 * var(--glow)))" }}
    >
      <span className="font-mono text-[0.8rem] tracking-[0.1em] text-[#b3a3a7] uppercase shrink-0">
        {label}
      </span>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="font-mono text-[0.9rem] tracking-[0.06em] text-[#e3264a] hover:text-white transition-colors duration-150 text-right"
        style={{ textDecoration: "underline", textDecorationColor: "rgb(var(--c-red) / calc(0.35 * var(--glow)))" }}
        onClick={(e) => e.stopPropagation()}
      >
        {display}
      </a>
    </div>
  );
}
