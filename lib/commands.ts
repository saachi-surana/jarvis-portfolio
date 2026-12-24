import { toggleTheme } from "./theme";
import { PROJECTS, projectSlug, CATEGORY_LABELS, type ProjectCategory } from "./projects";
import { PERSON } from "./site";
import { ARHAN } from "./arhan";
import { useJarvisStore, type ReactorMode } from "./store";
import { scrollStore, scrollToHud, scrollToTop } from "./scrollProgress";
import { selfDestruct } from "@/components/command/EasterEggs";

// ⌘K palette commands. Each runs against the existing store/scroll helpers;
// nothing here adds content (labels are project names and HUD sections).
export interface Command { id: string; group: string; label: string; hint?: string; run: () => void }

const store = () => useJarvisStore.getState();
export const inHud = (then: () => void) => {
  if (scrollStore.getState().p < 1) { scrollToHud(false); setTimeout(then, 120); } else then();
};
export const scrollToSection = (sel: string) => inHud(() => {
  const el = document.querySelector<HTMLElement>(sel);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 64;
  window.scrollTo({ top: y });
});
const openTab = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

export function buildCommands(router: { push: (href: string) => void }): Command[] {
  const nav: Command[] = [
    { id: "splash", group: "NAVIGATE", label: "SPLASH", hint: "back to the start", run: () => scrollToTop() },
    { id: "hud", group: "NAVIGATE", label: "HUD", hint: "skip the transition", run: () => scrollToHud(false) },
    { id: "projects", group: "NAVIGATE", label: "PROJECTS", run: () => scrollToSection('[data-section="projects"]') },
    { id: "experience", group: "NAVIGATE", label: "EXPERIENCE", run: () => scrollToSection('[data-section="experience"]') },
    { id: "skills", group: "NAVIGATE", label: "SKILLS", run: () => scrollToSection('[data-section="skills"]') },
    { id: "about", group: "NAVIGATE", label: "ABOUT // OPERATOR PROFILE", run: () => inHud(() => store().setShowAbout(true)) },
    { id: "arhan", group: "NAVIGATE", label: "ARHAN SURANA", hint: "Saachi's brother", run: () => router.push(ARHAN.path) },
  ];
  const projects: Command[] = PROJECTS.map((p) => (
    { id: `open-${p.id}`, group: "PROJECTS", label: `OPEN ${p.name}`, hint: p.summary, run: () => inHud(() => store().openProject(p.id)) }));
  const pages: Command[] = PROJECTS.map((p) => (
    { id: `page-${p.id}`, group: "PROJECT PAGES", label: `${p.name} // PAGE`, run: () => router.push(`/projects/${projectSlug(p)}`) }));
  const filters: Command[] = (Object.keys(CATEGORY_LABELS) as ProjectCategory[]).map((c) => ({
    id: `filter-${c}`, group: "FILTER", label: `FILTER // ${CATEGORY_LABELS[c]}`,
    run: () => inHud(() => store().toggleProjectFilter(c)),
  }));
  const contact: Command[] = [
    { id: "email", group: "CONTACT", label: "EMAIL", hint: PERSON.email, run: () => { window.location.href = `mailto:${PERSON.email}`; } },
    { id: "copy-email", group: "CONTACT", label: "COPY EMAIL", hint: PERSON.email, run: () => { navigator.clipboard?.writeText(PERSON.email).catch(() => {}); } },
    { id: "github", group: "CONTACT", label: "GITHUB", hint: "github.com/saachi-surana", run: () => openTab(PERSON.github) },
    { id: "linkedin", group: "CONTACT", label: "LINKEDIN", hint: "linkedin.com/in/saachi-surana", run: () => openTab(PERSON.linkedin) },
  ];
  const theme: Command[] = [{ id: "theme", group: "THEME", label: "SWITCH COLORS // RED OR BLUE", hint: "blue comes with green", run: toggleTheme }];
  const reactor = reactorCommands();
  return [...nav, ...projects, ...pages, ...filters, ...contact, ...theme, ...reactor];
}

export function reactorCommands(): Command[] {
  const modes: [ReactorMode, string][] = [["online", "ONLINE"], ["red-alert", "RED ALERT"], ["stealth", "STEALTH"], ["overdrive", "OVERDRIVE"]];
  const reactor: Command[] = modes.map(([m, l]) => ({
    id: `mode-${m}`, group: "REACTOR", label: `REACTOR // ${l}`, run: () => store().setReactorMode(m),
  }));
  reactor.push({ id: "self-destruct", group: "REACTOR", label: "SELF DESTRUCT", hint: "not recommended", run: () => inHud(selfDestruct) });
  return reactor;
}

export function matchCommands(cmds: Command[], q: string): Command[] {
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return cmds.filter((c) => c.group !== "PROJECT PAGES");
  return cmds.filter((c) => {
    const hay = `${c.group} ${c.label} ${c.hint ?? ""}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}
