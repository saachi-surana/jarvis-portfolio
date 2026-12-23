import { ogImage, OG_SIZE } from "@/lib/ogImage";
import { PROJECTS, projectBySlug, projectSlug } from "@/lib/projects";

export const alt = "Project by Saachi Surana";
export const size = OG_SIZE;
export const contentType = "image/png";
export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: projectSlug(p) }));
}

export default function OG({ params }: { params: { slug: string } }) {
  const p = projectBySlug(params.slug) ?? PROJECTS[0];
  return ogImage({ label: "// SAACHI SURANA", title: p.name, text: p.summary });
}
