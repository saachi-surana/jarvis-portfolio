"use client";

import Link from "next/link";
import { type Project, projectSlug } from "@/lib/projects";

// GitHub / live links for a project (overlay + /projects/[slug] page).
// stopPropagation keeps the overlay's click-outside handler from firing.
const ROW = "flex items-center justify-between px-4 py-3 font-ui font-semibold text-[1.05rem] tracking-[0.15em] uppercase transition-colors duration-150";
const stop = (e: React.MouseEvent) => e.stopPropagation();

export default function ProjectLinks({ project, showPage = false }: { project: Project; showPage?: boolean }) {
  if (!project.github) return null;
  return (
    <div className="flex flex-col gap-2">
      <a href={project.github} target="_blank" rel="noopener noreferrer" onClick={stop}
        className={`${ROW} text-[#e3264a] hover:bg-[rgba(184,15,46,0.06)]`}
        style={{ border: "1px solid rgb(var(--c-red) / calc(0.32 * var(--glow)))" }}>
        <span>{project.githubLabel ?? "VIEW ON GITHUB"}</span>
        <span className="font-mono text-[0.9rem]">&rarr;</span>
      </a>
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer" onClick={stop}
          className={`${ROW} text-[#c2a5ac] hover:bg-[rgba(184,15,46,0.04)]`}
          style={{ border: "1px solid rgb(var(--c-red) / calc(0.18 * var(--glow)))" }}>
          <span>LIVE DEPLOYMENT</span>
          <span className="font-mono text-[0.9rem]">&rarr;</span>
        </a>
      )}
      {showPage && (
        <Link href={`/projects/${projectSlug(project)}`} onClick={stop}
          className={`${ROW} text-[#b3a3a7] hover:text-[#e3264a] hover:bg-[rgba(184,15,46,0.04)]`}
          style={{ border: "1px solid rgb(var(--c-red) / calc(0.12 * var(--glow)))" }}>
          <span>PROJECT PAGE</span>
          <span className="font-mono text-[0.9rem]">&rarr;</span>
        </Link>
      )}
    </div>
  );
}
