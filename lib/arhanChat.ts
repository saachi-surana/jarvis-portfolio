import { MODE_RULES, type JarvisResponse } from "@/components/chat/responses";
import { hasPhrase } from "./chatMatch";
import type { Rule } from "./projectRules";
import { ACTIVITIES, ARHAN, AWARDS, INTERNSHIP, OFF_DUTY, SERVICE, SERVICE_HOURS } from "./arhan";
import { ARHAN_BUILDS } from "./arhanBuilds";

// JARVIS on /arhan: same keyword matching as the main site, answers from lib/arhan.ts.
const HOURS = `${SERVICE_HOURS.toLocaleString("en-US")}+`;
export const ARHAN_GREETING =
  `Online and fully operational. You've accessed the interface of ${ARHAN.name}, ${ARHAN.school}, ${ARHAN.classOf}. ${ARHAN.tagline} I can brief you on his builds, robotics, awards, or service. How may I assist?`;

const FALLBACK = `I didn't quite catch that. Try: 'builds', 'robotics', 'experience', 'activities', 'awards', 'service', or 'about'.`;

const KEYS: Record<string, string[]> = {
  "FIRST LEGO League": ["lego league", "fll"],
  "FIRST Robotics Competition": ["robotics", "robot", "frc", "1899", "saints", "drivetrain"],
  "Mini cello": ["cello"], "Mini piano": ["piano"], "Bookends": ["bookend"],
  "Lamborghini Sián": ["lamborghini", "sian"], "Ferrari Daytona SP3": ["ferrari", "daytona"], "Bugatti Chiron": ["bugatti", "chiron"],
  "Koenigsegg Sadair’s Spear": ["koenigsegg", "sadair"], "Red Bull F1": ["red bull", "f1"], "Titanic": ["titanic"],
};
// League before Robotics, so "lego league" does not list the LEGO sets.
const BUILD_RULES: Rule[] = Object.entries(KEYS).flatMap(([name, keywords]) => {
  const b = ARHAN_BUILDS.find((x) => x.name === name);
  return b ? [{ keywords, response: [`${b.name.toUpperCase()} — ${b.description}`, b.award].filter(Boolean).join("\n") }] : [];
});

const RULES: Rule[] = [
  ...MODE_RULES,
  ...BUILD_RULES,
  { keywords: ["lego", "legos"], response: `LEGO sets on display:\n${ARHAN_BUILDS.filter((b) => b.category === "lego").map((b) => `— ${b.name}`).join("\n")}` },
  { keywords: ["builds", "build", "projects", "project", "built", "make", "show me", "everything"],
    response: `${ARHAN_BUILDS.length} builds on file:\n${ARHAN_BUILDS.map((b) => `${b.id} — ${b.name}`).join("\n")}\nType the name of any build for a briefing.` },
  { keywords: ["experience", "work", "job", "internship", "intern", "c2s"],
    response: `${INTERNSHIP.role}, ${INTERNSHIP.company} (${INTERNSHIP.when}).\n${INTERNSHIP.summary}\n${INTERNSHIP.parts.map((p) => `— ${p.label}: ${p.text}`).join("\n")}` },
  { keywords: ["award", "won", "win", "trophy"],
    response: AWARDS.map((g) => `${g.source} (${g.kind.toLowerCase()}):\n${g.items.map((i) => `— ${i.name}${i.detail ? ` (${i.detail})` : ""}`).join("\n")}`).join("\n") },
  { keywords: ["service", "volunteer", "volunteering", "community", "hours", "iacs"],
    response: `${HOURS} total community service hours.\n${SERVICE.org}:\n${SERVICE.steps.map((s) => `— ${s.role} (${s.grade})`).join("\n")}` },
  { keywords: ["activities", "activity", "clubs", "club", "leadership", "yearbook", "photography", "aviation", "deca", "badminton", "neuroscience", "medical", "red cross"],
    response: `Leadership and activities:\n${ACTIVITIES.map((a) => `— ${a.name}${a.role ? `: ${a.role}` : ""}`).join("\n")}` },
  { keywords: ["hobbies", "hobby", "fun", "free time", "off duty", "interests", "sports", "soccer", "guitar", "ski", "fortnite", "satisfactory", "baking", "hiking"],
    response: `Off-duty: ${OFF_DUTY.join(", ")}.` },
  { keywords: ["school", "grade", "class", "interlake", "graduate"], response: `${ARHAN.name} goes to ${ARHAN.school}, ${ARHAN.classOf}.` },
  { keywords: ["contact", "email", "phone", "reach", "instagram", "address"], response: `No contact details are listed on this page.` },
  { keywords: ["who is arhan", "about", "who", "arhan", "bio", "operator"], showAbout: true,
    response: `OPERATOR PROFILE — ${ARHAN.name}. ${ARHAN.school}, ${ARHAN.classOf}. ${ARHAN.tagline}` },
  { keywords: ["thank you", "thanks", "thx"], response: `My pleasure. Is there anything else I can assist with?` },
  { keywords: ["help", "commands", "options"],
    response: `Available queries:\n— 'builds', or any build name\n— 'robotics'\n— 'experience'\n— 'activities'\n— 'awards'\n— 'service'\n— 'off duty'\n— Reactor commands: 'red alert', 'stealth', 'overdrive', 'reset'` },
  { keywords: ["hello", "hi", "hey", "sup", "greetings"], response: ARHAN_GREETING },
];

export function arhanReply(input: string): JarvisResponse {
  return RULES.find((r) => r.keywords.some((k) => hasPhrase(input, k))) ?? { response: FALLBACK };
}
