import type { Profile } from "./profile";
import type { Photo } from "./arhanPhotos";
import { ARHAN } from "./arhan";
import { ARHAN_BUILDS } from "./arhanBuilds";
import { ARHAN_GREETING, arhanReply } from "./arhanChat";
import { inHud, reactorCommands, scrollToSection, type Command } from "./commands";
import { scrollToHud, scrollToTop } from "./scrollProgress";
import { useJarvisStore } from "./store";

const SECTIONS = [["projects", "BUILDS"], ["experience", "EXPERIENCE"], ["awards", "AWARDS"], ["service", "SERVICE"], ["activities", "ACTIVITIES"], ["skills", "OFF-DUTY"]];
const CATEGORIES: Record<string, string> = { robotics: "ROBOTICS", lego: "LEGO SETS", mini: "MINI BUILDS" };

function commands(): Command[] {
  const store = () => useJarvisStore.getState();
  return [
    { id: "splash", group: "NAVIGATE", label: "SPLASH", hint: "back to the start", run: () => scrollToTop() },
    { id: "hud", group: "NAVIGATE", label: "HUD", hint: "skip the transition", run: () => scrollToHud(false) },
    ...SECTIONS.map(([id, label]) => ({ id, group: "NAVIGATE", label, run: () => scrollToSection(`[data-section="${id}"]`) })),
    { id: "about", group: "NAVIGATE", label: "ABOUT // OPERATOR PROFILE", run: () => inHud(() => store().setShowAbout(true)) },
    ...ARHAN_BUILDS.map((b) => ({ id: `open-${b.id}`, group: "BUILDS", label: `OPEN ${b.name.toUpperCase()}`, hint: b.summary, run: () => inHud(() => store().openProject(b.id)) })),
    ...reactorCommands(),
  ];
}

// Everything the shared interface needs to run as Arhan's page.
export function arhanProfile(photos: Record<string, Photo | null>, frc: Photo[]): Profile {
  const [first, last] = ARHAN.name.split(" ");
  return {
    first, last,
    phoneLines: ["Interlake HS", ARHAN.classOf],
    wideLines: ["Interlake HS", ARHAN.classOf],
    cue: { idle: "Start the gears", label: "Start the gears: scroll down to enter" },
    footer: `${ARHAN.school}, ${ARHAN.classOf}`,
    projectsLabel: "// BUILDS", itemLabel: "// BUILD_",
    projects: ARHAN_BUILDS.map((b) => ({ ...b, photos: b.id === "01" ? frc : b.slots.flatMap((s) => photos[s] ?? []) })),
    dials: { neural: "robotics", quantum: "lego", storage: "mini" },
    categories: CATEGORIES,
    greeting: ARHAN_GREETING,
    reply: arhanReply,
    pings: Object.fromEntries(ARHAN_BUILDS.map((b) => [`${b.name.toUpperCase()} —`, b.id])),
    chips: [["BUILDS", "builds"], ["ROBOTICS", "robotics"], ["AWARDS", "awards"], ["SERVICE", "service"]].map(([label, command]) => ({ label, command })),
    about: {
      rows: [
        { label: "OPERATOR_ID", value: ARHAN.name.toUpperCase() },
        { label: "SCHOOL", value: ARHAN.school.toUpperCase() },
        { label: "CLASS", value: "2028" },
        { label: "ROBOTICS", value: "FRC TEAM 1899", color: "cyan" },
      ],
      bio: ARHAN.tagline,
    },
    commands,
    accent: { trace: "#7a62ff" },
  };
}
