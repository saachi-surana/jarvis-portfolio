"use client";

import Link from "next/link";
import { type Project, projectSlug } from "@/lib/projects";

// GitHub / live links for a project (overlay + /projects/[slug] page).
// stopPropagation keeps the overlay's click-outside handler from firing.
const ROW = "flex items-center justify-between px-4 py-3 font-ui font-semibold text-[0.78rem] tracking-[0.15em] uppercase transition-colors duration-150";
const stop = (e: React.MouseEvent) => e.stopPropagation();

export default function ProjectLinks({ project, showPage = false }: { project: Project; showPage?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <a href={project.github} target="_blank" rel="noopener noreferrer" onClick={stop}
        className={`${ROW} text-[#00e5ff] hover:bg-[rgba(0,229,255,0.06)]`}
        style={{ border: "1px solid rgba(0,229,255,0.32)" }}>
        <span>{project.githubLabel ?? "VIEW ON GITHUB"}</span>
        <span className="font-mono text-[0.75rem]">&rarr;</span>
      </a>
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer" onClick={stop}
          className={`${ROW} text-[#00b8cc] hover:bg-[rgba(0,229,255,0.04)]`}
          style={{ border: "1px solid rgba(0,229,255,0.18)" }}>
          <span>LIVE DEPLOYMENT</span>
          <span className="font-mono text-[0.75rem]">&rarr;</span>
        </a>
      )}
      {showPage && (
        <Link href={`/projects/${projectSlug(project)}`} onClick={stop}
          className={`${ROW} text-[#94a3b8] hover:text-[#00e5ff] hover:bg-[rgba(0,229,255,0.04)]`}
          style={{ border: "1px solid rgba(0,229,255,0.12)" }}>
          <span>PROJECT PAGE</span>
          <span className="font-mono text-[0.75rem]">&rarr;</span>
        </Link>
      )}
    </div>
  );
}
