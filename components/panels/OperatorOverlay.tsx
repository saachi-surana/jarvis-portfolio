"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { EASE_REVEAL } from "@/lib/animations";
import { useProfile } from "@/lib/profile";
import { OverlayDataRow, OverlayLinkRow } from "./OperatorOverlayRows";

interface OperatorOverlayProps {
  onClose: () => void;
}

export default function OperatorOverlay({ onClose }: OperatorOverlayProps) {
  const about = useProfile()?.about;
  useEffect(() => {
    // Capture phase, so Escape only closes this and doesn't also reach the top
    // bar's "Escape goes back to the start".
    const handler = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopImmediatePropagation();
      onClose();
    };
    window.addEventListener("keydown", handler, true);
    return () => window.removeEventListener("keydown", handler, true);
  }, [onClose]);

  return (
    <motion.div
      className="absolute inset-0 z-20 flex items-end"
      style={{ background: "rgba(0,0,0,0.65)" }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        className="w-full relative"
        style={{ background: "rgb(var(--c-overlay))", border: "1px solid rgb(var(--c-red))", borderBottom: "none" }}
        initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
        transition={{ duration: 0.35, ease: EASE_REVEAL }}
        onClick={(e) => e.stopPropagation()}
      >
        <span aria-hidden className="absolute top-[-1px] left-[-1px] pointer-events-none"
          style={{ width: 12, height: 12, borderTop: "2px solid rgb(var(--c-red))", borderLeft: "2px solid rgb(var(--c-red))", position: "absolute" }} />
        <span aria-hidden className="absolute top-[-1px] right-[-1px] pointer-events-none"
          style={{ width: 12, height: 12, borderTop: "2px solid rgb(var(--c-red))", borderRight: "2px solid rgb(var(--c-red))", position: "absolute" }} />

        <div className="px-6 pt-5 pb-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-mono text-[0.85rem] tracking-[0.2em] text-[#c2a5ac] uppercase">
              // OPERATOR_PROFILE
            </h2>
            <button onClick={onClose}
              className="font-mono text-[0.8rem] tracking-[0.15em] text-[#b3a3a7] hover:text-[#e3264a] uppercase transition-colors duration-150">
              [ESC]
            </button>
          </div>

          {about ? (
            <div className="mb-5">
              {about.rows.map((r) => <OverlayDataRow key={r.label} label={r.label} value={r.value} valueColor={r.color} />)}
            </div>
          ) : (<>
          <div className="grid grid-cols-1 gap-x-8 gap-y-0 mb-5">
            <OverlayDataRow label="OPERATOR_ID" value="SAACHI SURANA"               valueColor="white" />
            <OverlayDataRow label="DEGREE"      value="B.S. CS & DATA SCIENCE"      valueColor="white" />
            <OverlayDataRow label="MINOR"       value="ENTREPRENEURSHIP"            valueColor="white" />
            <OverlayDataRow label="SCHOOL"      value="UNIVERSITY OF WASHINGTON"    valueColor="white" />
            <OverlayDataRow label="STATUS"      value="DEAN'S LIST"  valueColor="cyan"  />
            <OverlayDataRow label="ROLE"        value="STUDENT // DEVELOPER"         valueColor="cyan"  />
          </div>

          <div className="flex flex-col gap-0 mb-5" style={{ borderTop: "1px solid rgb(var(--c-red) / calc(0.1 * var(--glow)))" }}>
            <OverlayLinkRow label="EMAIL"            display="saachisurana@outlook.com"      href="mailto:saachisurana@outlook.com" />
            <OverlayLinkRow label="LINKEDIN"         display="saachi-surana"                 href="https://linkedin.com/in/saachi-surana" external />
            <OverlayLinkRow label="GITHUB"           display="saachi-surana"                 href="https://github.com/saachi-surana" external />
          </div>

          </>)}

          <p className="font-ui text-[1.1rem] text-[#e9e0e2] leading-relaxed tracking-[0.02em]">
            {about?.bio ?? "Computer Science and Data Science student at UW Seattle. Building AI systems, local inference pipelines, and things that feel alive."}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
