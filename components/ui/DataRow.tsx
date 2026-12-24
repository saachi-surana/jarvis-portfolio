"use client";

interface DataRowProps {
  label: string;
  value: string;
  valueColor?: "white" | "cyan" | "muted";
}

export default function DataRow({ label, value, valueColor = "white" }: DataRowProps) {
  const valueClass =
    valueColor === "cyan"
      ? "text-[#e3264a]"
      : valueColor === "muted"
      ? "text-[#b3a3a7]"
      : "text-white";

  return (
    <div className="flex justify-between items-baseline gap-3 py-[3px]">
      <span className="font-mono text-[0.85rem] tracking-[0.1em] text-[#c2a5ac] uppercase shrink-0">
        {label}
      </span>
      <span className={`font-ui font-semibold text-[1.2rem] text-right ${valueClass}`}
        style={{ textShadow: valueColor === "white" ? "0 0 8px rgb(var(--c-white) / calc(0.08 * var(--glow)))" : undefined }}
      >
        {value}
      </span>
    </div>
  );
}
