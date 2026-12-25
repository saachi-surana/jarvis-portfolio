"use client";

import Panel from "@/components/ui/Panel";

interface SkillsPanelProps {
  shouldAnimate?: boolean;
}

// Grouped tags, no proficiency bars. Mirrors the "skills" chat reply in
// components/chat/responses.ts; keep the two in sync.
const GROUPS: { label: string; items: string[] }[] = [
  { label: "LANGUAGES", items: ["Python", "Java", "TypeScript", "JavaScript", "C", "C++"] },
  { label: "ML / AI",   items: ["PyTorch", "TensorFlow.js", "Whisper", "Ollama", "ChromaDB", "LangChain", "RAG", "CNNs"] },
  { label: "BACKEND",   items: ["FastAPI", "Node.js", "PostgreSQL", "Supabase", "Docker", "REST APIs"] },
  { label: "FRONTEND",  items: ["React", "Next.js", "Tailwind CSS", "HTML/CSS"] },
  { label: "DATA",      items: ["Pandas", "NumPy", "SciPy", "HDF5", "Prometheus", "Grafana"] },
];

export default function SkillsPanel(_props: SkillsPanelProps) {
  return (
    <Panel label="// SKILLS_MATRIX" sectionId="skills">
      <div className="flex flex-col gap-3">
        {GROUPS.map((g) => (
          <div key={g.label}>
            <p className="font-mono text-[0.85rem] tracking-[0.18em] text-[#c2a5ac] uppercase mb-[6px]">
              {g.label}
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {g.items.map((item) => (
                <li
                  key={item}
                  className="font-ui font-medium text-[1.15rem] leading-none tracking-[0.03em] text-[#e9e0e2] px-2 py-[5px]"
                  style={{ border: "1px solid rgb(var(--c-red) / calc(0.22 * var(--glow)))", background: "rgb(var(--c-red) / calc(0.03 * var(--glow)))" }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Panel>
  );
}
