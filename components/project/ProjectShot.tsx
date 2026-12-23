import Image from "next/image";
import type { Project } from "@/lib/projects";

// 16:10 project screenshot, shared by the project page and the HUD pop-up.
export default function ProjectShot({ project, sizes }: { project: Project; sizes: string }) {
  if (!project.image) return null;
  return (
    <div className="relative w-full overflow-hidden border border-[rgba(184,15,46,0.35)]" style={{ aspectRatio: "16 / 10" }}>
      <Image src={project.image} alt={`${project.name} screenshot`} fill sizes={sizes} className="object-cover" />
    </div>
  );
}
