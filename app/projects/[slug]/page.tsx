import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROJECTS, projectBySlug, projectSlug } from "@/lib/projects";
import ProjectDetails from "@/components/panels/ProjectDetails";
import ProjectLinks from "@/components/panels/ProjectLinks";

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
  const i = PROJECTS.indexOf(project);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  return (
    <main id="main" className="min-h-[100svh] bg-black px-5 sm:px-12 py-8 sm:py-12">
      <nav className="max-w-3xl flex items-center justify-between font-mono text-[0.68rem] tracking-[0.18em] uppercase">
        <Link href="/" className="text-[#00e5ff] py-2 hover:text-white">// HOME</Link>
        <Link href={`/projects/${projectSlug(next)}`} className="text-[#94a3b8] py-2 hover:text-[#00e5ff]">
          NEXT // {next.name} &rarr;
        </Link>
      </nav>
      <article className="panel relative max-w-3xl mt-4 p-6 sm:p-8 flex flex-col gap-5">
        <ProjectDetails project={project} headingLevel="h1" />
        <ProjectLinks project={project} />
      </article>
      <p className="max-w-3xl mt-6 font-mono text-[0.6rem] tracking-[0.18em] text-[#64748b] uppercase">
        SAACHI SURANA // CS &amp; DATA SCIENCE @ UW
      </p>
    </main>
  );
}
