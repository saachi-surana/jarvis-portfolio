import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { PROJECTS, projectSlug } from "@/lib/projects";
import { ARHAN } from "@/lib/arhan";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...PROJECTS.map((p) => ({
      url: `${SITE_URL}/projects/${projectSlug(p)}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}${ARHAN.path}`, changeFrequency: "monthly", priority: 0.5 },
  ];
}
