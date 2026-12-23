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
        ? { boxShadow: ["inset 0 0 12px rgba(184,15,46,0.04)", "0 0 20px rgba(184,15,46,0.5)", "inset 0 0 12px rgba(184,15,46,0.04)"] }
        : { boxShadow: "inset 0 0 12px rgba(184,15,46,0.04)" }
      }
      transition={{ duration: 0.8 }}
      data-operator-target={dataOperatorTarget || undefined}
      data-section={sectionId}
      style={{
        border: `1px solid ${isHighlighted ? "#b80f2e" : "rgba(184,15,46,0.25)"}`,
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
            borderTop: "2px solid #b80f2e",
            borderLeft: "2px solid #b80f2e",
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
            borderBottom: "2px solid var(--accent, #8e2a80)",
            borderRight: "2px solid var(--accent, #8e2a80)",
            filter: "drop-shadow(0 0 5px var(--accent-lit, #b034a0))",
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
