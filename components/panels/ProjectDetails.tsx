import type { Project } from "@/lib/projects";
import Image from "next/image";
import { useProfile } from "@/lib/profile";
import ProjectShot from "@/components/project/ProjectShot";

// Body of the project overlay: one-liner, synopsis, what Saachi built, awards,
// screenshot and stack. The shell (slide-in, links, ESC) is ProjectOverlay.

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[0.8rem] tracking-[0.18em] text-[#c2a5ac] uppercase mb-2">
      {children}
    </p>
  );
}

export default function ProjectDetails({ project }: { project: Project }) {
  return (
    <>
      <div>
        <p className="font-mono text-[0.8rem] tracking-[0.22em] text-[#c2a5ac] uppercase mb-2">
          {useProfile()?.itemLabel ?? "// PROJECT_"}{project.id}
        </p>
        <h2
          className="font-ui font-bold text-[2rem] tracking-[0.06em] text-white uppercase leading-none"
          style={{ textShadow: "0 0 12px rgb(var(--c-white) / calc(0.1 * var(--glow)))" }}
        >
          {project.name}
        </h2>
        <p className="font-ui font-medium text-[1.25rem] leading-[1.45] text-[#e3264a] mt-2">
          {project.summary}
        </p>
        {project.team && (
          <p className="font-mono text-[0.8rem] tracking-[0.15em] text-[#b3a3a7] uppercase mt-2">
            {project.team}
          </p>
        )}
      </div>

      {project.photos?.map((p) => (
        <Image key={p.src} src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 640px) 560px, 92vw"
          className="block w-full h-auto border border-[rgba(184,15,46,0.35)]" />
      ))}
      <ProjectShot project={project} sizes="(min-width: 640px) 560px, 92vw" />

      <div>
        <SectionLabel>// SYNOPSIS</SectionLabel>
        <p className="font-ui font-normal text-[1.2rem] leading-[1.6] text-[#e9e0e2]">
          {project.description}
        </p>
      </div>

      {project.built && project.built.length > 0 && (
        <div>
          <SectionLabel>// WHAT_I_BUILT</SectionLabel>
          <ul className="flex flex-col gap-1.5">
            {project.built.map((item) => (
              <li key={item} className="flex gap-2 font-ui text-[1.2rem] leading-[1.5] text-[#e9e0e2]">
                <span className="font-mono text-[#c2a5ac] shrink-0" aria-hidden>&gt;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {project.award && (
        <div>
          <SectionLabel>// AWARDS</SectionLabel>
          <p className="font-ui font-semibold text-[1.2rem] leading-[1.5] text-white">{project.award}</p>
        </div>
      )}

      {project.stack.length > 0 && (
        <div>
          <SectionLabel>// TECH_STACK</SectionLabel>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[0.8rem] tracking-[0.1em] text-[#e9e0e2] uppercase px-2 py-[3px]"
                style={{ border: "1px solid rgb(var(--c-red) / calc(0.22 * var(--glow)))" }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
