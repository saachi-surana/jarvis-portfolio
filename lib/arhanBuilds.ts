import type { Project } from "./projects";
import { AWARDS, BUILDS, LEGOS } from "./arhan";

// Arhan's builds in the shape the HUD's project list and pop-ups use. All copy
// comes from lib/arhan.ts. `slots` = photo names in public/arhan.
const award = (source: string) => {
  const g = AWARDS.find((a) => a.source.startsWith(source));
  return g && `Team awards: ${g.items.map((i) => (i.detail ? `${i.name} (${i.detail})` : i.name)).join("; ")}.`;
};
const [music, frc, fll, bookends] = BUILDS;

type Entry = Pick<Project, "name" | "summary" | "description" | "category"> & { award?: string; slots?: string[] };
const ENTRIES: Entry[] = [
  { name: "FIRST Robotics Competition", category: "robotics", summary: "Team 1899, Saints Robotics. Mechanical subteam.",
    description: frc.text ?? "", award: award("FIRST Robotics") },
  { name: "FIRST LEGO League", category: "robotics", summary: "Grades 2–4 and 6.",
    description: "FIRST LEGO League in grades 2–4 and 6.", award: award("FIRST LEGO"), slots: fll.photos },
  { name: "Mini cello", category: "mini", summary: "Wind-up and wooden. It plays music.",
    description: "A wind-up wooden mini cello that plays music.", slots: [music.photos[0]] },
  { name: "Mini piano", category: "mini", summary: "Wind-up and wooden. It plays music.",
    description: "A wind-up wooden mini piano that plays music.", slots: [music.photos[1]] },
  { name: "Bookends", category: "mini", summary: "Build-your-own bookends.",
    description: "Build-your-own bookends.", slots: bookends.photos },
  ...LEGOS.map((l): Entry => ({ name: l.name, category: "lego", summary: `${l.line} set.`, description: `${l.line} ${l.name}, built by Arhan.`, slots: [l.photo] })),
];

export const ARHAN_PHOTO_SLOTS = ENTRIES.flatMap((e) => (e.slots ?? []).map((s) => [s, e.name] as const));

export const ARHAN_BUILDS: (Project & { slots: string[] })[] = ENTRIES.map((e, i) => ({
  ...e, id: String(i + 1).padStart(2, "0"), stack: [], slots: e.slots ?? [],
}));
