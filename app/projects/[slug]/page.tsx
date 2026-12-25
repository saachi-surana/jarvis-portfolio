import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROJECTS, projectBySlug, projectSlug } from "@/lib/projects";
import ThemeSwitch from "@/components/ui/ThemeSwitch";
import CircuitCursor from "@/components/effects/CircuitCursor";
import ProjectPageBody from "@/components/project/ProjectPageBody";

// Static page per project, built only from lib/projects.ts (same copy as the
// HUD overlay), so recruiters can link straight to one project.
export const dynamicParams = false;
export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: projectSlug(p) }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = projectBySlug(params.slug);
  if (!p) return {};
  return {
    title: `${p.name} | Saachi Surana`,
    description: p.summary,
    alternates: { canonical: `/projects/${params.slug}` },
    openGraph: { title: `${p.name} | Saachi Surana`, description: p.summary },
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projectBySlug(params.slug);
  if (!project) notFound();
  return (
    <main id="main" className="min-h-[100svh] bg-black flex flex-col px-4 sm:px-6 lg:px-10 py-4">
      <CircuitCursor page="project" />
      <nav className="flex items-center justify-between font-mono text-[0.9rem] tracking-[0.18em] uppercase border-b border-[rgba(184,15,46,0.25)]">
        <Link href="/" className="text-[#e3264a] py-3 hover:text-white">// HOME</Link>
        <span className="flex items-center gap-3 text-[#b3a3a7] text-right">SAACHI SURANA<span className="hidden sm:inline"> // CS &amp; DATA SCIENCE @ UW</span><ThemeSwitch /></span>
      </nav>
      <ProjectPageBody project={project} />
      <nav aria-label="All projects" className="mt-3 grid grid-cols-2 lg:grid-cols-5 border-l border-t border-[rgba(184,15,46,0.18)]">
        {PROJECTS.map((p) => {
          const on = p.id === project.id;
          return (
            <Link key={p.id} href={`/projects/${projectSlug(p)}`} aria-current={on ? "page" : undefined}
              className={`min-w-0 min-h-[60px] px-3 py-3 border-r border-b border-[rgba(184,15,46,0.18)] hover:bg-[rgba(184,15,46,0.08)] ${on ? "bg-[rgba(184,15,46,0.12)]" : ""}`}>
              <span className="block font-mono text-[0.85rem] text-[#c2a5ac]">{p.id}</span>
              <span className={`block font-ui font-semibold text-[1.2rem] leading-tight uppercase break-words ${on ? "text-[#e3264a]" : "text-white"}`}>{p.name}</span>
            </Link>
          );
        })}
      </nav>
    </main>
  );
}
