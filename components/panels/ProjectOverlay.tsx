"use client";

import { useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import type { Project } from "@/lib/projects";
import { SPRING } from "@/lib/animations";
import ProjectDetails from "./ProjectDetails";
import ProjectLinks from "./ProjectLinks";
import { useVisualViewportBox } from "@/lib/useVisualViewportBox";

interface ProjectOverlayProps {
  project: Project;
  onClose: () => void;
}

const OVERLAY_KEY = "projectOverlay";

export default function ProjectOverlay({ project, onClose }: ProjectOverlayProps) {
  const vv = useVisualViewportBox();
  // Opening pushes a history entry, so the phone back gesture / back button
  // closes the overlay instead of leaving the site. Every other close path
  // goes through history.back(), and popstate does the actual close. The
  // existing state is copied so Next's router still recognizes the entry.
  useEffect(() => {
    if (!window.history.state?.[OVERLAY_KEY]) {
      window.history.pushState({ ...window.history.state, [OVERLAY_KEY]: true }, "");
    }
    const onPop = () => onClose();
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [onClose]);

  const requestClose = useCallback(() => {
    if (window.history.state?.[OVERLAY_KEY]) window.history.back();
    else onClose();
  }, [onClose]);

  // Capture phase + stopImmediatePropagation: Escape closes the overlay
  // without also triggering TopBar's Escape-to-home scroll.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopImmediatePropagation();
      requestClose();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [requestClose]);

  // Portaled to document.body: inside JarvisHUD's transform-gpu, "fixed" is
  // relative to the whole HUD, which on phones is several screens tall.
  return createPortal(
    <div
      className="fixed inset-x-0 z-[2147482000]"
      style={{ top: vv.top, height: vv.height }}
      onClick={requestClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.65)" }} />

      {/* Sliding panel */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={SPRING}
        className="absolute top-0 right-0 h-full w-full sm:w-[min(600px,80vw)] overflow-y-auto"
        style={{
          background: "rgb(var(--c-panel))",
          borderLeft: "1px solid rgb(var(--c-red) / calc(0.4 * var(--glow)))",
          boxShadow: "inset 4px 0 24px rgb(var(--c-red) / calc(0.03 * var(--glow)))",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top-left corner bracket */}
        <span
          aria-hidden
          className="absolute top-[-1px] left-[-1px] w-3 h-3 pointer-events-none"
          style={{ borderTop: "2px solid rgb(var(--c-red))", borderLeft: "2px solid rgb(var(--c-red))" }}
        />

        {/* Sticky close bar: stays reachable while the panel scrolls (44px tap
            target). A real bar (not a zero-height box) so WebKit keeps it in view. */}
        <div
          className="sticky top-0 z-10 flex justify-end px-2 pb-2"
          style={{ paddingTop: "max(0.5rem, env(safe-area-inset-top))", background: "linear-gradient(rgb(var(--c-panel)) 70%, rgb(var(--c-panel) / 0))" }}
        >
          <button
            type="button"
            onClick={requestClose}
            aria-label="Close project details"
            className="min-w-[44px] min-h-[44px] px-3 font-mono text-[0.8rem] tracking-[0.2em] uppercase text-[#e3264a] bg-[#0e0407] hover:bg-[rgba(184,15,46,0.08)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#b80f2e]"
            style={{ border: "1px solid rgb(var(--c-red) / calc(0.35 * var(--glow)))" }}
          >
            [&times;] CLOSE
          </button>
        </div>

        {/* Content flows naturally: no min height or spacer, so the links sit
            right after the details instead of at the bottom of the screen. */}
        <div className="flex flex-col gap-5 px-6 pb-6 pt-2">
          <ProjectDetails project={project} />

          <ProjectLinks project={project} showPage />

          {/* Close hint */}
          <button
            onClick={requestClose}
            className="min-h-[44px] font-mono text-[0.8rem] tracking-[0.2em] text-[#b3a3a7] uppercase hover:text-[#b3a3a7] transition-colors duration-150 text-left"
          >
            <span className="[@media(hover:none)]:hidden">[ESC] </span>CLOSE
          </button>
        </div>
      </motion.div>
    </div>,
    document.body,
  );
}
