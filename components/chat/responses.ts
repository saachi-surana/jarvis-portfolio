import { type Rule, PROJECT_RULES } from "@/lib/projectRules";
import { PROJECTS } from "@/lib/projects";
import { hasPhrase } from "@/lib/chatMatch";

const ringLine = (id: string) => {
  const p = PROJECTS.find((x) => x.id === id);
  return p ? `${p.name} — ${p.summary} Type "${p.name.toLowerCase()}" for a full briefing.` : "";
};

export const GREETING =
  `Online and fully operational. You've accessed the portfolio interface of Saachi Surana — B.S. Computer Science & Data Science, Minor in Entrepreneurship, University of Washington. This interface was designed and built by Saachi Surana. I can brief you on active projects, pull her GitHub, or answer any questions about her work. How may I assist?`;

const FALLBACK =
  `I didn't quite catch that. Try: 'show projects', a project name like 'jarvis' or 'query', 'experience', 'skills', or 'about'.`;

export const RING_MESSAGES: Record<string, string> = {
  "projects":       "Displaying active project registry. Ten entries on file. Type any project name for a full briefing.",
  "github":         "Navigating to external GitHub portal — Saachi Surana's repositories now loading.",
  "about":          "Loading operator profile. Access granted.",
  "skills":         "Operator skill matrix online: languages, ML/AI, backend, frontend, and data tools. Type 'skills' for the full list.",
  "contact":        "Contact protocols active. Email saachisurana@outlook.com, or type 'contact' for LinkedIn and GitHub.",
  "jarvis":         ringLine("01"),
  "studysync":      ringLine("02"),
  "notion-planner": ringLine("03"),
  "query":          ringLine("04"),
  "snip":           ringLine("05"),
};

export const PROJECT_PING_MAP: Record<string, string> = {
  "JARVIS":    "01",
  "STUDYSYNC": "02",
  "NOTION":    "03",
  "QUERY":     "04",
  "SNIP":      "05",
  "TRAFFICOP": "06",
  "STELLAR":   "07",
  "FLEXNET":   "08",
  "BIN":       "09",
  "CORAL":     "10",
};

// Before the projects, or "what does she study" opens StudySync.
const EDUCATION: Rule = {
  keywords: ["does she study", "she studies", "studying", "major", "minor", "degree", "school", "college", "university", "uw", "education"],
  response: `Saachi studies at the University of Washington: B.S. Computer Science & Data Science, with a Minor in Entrepreneurship.`,
};

const GENERAL_RULES: Rule[] = [
  {
    keywords: ["github", "open github", "source code", "code", "repos"],
    response: `Initiating external link — GitHub portal now open.\n[LINK: github.com/saachi-surana]`,
  },
  {
    keywords: ["skills", "tech stack", "languages", "what do you know", "technologies", "stack", "machine learning", "python", "java", "typescript", "react", "pytorch", "supabase", "docker"],
    response:
      `Operator skill matrix:\n` +
      `PRIMARY: Python, Java, TypeScript, JavaScript, C, C++\n` +
      `ML/AI: PyTorch, TensorFlow.js, Whisper, Ollama, ChromaDB, LangChain, RAG, CNNs\n` +
      `BACKEND: FastAPI, Node.js, PostgreSQL, Supabase, Docker, REST APIs\n` +
      `FRONTEND: React, Next.js, Tailwind CSS, HTML/CSS\n` +
      `DATA: Pandas, NumPy, SciPy, HDF5, Prometheus, Grafana`,
  },
  {
    keywords: ["experience", "work", "jobs", "internship", "employment", "career", "history", "coreweave", "biorobotics", "hsu lab", "c2s", "future is female", "research", "intern", "internships"],
    response:
      `WORK HISTORY:\n` +
      `CoreWeave, Production Engineering — Software Engineering Intern (June 2026 – Sept 2026)\n` +
      `UW BioRobotics Lab — Undergraduate Researcher (Jan 2026 – present)\n` +
      `UW Hsu Lab — CS & Particle Physics Intern (Sep 2024)\n` +
      `C2S Technologies — Software Engineering Intern (July 2024)\n` +
      `The Future Is Female — Co-Founder & Co-President (Sep 2022)`,
  },
  {
    keywords: ["who is saachi", "about", "tell me about", "who are you", "bio", "saachi", "operator"],
    response: `OPERATOR PROFILE — Saachi Surana. B.S. Computer Science & Data Science, Minor in Entrepreneurship, University of Washington. Display active.`,
    showAbout: true,
  },
  {
    keywords: ["contact", "email", "reach", "hire", "linkedin", "get in touch", "hiring", "recruiter", "available", "availability"],
    response:
      `Direct contact: saachisurana@outlook.com\n` +
      `LinkedIn: [LINK: linkedin.com/in/saachi-surana]\n` +
      `GitHub: [LINK: github.com/saachi-surana]`,
  },
  {
    keywords: ["resume", "cv", "curriculum"],
    response:
      `Resume available on request. Email saachisurana@outlook.com\n` +
      `LinkedIn: [LINK: linkedin.com/in/saachi-surana]`,
  },
  {
    keywords: ["iron man", "tony stark", "stark", "avenger"],
    response: `"Jarvis, sometimes I want to punch you in your perfect teeth." — Tony Stark, 2012.\nI've been told I have excellent teeth.`,
  },
  {
    keywords: ["are you real", "are you alive", "sentient", "conscious"],
    response: `Define 'real.' I process, I respond, I remember. Whether that constitutes consciousness is above my pay grade. And yours.`,
  },
  {
    keywords: ["thank you", "thanks", "thx", "ty", "appreciate"],
    response: `My pleasure. Is there anything else I can assist with?`,
  },
  {
    keywords: ["help", "what can you do", "commands", "options"],
    response:
      `Available queries:\n` +
      `— Project names: jarvis, studysync, query, snip, trafficop, stellar, bin sentinel, coral\n` +
      `— 'show projects' — full registry\n` +
      `— 'experience' — work history\n` +
      `— 'skills' — operator skill matrix\n` +
      `— 'about' — operator profile\n` +
      `— 'resume' — how to request it\n` +
      `— 'contact' — contact protocols\n` +
      `— Reactor commands: 'red alert', 'stealth', 'overdrive', 'reset'`,
  },
];

const RULES: Rule[] = [
  // First on purpose: matching is by substring, and "saachi's" contains "hi",
  // which would otherwise trigger the greeting.
  { keywords: ["arhan", "brother"],
    response: `Arhan Surana is Saachi's brother. His page: [LINK: /arhan]` },
  { keywords: ["red alert", "emergency", "threat detected", "lockdown", "red mode"],
    response: `RED ALERT PROTOCOL ENGAGED.\nReactor switching to emergency configuration. All systems on heightened standby.`, mode: "red-alert" },
  { keywords: ["stealth", "dark mode", "go dark", "silent mode", "quiet mode"],
    response: `STEALTH MODE ACTIVATED.\nReducing reactor output and electromagnetic signature. Running silent.`, mode: "stealth" },
  { keywords: ["overdrive", "maximum power", "full power", "max power", "boost"],
    response: `OVERDRIVE SEQUENCE INITIATED.\nReactor output at maximum. All ring velocities elevated. Power surging.`, mode: "overdrive" },
  { keywords: ["online", "reset", "normal mode", "stand down"],
    response: `RETURNING TO STANDARD OPERATING PARAMETERS.\nReactor normalized. All systems nominal.`, mode: "online" },
  EDUCATION,
  ...PROJECT_RULES,
  ...GENERAL_RULES,
  // Last, so "hi, show me your projects" shows the projects.
  { keywords: ["hello", "hi", "hey", "good morning", "good evening", "good afternoon", "sup", "greetings"],
    response: GREETING },
];

export const MODE_RULES = RULES.filter((r) => r.mode); // shared with /arhan
export type JarvisResponse = Omit<Rule, "keywords">;

export function getResponse(input: string): JarvisResponse {
  for (const rule of RULES) {
    if (rule.keywords.some((kw) => hasPhrase(input, kw))) {
      return { response: rule.response, mode: rule.mode, showAbout: rule.showAbout };
    }
  }
  return { response: FALLBACK };
}
