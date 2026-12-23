"use client";

interface DataRowProps {
  label: string;
  value: string;
  valueColor?: "white" | "cyan" | "muted";
}

export default function DataRow({ label, value, valueColor = "white" }: DataRowProps) {
  const valueClass =
    valueColor === "cyan"
      ? "text-[#00e5ff]"
      : valueColor === "muted"
      ? "text-[#94a3b8]"
      : "text-white";

  return (
    <div className="flex justify-between items-baseline gap-3 py-[3px]">
      <span className="font-mono text-[0.85rem] tracking-[0.1em] text-[#00b8cc] uppercase shrink-0">
        {label}
      </span>
      <span className={`font-ui font-semibold text-[1.2rem] text-right ${valueClass}`}
        style={{ textShadow: valueColor === "white" ? "0 0 8px rgba(255,255,255,0.08)" : undefined }}
      >
        {value}
      </span>
    </div>
  );
}
