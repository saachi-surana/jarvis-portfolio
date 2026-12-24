"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useJarvisStore } from "@/lib/store";

interface PanelProps {
  label?: string;
  children: ReactNode;
  className?: string;
  corner?: "tl" | "both" | "none";
  noPadding?: boolean;
  style?: React.CSSProperties;
  sectionId?: string;
  dataOperatorTarget?: boolean;
}

export default function Panel({
  label,
  children,
  className = "",
  corner = "tl",
  noPadding = false,
  style,
  sectionId,
  dataOperatorTarget,
}: PanelProps) {
  const { highlightSection, setHighlightSection } = useJarvisStore();
  const isHighlighted = !!sectionId && highlightSection === sectionId;

  useEffect(() => {
    if (!isHighlighted) return;
    const t = setTimeout(() => setHighlightSection(null), 2000);
    return () => clearTimeout(t);
  }, [isHighlighted, setHighlightSection]);

  return (
    <motion.div
      animate={isHighlighted
        ? { boxShadow: ["inset 0 0 12px rgb(var(--c-red) / calc(0.04 * var(--glow)))", "0 0 20px rgb(var(--c-red) / calc(0.5 * var(--glow)))", "inset 0 0 12px rgb(var(--c-red) / calc(0.04 * var(--glow)))"] }
        : { boxShadow: "inset 0 0 12px rgb(var(--c-red) / calc(0.04 * var(--glow)))" }
      }
      transition={{ duration: 0.8 }}
      data-operator-target={dataOperatorTarget || undefined}
      data-section={sectionId}
      style={{
        border: `1px solid ${isHighlighted ? "rgb(var(--c-red))" : "rgb(var(--c-red) / calc(0.25 * var(--glow)))"}`,
        ...style,
      }}
      className={`panel-scan relative bg-[#0e0407] ${noPadding ? "" : "p-4"} ${className}`}
    >
      {/* Top-left bracket — 16px */}
      {(corner === "tl" || corner === "both") && (
        <span
          aria-hidden
          className="absolute top-[-1px] left-[-1px] pointer-events-none"
          style={{
            width: 16, height: 16,
            borderTop: "2px solid rgb(var(--c-red))",
            borderLeft: "2px solid rgb(var(--c-red))",
          }}
        />
      )}
      {/* Bottom-right bracket — 16px */}
      {corner === "both" && (
        <span
          aria-hidden
          className="absolute bottom-[-1px] right-[-1px] pointer-events-none"
          style={{
            width: 16, height: 16,
            borderBottom: "2px solid var(--accent, rgb(var(--c-purple)))",
            borderRight: "2px solid var(--accent, rgb(var(--c-purple)))",
            filter: "drop-shadow(0 0 5px var(--accent-lit, rgb(var(--c-purple-lit))))",
          }}
        />
      )}
      {label && (
        <div className="flex items-center gap-[6px] mb-3">
          <span className="panel-status-dot" aria-hidden />
          <h2 className="font-mono text-[0.85rem] tracking-[0.2em] text-[#c2a5ac] uppercase">
            {label}
          </h2>
        </div>
      )}
      {children}
    </motion.div>
  );
}
