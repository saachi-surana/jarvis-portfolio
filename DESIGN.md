# JARVIS Portfolio — Design System
# Saachi Surana // CS @ University of Washington

---

## Visual Personality

**In three words:** Cinematic. Technical. Alive.

**Adjectives:** sci-fi HUD, Iron Man interface, military-grade, operator terminal, deep space control room
**Anti-examples:** startup SaaS, Tailwind template, glassmorphism blur cards, purple gradient hero, rounded pill buttons, emoji bullets, "innovative solutions for modern businesses" copy, generic dark mode dashboard, shadcn components, centered hero with subtitle + CTA, three-column feature grid

**Reference feel:** The JARVIS UI from Iron Man 3 — but sharper, denser, and running on real data. Every element looks like it *does* something. Nothing is decorative for its own sake. The interface feels like it's actively processing.

**One rule above all:** If it could appear on a generic SaaS landing page, it doesn't belong here.

---

## Text Hierarchy (official — applied everywhere)

| Role | Color | Font | Size | Usage |
|------|-------|------|------|-------|
| PRIMARY | `#ffffff` | Rajdhani 600 | ≥0.88rem | Names, values, titles, headings |
| SECONDARY | `#e3264a` | Space Mono | any | Active labels, company names, status |
| LABEL | `#c2a5ac` | Space Mono | 0.8–0.9rem | Section headers, data row labels |
| BODY | `#e9e0e2` | Rajdhani 400 | 1.05–1.25rem / lh 1.6 | Bios, descriptions, chat responses |
| MUTED | `#b3a3a7` | Space Mono | any | Dates, coordinates, metadata |

**Rules:**
- NEVER use purple or cyan for readable body text
- `#63565a` and `#857579` are too dim for text. Never use `#b3a3a7` for descriptions — use `#e9e0e2`
- Nothing below 0.8rem on the HUD (0.75rem for the TopBar tagline only). Screens ≥1800px scale all rem sizes up
- Add `text-shadow: 0 0 8px rgba(255,255,255,0.08)` to white PRIMARY text in key panels

---

## Color Palette

Burgundy ("Sith") theme, chosen by Saachi Dec 2026. The earlier cyan theme is on
the `revamp-auto` branch. Variable names still say cyan/purple for history.

| Role | Hex | Use |
|------|-----|-----|
| Background | `#000000` / panels `#0e0407`, `#090304` | near-black with a hint of wine |
| Blood red | `#b80f2e` (dim `#7d0a22`) | borders, brackets, glows, graphics. Too dark for text |
| Red text | `#e3264a` | links and a few highlighted values only |
| Dark raspberry | `#8e2a80` (dim `#6e2163`) | second accent; give it a glow (`#b034a0`) on black |
| Raspberry text | `#ba84b8` | JARVIS name, small accents |
| Text | `#ffffff`, body `#e9e0e2` | anything people read |
| Labels / muted | `#c2a5ac` / `#b3a3a7` | section labels, dates |
| Warning | `#ffae2b` | red-alert reactor mode (red is the normal state) |

- No coral, salmon, orange or hot pink. Never lighten the red to make text
  readable; use the ash/off-white text colors instead.
- Deep red and raspberry are too dim for the bloom pass. Reactor glow comes from
  `glowMaterial.ts` (rings, core) and `ReactorHaze.tsx` (background haze).
- The white core must not blend into red (it turns pink): keep the haze dip.

---

## Typography

```css
@import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Rajdhani:wght@300;400;500;600;700&family=Orbitron:wght@400;500;600;700;800;900&display=swap');

--font-display:  'Orbitron', monospace;      /* hero title: J.A.R.V.I.S */
--font-ui:       'Rajdhani', sans-serif;     /* panel headers, labels, body */
--font-mono:     'Space Mono', monospace;    /* data readouts, terminal, coords */

/* Scale */
--text-hero:    clamp(3rem, 8vw, 7rem);
--text-section: clamp(0.6rem, 1vw, 0.75rem);
--text-panel:   1.1rem;
--text-data:    0.8rem;
--text-micro:   0.65rem;

/* Rules */
/* ALL section/panel labels: uppercase, letter-spacing 0.2em or wider */
/* Section markers: "// SECTION_NAME" or "01 — LABEL" */
/* Numbers and data: always Space Mono */
/* Never font-weight 700 on Rajdhani body — use 500 or 600 */
/* No text-transform: capitalize — only uppercase or as-written */
```

---

## Spacing & Shape

```css
--space-1:  4px;   --space-2:  8px;   --space-3:  12px;
--space-4:  16px;  --space-6:  24px;  --space-8:  32px;
--space-12: 48px;  --space-16: 64px;

/* Border radius */
--radius-none: 0px;   /* ALL panels, cards, inputs, buttons */
--radius-sm:   2px;   /* only tiny badges */
/* NEVER use border-radius above 2px on rectangles */
/* No rounded-lg, no rounded-full on anything that isn't a circle */

/* Borders */
--border-panel:  1px solid rgba(184,15,46, 0.25);
--border-active: 1px solid #e3264a;
--border-dim:    1px solid rgba(255,255,255,0.06);

/* Glow — for glow only, never for elevation */
--glow-cyan:   0 0 12px rgba(184,15,46,0.35), 0 0 40px rgba(184,15,46,0.1);
--glow-purple: 0 0 12px rgba(142,42,128,0.3), 0 0 40px rgba(142,42,128,0.1);
```

---

## Layout Rules

HUD dashboard with one page-wide scroll. Content columns are wider than the reactor column.

```
>=1280px: LEFT 29% (about, skills) | CENTER 30% (reactor, chat) | RIGHT 41% (projects, experience)
768-1279px: CENTER 40% | all content 60%.  Phones: name, projects, experience, reactor/chat, the rest
```

Panel structure — every panel uses this pattern:
```css
.panel {
  background: #0e0407;
  border: 1px solid rgba(184,15,46,0.25);
  box-shadow: inset 0 0 8px rgba(184,15,46,0.05);
  padding: 16px;
  position: relative;
}
/* Corner accent — mandatory on featured panels */
.panel::before {
  content: '';
  position: absolute;
  top: -1px; left: -1px;
  width: 12px; height: 12px;
  border-top: 2px solid #e3264a;
  border-left: 2px solid #e3264a;
}
```

Section labels always: `// LABEL_NAME` — Space Mono, 0.65rem, uppercase, cyan-dim

**DO NOT use:**
- Centered layouts for main content
- Full-width hero with headline + subtitle + CTA
- Equal-size card grids
- Horizontal nav bars that look like a website header

---

## Component Style Cues

### Panels
- Flat `#090304` surface, 1px cyan border at 18% opacity
- Corner bracket `::before`/`::after` accents on key panels
- Hover: border → full `#e3264a`, background → `rgba(184,15,46,0.08)`

### Buttons
- Sharp rectangles, 0px border-radius
- Primary: `border: 1px solid #e3264a`, transparent bg, cyan text
- Hover: bg → `rgba(184,15,46,0.08)`, glow activates
- Labels: uppercase, Rajdhani 600, letter-spacing 0.15em
- NO gradient buttons. NO pill buttons. NO shadow buttons.

### Terminal / Chat Input
- Background `#000`, 1px cyan border
- Prefix: `> ` in cyan, blinking cursor
- Font: Space Mono 0.85rem
- Enter to submit — no send button

### Circular Gauges
- SVG `stroke-dasharray` — not CSS border tricks
- Cyan primary, purple secondary
- Numeric readout in Space Mono at center
- Tick marks on outer ring, fill from 0 on load over 1.2s

### Data Rows
- Label: left, Space Mono 0.65rem, muted, uppercase
- Value: right, Rajdhani 600, white or cyan
- Flex row `justify-content: space-between`
- NO `<table>`, NO divider lines between rows

---

## Animations

**Principles:**
- Every animation feels *functional*, not decorative
- Nothing bounces. Nothing elastics. Nothing playful.
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` for reveals, linear for rotation
- Duration: reveals 0.6–0.8s, micro-interactions 0.15–0.25s

**Required:**
1. Arc reactor: continuous multi-ring rotation, Three.js, bloom postprocessing, particles
2. Panel boot sequence: staggered fade+slide on load (left → center → right)
3. Scan line: subtle 1px cyan line sweeping top→bottom on 8s loop (opacity 0.04)
4. Scanline texture: CSS repeating-linear-gradient overlay across full page
5. Typewriter: JARVIS responses type out character by character
6. Gauge fill: 0 → value on page load
7. Waveform: continuous idle sine animation

**DO NOT use:**
- Scroll-triggered reveals (this is a dashboard, not a landing page)
- Parallax scrolling
- Bounce/spring easing
- Page transitions that slide entire views

---

## Copy & Voice

**JARVIS speaks first.** On load, JARVIS initializes with a greeting. No hero headline.

**Format:**
```
J.A.R.V.I.S
"Good evening. You've accessed the portfolio interface of Saachi Surana..."
```

**Labels:** OPERATOR, STATUS, ACTIVE_PROJECTS, LAST_COMMIT, UPTIME, NEURAL_LINK
**Never:** "About Me", "My Projects", "Get In Touch", "Welcome to my portfolio"
**Saachi's role:** `STUDENT // DEVELOPER`
**GitHub:** `saachi-surana`

---

## Projects Reference (for JARVIS chat responses)

The site's real copy is `lib/projects.ts`, and confirmed facts are under Project Facts in CLAUDE.md. If this section disagrees with either, they win.

### 01 — JARVIS
Iron Man-style voice AI assistant for macOS. Wake word "Jarvis" or a mic button in its HUD. Speech-to-text (faster-Whisper), the LLM (Ollama, Llama 3.2), and the voice can all run on-device (Piper TTS or the built-in macOS voice), with ElevenLabs as an optional voice upgrade. Connects to calendar, tasks, Spotify, StudySync, search, and system info (time, Seattle weather), some of which go online, and exposes those skills as MCP tools for Claude Desktop. (Do not mention Notion, Canvas, or Flask.)
**Stack:** Python, Ollama (Llama 3.2), faster-Whisper, ElevenLabs, Piper TTS, MCP
**GitHub:** https://github.com/saachi-surana/Jarvis

### 02 — STUDYSYNC
Study assistant whose AI runs entirely on your laptop. Upload lecture audio/video → faster-Whisper transcribes locally → Llama 3.2 generates structured notes, cheatsheets cross-referenced with past exam PDFs, and practice quizzes with personalized feedback. It can also look up course info from UW's public catalog, so it is not fully offline. Dockerized.
**Stack:** FastAPI, Python, Whisper, Ollama + Llama 3.2, ChromaDB, React + Vite, Docker
**GitHub:** https://github.com/saachi-surana/studysync

### 03 — NOTION-PLANNER
Mac app that puts Google Calendar, tasks (SQLite, synced to Notion), a focus timer, and Spotify in one window. Tabs: Cal, Tasks, Focus (Pomodoro), Music. Quick Add saves a note to Notion from any tab. Electron app with a React renderer. (Not a menu bar app; it does not show Canvas assignments.)
**Stack:** Electron, React, Node.js, SQLite, Notion API, Google Calendar API, Spotify API
**GitHub:** https://github.com/saachi-surana/notion-planner

### 04 — QUERY
Live Q&A platform, a team project built during DubHacks NEXT (a startup incubator, not the DubHacks hackathon). Real-time AI clustering groups audience questions into topics as they come in. Supports polls, word clouds, QR join codes, custom host branding, moderation, post-session reports, and PDF export. Has automated tests (do not give a count). Deployed on Vercel.
**Stack:** Next.js 14, TypeScript, Supabase (Postgres + Realtime), Gemini 2.0 Flash (+ Anthropic fallback), Tailwind
**GitHub:** https://github.com/saachi-surana/query
**Live:** https://query-dubhacks-next.vercel.app

### 05 — SNIP
Production-grade URL shortener with click analytics. Redis-cached redirects (1h TTL), async click logging (IP, country, referrer), QR code generation, JWT + API key auth, per-IP rate limiting (token bucket), OG preview scraping.
**Stack:** Go (Chi router), PostgreSQL, Redis, React + Vite, Docker
**GitHub:** https://github.com/saachi-surana/snip

### 06 — TRAFFICOP
HTTP load balancer in pure Go. Round-robin routing via lock-free atomic counter, per-backend circuit breakers (Closed/Open/HalfOpen), active health checking, automatic failover with retry, per-IP rate limiting, Prometheus metrics, Grafana dashboard (pre-provisioned), live admin API.
**Stack:** Go, Prometheus, Grafana, Docker
**GitHub:** https://github.com/saachi-surana/trafficop

### 07 — STELLAR CLASSIFICATION
1D CNN in PyTorch, 97.16% validation accuracy classifying 100,000 SDSS observations as star, galaxy, or quasar (UW Hsu Lab).
**GitHub:** https://github.com/saachi-surana/UW-PHYS417/blob/main/Lab9_(Stellar_Classification).ipynb

### 08 — FLEXNET
CNN (ShallowConvNet variant) that predicts finger movements from ECoG brain signals (BCI Competition IV dataset 4). Lab research at the UW elementary particle experiment group (Hsu Lab), built as the final project of the lab's ML training on the UW PHYS417 curriculum.
**GitHub:** https://github.com/saachi-surana/FlexNet

### 09 — BIN SENTINEL, 10 — CORAL
See `lib/projects.ts`.

---

## What This Site Is NOT

- Not a landing page or a resume in disguise
- Not a three-column feature grid with a hero and footer CTA
- Not something with a single emoji anywhere in the UI
- Not something that could be mistaken for a Vercel/Tailwind template
- Not something where you can tell Claude built it in 20 minutes

---

## Changelog
- 2026-05-25: Initial design system, full project roster added
- 2026-12-25: Project facts corrected (JARVIS, StudySync, Notion-Planner, Query)
