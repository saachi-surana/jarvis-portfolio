"use client";

import { useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import type { Project } from "@/lib/projects";
import { SPRING } from "@/lib/animations";
import ProjectDetails from "./ProjectDetails";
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
        className="absolute top-0 right-0 h-full w-full sm:w-[400px] overflow-y-auto"
        style={{
          background: "#070d0d",
          borderLeft: "1px solid rgba(0,229,255,0.4)",
          boxShadow: "inset 4px 0 24px rgba(0,229,255,0.03)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top-left corner bracket */}
        <span
          aria-hidden
          className="absolute top-[-1px] left-[-1px] w-3 h-3 pointer-events-none"
          style={{ borderTop: "2px solid #00e5ff", borderLeft: "2px solid #00e5ff" }}
        />

        {/* Sticky close bar: stays reachable while the panel scrolls (44px tap
            target). A real bar (not a zero-height box) so WebKit keeps it in view. */}
        <div
          className="sticky top-0 z-10 flex justify-end px-2 pb-2"
          style={{ paddingTop: "max(0.5rem, env(safe-area-inset-top))", background: "linear-gradient(#070d0d 70%, rgba(7,13,13,0))" }}
        >
          <button
            type="button"
            onClick={requestClose}
            aria-label="Close project details"
            className="min-w-[44px] min-h-[44px] px-3 font-mono text-[0.62rem] tracking-[0.2em] uppercase text-[#00e5ff] bg-[#070d0d] hover:bg-[rgba(0,229,255,0.08)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#00e5ff]"
            style={{ border: "1px solid rgba(0,229,255,0.35)" }}
          >
            [&times;] CLOSE
          </button>
        </div>

        {/* Content flows naturally: no min height or spacer, so the links sit
            right after the details instead of at the bottom of the screen. */}
        <div className="flex flex-col gap-5 px-6 pb-6 pt-2">
          <ProjectDetails project={project} />

          {/* Links */}
          <div className="flex flex-col gap-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-3 font-ui font-semibold text-[0.78rem] tracking-[0.15em] text-[#00e5ff] uppercase transition-colors duration-150 hover:bg-[rgba(0,229,255,0.06)]"
              style={{ border: "1px solid rgba(0,229,255,0.32)" }}
              onClick={(e) => e.stopPropagation()}
            >
              <span>{project.githubLabel ?? "VIEW ON GITHUB"}</span>
              <span className="font-mono text-[0.75rem]">&rarr;</span>
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-3 font-ui font-semibold text-[0.78rem] tracking-[0.15em] text-[#00b8cc] uppercase transition-colors duration-150 hover:bg-[rgba(0,229,255,0.04)]"
                style={{ border: "1px solid rgba(0,229,255,0.18)" }}
                onClick={(e) => e.stopPropagation()}
              >
                <span>LIVE DEPLOYMENT</span>
                <span className="font-mono text-[0.75rem]">&rarr;</span>
              </a>
            )}
          </div>

          {/* Close hint */}
          <button
            onClick={requestClose}
            className="min-h-[44px] font-mono text-[0.58rem] tracking-[0.2em] text-[#475569] uppercase hover:text-[#94a3b8] transition-colors duration-150 text-left"
          >
            <span className="[@media(hover:none)]:hidden">[ESC] </span>CLOSE
          </button>
        </div>
      </motion.div>
    </div>,
    document.body,
  );
}
