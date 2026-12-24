import { CATEGORY_LABELS, PROJECTS, type Project } from "@/lib/projects";
import ProjectLinks from "@/components/panels/ProjectLinks";
import ProjectDial from "./ProjectDial";
import ProjectShot from "./ProjectShot";

// Full-screen layout for /projects/[slug]. Same copy as the HUD overlay
// (lib/projects.ts), sized for a whole page: title band with the dial, then
// panels that stretch to fill the rest of the screen.
function Block({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`panel relative p-5 sm:p-7 ${className}`}>
      <h2 className="font-mono text-[0.9rem] tracking-[0.2em] text-[#c2a5ac] uppercase mb-4">// {label}</h2>
      {children}
    </section>
  );
}

export default function ProjectPageBody({ project }: { project: Project }) {
  const { built, award, team } = project;
  // With a screenshot on the left, this moves to the right column to fill it.
  const builtBlock = built && built.length > 0 && (
    <Block label="WHAT_I_BUILT" className="flex-1">
        <ul className="flex flex-col gap-3">
          {built.map((item) => (
            <li key={item} className="flex gap-3 font-ui text-[clamp(1.05rem,1.3vw,1.35rem)] leading-[1.45] text-[#e9e0e2]">
              <span className="font-mono text-[#ba84b8] shrink-0" aria-hidden>&gt;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Block>
  );
  return (
    <article className="flex-1 flex flex-col gap-3">
      <header className="relative grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(220px,24vw)] py-6 lg:py-8">
        <div className="min-w-0">
          <p className="font-mono text-[0.9rem] tracking-[0.2em] text-[#c2a5ac] uppercase">
            // PROJECT_{project.id} // <span className="text-[#ba84b8]">{CATEGORY_LABELS[project.category]}</span>
          </p>
          <h1 className="font-ui font-semibold uppercase text-white tracking-[0.03em] leading-[0.9] mt-4 text-[clamp(2.5rem,8.5vw,8.5rem)]"
            style={{ textShadow: "0 0 28px rgb(var(--c-red) / calc(0.25 * var(--glow)))" }}>
            {project.name}
          </h1>
          <p className="font-ui font-medium text-[clamp(1.2rem,2vw,2rem)] leading-[1.3] text-white mt-5 max-w-[34ch] sm:max-w-[46ch]">
            {project.summary}
          </p>
        </div>
        <div className="hidden lg:block"><ProjectDial id={project.id} total={PROJECTS.length} /></div>
      </header>

      <div className="flex-1 grid gap-3 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="flex flex-col gap-3">
          <ProjectShot project={project} sizes="(min-width: 1024px) 58vw, 92vw" />
          <Block label="SYNOPSIS" className="flex-1">
            <p className="font-ui text-[clamp(1.1rem,1.45vw,1.5rem)] leading-[1.6] text-[#e9e0e2] max-w-[68ch]">{project.description}</p>
          </Block>
          {!project.image && builtBlock}
        </div>
        <div className="flex flex-col gap-3">
          <Block label="TECH_STACK" className={project.image ? "" : "flex-1"}>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <li key={t} className="font-mono text-[1rem] tracking-[0.08em] text-[#e9e0e2] uppercase px-3 py-2 border border-[rgba(184,15,46,0.25)]">{t}</li>
              ))}
            </ul>
          </Block>
          {project.image && builtBlock}
          {award && <Block label="AWARDS"><p className="font-ui font-semibold text-[1.2rem] leading-[1.45] text-white">{award}</p></Block>}
          {team && <Block label="TEAM"><p className="font-ui font-semibold text-[1.2rem] leading-[1.45] text-white">{team}</p></Block>}
          <Block label="LINKS"><ProjectLinks project={project} /></Block>
        </div>
      </div>
    </article>
  );
}
