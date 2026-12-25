import type { ReactorMode } from "@/lib/store";
import { PROJECTS, type Project } from "@/lib/projects";

export interface Rule {
  keywords: string[];
  response: string;
  mode?: ReactorMode;
  showAbout?: boolean;
}

// Chat keywords per project id. Order matters: the first matching rule wins,
// so Bin Sentinel ("bin", "anthropic") is checked before the rest.
const PROJECT_KEYWORDS: [id: string, keywords: string[]][] = [
  ["09", ["bin sentinel", "bin", "recycling", "waste", "trash", "anthropic"]],
  ["10", ["coral", "group chat", "discord"]],
  ["01", ["jarvis"]],
  ["02", ["studysync", "study sync", "study"]],
  ["03", ["notion", "notion-planner", "notion planner", "planner", "menu bar"]],
  ["04", ["query", "dubhacks", "q&a", "live qa", "live q&a"]],
  ["05", ["snip", "url shortener", "short link"]],
  ["06", ["trafficop", "traffic", "load balancer", "load balance"]],
  ["07", ["stellar", "star", "classification", "astronomy", "sdss"]],
  ["08", ["flexnet", "flex net", "ecog", "brain"]],
];

function stripProtocol(url: string): string {
  return url.replace(/^https?:\/\//, "");
}

// One-paragraph chat briefing generated from the project registry.
function briefing(p: Project): string {
  const lines = [`${p.name} — ${p.summary} ${p.description}`];
  if (p.team) lines.push(`${p.team}.`);
  if (p.built?.length) lines.push(`Saachi built: ${p.built.join("; ")}.`);
  if (p.award) lines.push(`Awards: ${p.award}`);
  if (p.stack.length) lines.push(`Stack: ${p.stack.join(", ")}.`);
  if (p.github) lines.push(`[LINK: ${stripProtocol(p.github)}]`);
  if (p.live) lines.push(`[LINK: ${stripProtocol(p.live)}]`);
  return lines.join("\n");
}

const REGISTRY: Rule = {
  keywords: ["projects", "what have you built", "show projects", "show me", "portfolio", "everything"],
  response:
    `Ten active entries in the project registry:\n` +
    PROJECTS.map((p) => `${p.id} — ${p.name}`).join("\n") +
    `\nType the name of any project for a full briefing.`,
};

export const PROJECT_RULES: Rule[] = [
  REGISTRY,
  ...PROJECT_KEYWORDS.flatMap(([id, keywords]) => {
    const p = PROJECTS.find((x) => x.id === id);
    return p ? [{ keywords, response: briefing(p) }] : [];
  }),
];
