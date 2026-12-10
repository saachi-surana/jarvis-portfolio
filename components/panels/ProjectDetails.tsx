import type { Project } from "@/lib/projects";

// Body of the project overlay: one-liner, synopsis, what Saachi built, awards,
// screenshot and stack. The shell (slide-in, links, ESC) is ProjectOverlay.

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[0.62rem] tracking-[0.18em] text-[#00b8cc] uppercase mb-2">
      {children}
    </p>
  );
}

export default function ProjectDetails({ project, headingLevel = "h2" }: { project: Project; headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  return (
    <>
      <div>
        <p className="font-mono text-[0.62rem] tracking-[0.22em] text-[#00b8cc] uppercase mb-2">
          // PROJECT_{project.id}
        </p>
        <Heading
          className="font-ui font-bold text-[1.5rem] tracking-[0.06em] text-white uppercase leading-none"
          style={{ textShadow: "0 0 12px rgba(255,255,255,0.1)" }}
        >
          {project.name}
        </Heading>
        <p className="font-ui font-medium text-[1rem] leading-[1.45] text-[#00e5ff] mt-2">
          {project.summary}
        </p>
        {project.team && (
          <p className="font-mono text-[0.62rem] tracking-[0.15em] text-[#94a3b8] uppercase mt-2">
            {project.team}
          </p>
        )}
      </div>

      {project.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.image}
          alt={`${project.name} screenshot`}
          loading="lazy"
          className="w-full h-auto"
          style={{ border: "1px solid rgba(0,229,255,0.22)" }}
        />
      )}

      <div>
        <SectionLabel>// SYNOPSIS</SectionLabel>
        <p className="font-ui font-normal text-[0.95rem] leading-[1.6] text-[#e2e8f0]">
          {project.description}
        </p>
      </div>

      {project.built && project.built.length > 0 && (
        <div>
          <SectionLabel>// WHAT_I_BUILT</SectionLabel>
          <ul className="flex flex-col gap-1.5">
            {project.built.map((item) => (
              <li key={item} className="flex gap-2 font-ui text-[0.92rem] leading-[1.5] text-[#e2e8f0]">
                <span className="font-mono text-[#00b8cc] shrink-0" aria-hidden>&gt;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {project.award && (
        <div>
          <SectionLabel>// AWARDS</SectionLabel>
          <p className="font-ui font-semibold text-[0.92rem] leading-[1.5] text-white">{project.award}</p>
        </div>
      )}

      {project.stack.length > 0 && (
        <div>
          <SectionLabel>// TECH_STACK</SectionLabel>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[0.62rem] tracking-[0.1em] text-[#00e5ff] uppercase px-2 py-[3px]"
                style={{ border: "1px solid rgba(0,229,255,0.22)" }}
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
