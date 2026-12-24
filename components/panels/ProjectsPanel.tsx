"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS, CATEGORY_LABELS } from "@/lib/projects";
import type { Project } from "@/lib/projects";
import ProjectOverlay from "./ProjectOverlay";
import { useProfile } from "@/lib/profile";
import { useJarvisStore } from "@/lib/store";

const SECTION_ID = "projects";
const PING_MS = 1200; // matches the project-ping animation in globals.css

interface ProjectsPanelProps {
  shouldAnimate?: boolean;
}

export default function ProjectsPanel(_props: ProjectsPanelProps) {
  const [selected, setSelected] = useState<Project | null>(null);
  const me = useProfile();
  const all = me?.projects ?? PROJECTS;

  const { pingProjectId, pingProject, highlightSection, setHighlightSection, projectFilter, toggleProjectFilter } = useJarvisStore();
  const requestedProject = useJarvisStore((s) => s.requestedProject);
  const openProject = useJarvisStore((s) => s.openProject);
  useEffect(() => {
    if (!requestedProject) return;
    const p = all.find((x) => x.id === requestedProject);
    if (p) setSelected(p);
    openProject(null);
  }, [requestedProject, openProject, all]);
  const shown = projectFilter ? all.filter((p) => p.category === projectFilter) : all;
  const rowRefs  = useRef<Record<string, HTMLButtonElement | null>>({});
  const pinging  = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const isHighlighted = highlightSection === SECTION_ID;

  // Flash the matching project row when pinged
  useEffect(() => {
    if (!pingProjectId) return;
    const el = rowRefs.current[pingProjectId];
    if (!el) return;

    el.classList.remove("pinged");
    void el.offsetWidth; // restart the animation if pinged again mid-flash
    el.classList.add("pinged");
    if (pinging.current[pingProjectId]) clearTimeout(pinging.current[pingProjectId]);
    pinging.current[pingProjectId] = setTimeout(() => {
      el.classList.remove("pinged");
      pingProject(null);
    }, PING_MS);
  }, [pingProjectId, pingProject]);

  // Clear highlight after 2s
  useEffect(() => {
    if (!isHighlighted) return;
    const t = setTimeout(() => setHighlightSection(null), 2000);
    return () => clearTimeout(t);
  }, [isHighlighted, setHighlightSection]);

  return (
    <>
      <motion.div
        className="panel-scan relative bg-[#090304]"
        data-section="projects"
        animate={isHighlighted
          ? { boxShadow: ["inset 0 0 8px rgb(var(--c-red) / calc(0.05 * var(--glow)))", "0 0 20px rgb(var(--c-red) / calc(0.5 * var(--glow)))", "inset 0 0 8px rgb(var(--c-red) / calc(0.05 * var(--glow)))"] }
          : { boxShadow: "inset 0 0 8px rgb(var(--c-red) / calc(0.05 * var(--glow)))" }
        }
        transition={{ duration: 0.8 }}
        style={{ border: `1px solid ${isHighlighted ? "rgb(var(--c-red))" : "rgb(var(--c-red) / calc(0.25 * var(--glow)))"}` }}
      >
        <span
          aria-hidden
          className="absolute top-[-1px] left-[-1px] w-3 h-3 pointer-events-none"
          style={{ borderTop: "2px solid rgb(var(--c-red))", borderLeft: "2px solid rgb(var(--c-red))" }}
        />

        <div className="flex items-center justify-between pr-3">
          <h2 className="font-mono text-[0.85rem] tracking-[0.2em] text-[#c2a5ac] uppercase px-4 pt-4 pb-0 mb-3">
          {me?.projectsLabel ?? "// ACTIVE_PROJECTS"}
        </h2>
          {projectFilter && (
            <button
              type="button"
              onClick={() => toggleProjectFilter(projectFilter)}
              className="font-mono text-[0.8rem] tracking-[0.15em] uppercase text-[#e3264a] mt-1 px-1 min-h-[28px] hover:bg-[rgba(184,15,46,0.08)]"
              aria-label="Clear project filter"
            >
              {(me?.categories ?? CATEGORY_LABELS)[projectFilter]} [&times;]
            </button>
          )}
        </div>

        <div className="pb-2">
          {shown.map((p) => (
            <button
              key={p.id}
              ref={(el) => { rowRefs.current[p.id] = el; }}
              onClick={() => setSelected(p)}
              aria-label={`Open ${p.name} project details`}
              className="glitch-hover w-full flex items-center gap-3 px-4 py-[10px] text-left group transition-colors duration-150 hover:bg-[rgba(184,15,46,0.07)] focus-visible:bg-[rgba(184,15,46,0.07)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#b80f2e] focus-visible:-outline-offset-1"
              style={{ borderTop: "1px solid rgb(var(--c-red) / calc(0.08 * var(--glow)))" }}
            >
              <span className="font-mono text-[0.8rem] tracking-[0.1em] text-[#c2a5ac] shrink-0 w-6 tabular-nums self-start mt-[3px]">
                {p.id}
              </span>
              <span className="min-w-0 flex-1">
              <span
                className="block glitch-text font-ui font-semibold text-[1.2rem] tracking-[0.05em] text-white group-hover:text-[#e3264a] uppercase transition-colors duration-150 leading-tight"
                style={{ textShadow: "0 0 8px rgb(var(--c-white) / calc(0.08 * var(--glow)))" }}
              >
                {p.name}
              </span>
                <span className="block font-ui text-[1.05rem] leading-[1.35] text-[#e9e0e2] mt-[2px]">{p.summary}</span>
              </span>
              <span className="ml-auto flex items-center gap-2 shrink-0 font-mono text-[0.8rem] tracking-[0.15em] uppercase">
                <span className="hidden sm:inline text-[var(--accent-text,#ba84b8)] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150">
                  OPEN
                </span>
                <span className="text-[#c2a5ac] group-hover:text-[var(--accent-text,#ba84b8)] group-hover:translate-x-[2px] transition-all duration-150">
                  &rarr;
                </span>
              </span>
            </button>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {selected && (
          <ProjectOverlay
            key="overlay"
            project={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
