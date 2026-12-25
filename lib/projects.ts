// Project registry. Sources: project READMEs at github.com/saachi-surana and
// the verified Project Facts in CLAUDE.md. Chat briefings are generated from
// this file (lib/projectRules.ts), so edit copy here only.
export interface Project {
  id: string;
  name: string;
  summary: string;       // one line: what it is
  description: string;   // what it does, plain language
  built?: string[];      // what Saachi built (team projects)
  award?: string;
  team?: string;
  stack: string[];
  github?: string;
  githubLabel?: string;
  live?: string;
  image?: string;        // 16:10 screenshot under /public; omitted = no slot shown
  photos?: { src: string; width: number; height: number; alt: string }[]; // /arhan builds
  category: ProjectCategory; // HUD dial filter (NEURAL LINK / QUANTUM CORE / STORAGE ARRAY)
}

export type ProjectCategory = "ml" | "systems" | "fullstack" | "robotics" | "lego" | "mini"; // last three: /arhan
export const CATEGORY_LABELS: Record<string, string> = {
  ml: "ML / AI", systems: "SYSTEMS", fullstack: "FULL-STACK",
};

export const PROJECTS: Project[] = [
  {
    id: "01", name: "JARVIS", category: "ml",
    summary: "Iron Man-style voice AI assistant for macOS that can run fully local.",
    description: "Say the wake word \"Jarvis\" or press the mic button in its HUD, and it answers using a local LLM (Llama 3.2 through Ollama). Speech-to-text, the LLM, and the voice can all run on-device (Piper TTS or the built-in macOS voice), with ElevenLabs as an optional voice upgrade. It connects to my calendar, tasks, Spotify, StudySync, search, and system info (time and Seattle weather), and exposes those skills as MCP tools so Claude Desktop can use them too.",
    stack: ["Python", "Ollama", "Llama 3.2", "faster-Whisper", "ElevenLabs", "Piper TTS", "MCP"],
    github: "https://github.com/saachi-surana/Jarvis",
  },
  {
    id: "02", name: "STUDYSYNC", category: "ml",
    summary: "Study assistant whose AI runs entirely on your laptop.",
    description: "Upload a lecture recording and it transcribes it locally with faster-Whisper (word-level timestamps), then a local Llama 3.2 model writes structured notes, a cheatsheet cross-referenced with past exams, and practice quizzes with feedback. It can also look up course info from UW's public catalog.",
    stack: ["Python", "FastAPI", "faster-Whisper", "Ollama", "Llama 3.2", "ChromaDB", "SQLite", "React", "Docker"],
    github: "https://github.com/saachi-surana/studysync",
  },
  {
    id: "03", name: "NOTION-PLANNER", category: "fullstack",
    summary: "Mac app that puts my calendar, tasks, focus timer, and music in one window.",
    description: "An Electron app with four tabs: today's Google Calendar events, tasks stored in SQLite and synced to Notion, a Pomodoro focus timer, and Spotify playback controls. Quick Add saves a note to Notion from any tab.",
    stack: ["Electron", "React", "Node.js", "SQLite", "Notion API", "Google Calendar API", "Spotify API"],
    github: "https://github.com/saachi-surana/notion-planner",
  },
  {
    id: "04", name: "QUERY", category: "fullstack",
    summary: "Live Q&A platform where AI groups audience questions by topic as they come in.",
    description: "A team project built during DubHacks NEXT, a startup incubator. Attendees join with a code or QR, ask and upvote questions, and the host sees them clustered into topics in real time. Also supports polls, word clouds, moderation, and post-session reports with PDF export.",
    built: [
      "AI question clustering with the Gemini API",
      "Real-time updates with Supabase subscriptions",
      "The PostgreSQL schema",
      "The host analytics dashboard",
      "Automated tests",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Gemini API", "Tailwind CSS", "Playwright"],
    github: "https://github.com/saachi-surana/query",
    live: "https://query-dubhacks-next.vercel.app",
    image: "/projects/query.jpg",
  },
  {
    id: "05", name: "SNIP", category: "systems",
    summary: "URL shortener with click analytics.",
    description: "A Go backend that serves redirects from a Redis cache, logs every click (country, referrer) in the background, and generates QR codes. Includes JWT and API key auth, per-IP rate limiting, link preview scraping, and a React dashboard for the analytics.",
    stack: ["Go", "Chi", "PostgreSQL", "Redis", "React", "Docker"],
    github: "https://github.com/saachi-surana/snip",
  },
  {
    id: "06", name: "TRAFFICOP", category: "systems",
    summary: "HTTP load balancer written in Go.",
    description: "Spreads incoming requests across backend servers in turn, health-checks them, and stops routing to a failing server (circuit breaker) until it recovers, retrying on another one. Exposes Prometheus metrics with a ready-made Grafana dashboard, plus a live admin API.",
    stack: ["Go", "Prometheus", "Grafana", "Docker"],
    github: "https://github.com/saachi-surana/trafficop",
  },
  {
    id: "07", name: "STELLAR CLASSIFICATION", category: "ml",
    summary: "Neural network that sorts sky objects into stars, galaxies, and quasars.",
    description: "A 1D convolutional neural network in PyTorch, trained on 100,000 Sloan Digital Sky Survey (SDSS) observations. It reached 97.16% validation accuracy. Built at the UW Hsu Lab.",
    stack: ["Python", "PyTorch", "scikit-learn"],
    github: "https://github.com/saachi-surana/UW-PHYS417/blob/main/Lab9_(Stellar_Classification).ipynb",
    githubLabel: "VIEW NOTEBOOK ON GITHUB",
  },
  {
    id: "08", name: "FLEXNET", category: "ml",
    summary: "Neural network that predicts finger movements from brain signals.",
    description: "A CNN (a ShallowConvNet variant) that reads ECoG recordings, electrical signals measured on the surface of the brain, and predicts how each finger is moving. Trained on the BCI Competition IV dataset 4, with uses in brain-computer interfaces and rehabilitation research. Built as part of my research at the UW elementary particle experiment group (Hsu Lab), as the final project of the lab's ML training on the UW PHYS417 curriculum.",
    stack: ["Python", "PyTorch", "braindecode"],
    github: "https://github.com/saachi-surana/FlexNet",
  },
  {
    id: "09", name: "BIN SENTINEL", category: "ml",
    summary: "AI recycling sorter that tells you which bin an item goes in, using your city's rules.",
    description: "Hold an item up to the camera: COCO-SSD spots it in the browser and captures a photo, then Claude identifies it and checks it against your city's full recycling guidelines to decide between recycle, trash, compost, or hazardous. Hackathon demo.",
    built: [
      "The in-browser camera detection with TensorFlow.js and COCO-SSD",
      "A separate RAG pipeline over the same city guidelines (ChromaDB, LangChain, sentence-transformers), used by a test endpoint",
    ],
    award: "Best Use of AI, Anthropic Startup-a-thon. Track award, AI Collective hackathon.",
    team: "Team of 4",
    stack: ["Claude Sonnet", "COCO-SSD", "TensorFlow.js", "ChromaDB", "LangChain", "sentence-transformers"],
    github: "https://github.com/abhay7dev/bin-sentinel",
    githubLabel: "VIEW ON GITHUB (TEAMMATE'S REPO)",
  },
  {
    id: "10", name: "CORAL", category: "fullstack",
    summary: "Group chat bot that finds a time that works for everyone.",
    description: "A team project. Mention @coral in a Discord group with something like \"dinner next weekend\" and it checks everyone's connected Google Calendars, then privately messages each person one time to vote on. If someone who has to be there says no, it tries the next-best time, then posts the final one to the group.",
    built: [
      "Understanding messages in plain language: a Claude classifier with rule-based backups",
      "Attendance and voting rules: who is required or optional, reminders, and limits like \"I can't do Saturdays\"",
      "A browser demo that runs the real bot in a simulated group chat",
      "A script that tests every database migration on a fresh Postgres",
      "Customer research and competitor analysis, plus ideation with the team",
    ],
    stack: ["TypeScript", "Node.js", "Express", "PostgreSQL", "Supabase", "Claude", "Google Calendar API", "Discord"],
    github: "https://github.com/az-di/DH_Next",
    githubLabel: "VIEW ON GITHUB (TEAMMATE'S REPO)",
  },
];

// URL slug for /projects/[slug], e.g. "STELLAR CLASSIFICATION" → "stellar-classification".
export const projectSlug = (p: Project) => p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const projectBySlug = (slug: string) => PROJECTS.find((p) => projectSlug(p) === slug);
