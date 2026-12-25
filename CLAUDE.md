# JARVIS Portfolio — Persistent Context
# Saachi Surana // CS & Data Science @ University of Washington
# Read this file at the start of every session before doing anything.

---
## Communication Style
If anything is unclear — design decisions, content, preferences, or
anything about Saachi — ask before assuming. One question at a time.

## Hard Rules (never break)
- Never open, read, or print `.env` files or any other secrets files.
- Never invent facts about Saachi's work. Every claim on the site must be
  verified. If a detail isn't in this file or a project README
  (github.com/saachi-surana), ask her.
- Ask before committing or pushing.
- Site copy is plain and recruiter-friendly: say what each thing is and does.
  No STAR-story framing, no jargon dumps, no internal codenames.
- Do NOT put the Waymo internship anywhere on the site yet.

## Facts to Keep Exactly
- Name: Saachi Surana (goes by Saachi).
- **No graduation date or class year anywhere on the site** (JARVIS chat, splash
  card and metadata included). Saachi asked for it to be removed; don't add it back.
- Degree: **B.S. Computer Science & Data Science, Minor in Entrepreneurship**.
- GitHub handle shown on site: **saachi-surana** (github.com/saachi-surana).

---

## Project Overview

This is a personal portfolio for Saachi Surana built as a live JARVIS HUD interface.
It is NOT a website dressed up as JARVIS. It IS the JARVIS operating system.
Always read DESIGN.md before making any UI or styling decision.
Audience: recruiters, research labs, peers. Most skim for 30–60 seconds, often
on a phone — content must be findable fast and readable on mobile.

## Stack
- Next.js 14 with App Router, deployed on Vercel
- Tailwind CSS (tokens from DESIGN.md — never override with arbitrary values)
- Framer Motion (panel animations, boot sequence, micro-interactions)
- Three.js + @react-three/fiber + @react-three/drei (arc reactor)
- @react-three/postprocessing (bloom, chromatic aberration, vignette)
- Space Mono, Rajdhani, Orbitron (Google Fonts)
- Zustand (global state: reactor mode, project ping, section highlight, pending chat messages)
- NO Anthropic SDK. NO paid AI API. JARVIS chat = keyword matching only.
- Planned for Chunk 3: GSAP ScrollTrigger (scroll → camera), Lenis (desktop only)

## Non-Negotiable Design Rules
- No border-radius above 2px on any rectangle, ever
- No Inter, Roboto, or system-ui fonts anywhere
- No emojis anywhere in the UI
- No elevation box-shadows — glow only
- No centered hero layout
- No generic button labels (Learn More, Get Started, Click Here)
- All section labels format: // LABEL_NAME in Space Mono uppercase
- Panels use corner bracket ::before/::after accents

## File Length Rule
**Keep all files under 150 lines. Split if exceeded.**
- Large components: extract sub-components or custom hooks
- Shared config: add to lib/constants.ts (colors, durations, reactor config)
- Shared animations: add to lib/animations.ts (Framer Motion variants)

---

## Approved Copy

**Software Engineering Intern, Production Engineering · CoreWeave** (June 2026 – Sept 2026)
> Built an incident remediation coordinator, a tool that shows engineers which parts of the data center an incident affects, from single machines up to whole racks, and coordinates the fixes across them. Also prototyped an AI-SRE: a multi-agent system that pulls the right context from live infrastructure data to help triage incidents automatically.

**Undergraduate Researcher · UW BioRobotics Lab** (Jan 2026 – present)
> Studying how people control their movements in a mouse-tracking task, using control theory to model how they respond to what they see. Right now I'm working out what each person is actually optimizing for, like how they trade off accuracy against effort.

Other experience entries: UW Hsu Lab stays as-is unless Saachi asks; C2S Technologies and
The Future is Female are under Project Facts below.

## Project Facts (verified — confirm final wording with Saachi before publishing)
- **Bin Sentinel** (confirmed by Saachi, Dec 24): AI recycling sorter. COCO-SSD (TensorFlow.js) only spots an item in the browser and captures a photo; Claude Sonnet identifies it and checks it against the city's full recycling guidelines to pick recycle, trash, compost, or hazardous. Saachi built the in-browser camera detection, and a separate RAG pipeline over the same guidelines (ChromaDB, LangChain, sentence-transformers) used by a test endpoint. Never say RAG runs the main scan or that COCO-SSD classifies the item. Won Best Use of AI at the Anthropic Startup-a-thon and a track at an AI Collective hackathon. Hackathon demo. Team of 4.
- **Query**: live full-stack Q&A platform (Next.js, TypeScript, PostgreSQL/Supabase, Gemini API). Saachi built AI question clustering, real-time subscriptions, the PostgreSQL schema, and an analytics dashboard, plus automated tests (she wrote them; they are in a teammate's commits). Never give a test count or say they were all Playwright: the old "78" was 52 database tests plus 26 Playwright ones. A team project built during DubHacks NEXT, a startup incubator (not the DubHacks hackathon). Do not show the team size.
- **StudySync** (confirmed Dec 24): study assistant whose AI runs entirely on the laptop (Python, FastAPI, Ollama, ChromaDB, faster-Whisper with word-level timestamps). Transcribes lectures, generates notes and practice quizzes. It also looks up course info from UW's public catalog, so never say it is fully offline or uses no cloud.
- **FlexNet**: turns ECoG brain signals into finger movements. Lab research at the UW elementary particle experiment group (Hsu Lab); the professor taught ML using the UW PHYS417 curriculum, and FlexNet was the final project. Describe as lab research built on the PHYS417 curriculum.
- **Stellar Classification**: 1D CNN in PyTorch, 97.16% validation accuracy classifying 100,000 SDSS observations as star, galaxy, or quasar (UW Hsu Lab).
- **JARVIS** (confirmed by Saachi): Iron Man-style voice AI assistant for macOS that can run fully local (never just "runs locally": ElevenLabs, calendar, Spotify and search go online). Wake word "Jarvis" or HUD mic button. Local LLM (Ollama, llama3.2); speech-to-text (faster-Whisper), the LLM, and the voice can all run on-device (Piper TTS or the built-in macOS voice), with ElevenLabs as an optional voice upgrade. Connects to calendar, tasks, Spotify, StudySync, search, system info (time, Seattle weather); exposes skills as MCP tools for Claude Desktop. Python. Never mention Notion, Canvas, or Flask.
- **Notion-Planner** (confirmed Dec 24): Mac app that puts calendar, tasks, a focus timer, and music in one window. Tabs in its code: Cal, Tasks, Focus (Pomodoro), Music. It does not show Canvas assignments and is not a menu bar app (its README still claims both; the chat keyword "menu bar" is only for matching).
- **Snip, TrafficOp**: copy taken from their READMEs (Chunk 2); not separately confirmed by Saachi.
- **The Future is Female** (confirmed Dec 24): Bellevue, WA. "STEM education nonprofit teaching technical programming to students across the Seattle area."
- **C2S Technologies** (confirmed Dec 24): worked in a team of five on AgriConnect, an AI/ML prototype that never shipped. Never say she built it independently or took it to production.
- **Coral** (from its repo, az-di/DH_Next, and Saachi's 12 commits there, Dec 25): group chat bot that finds a time for everyone. Team project. She built the Claude message classifier with rule backups, the attendance and voting rules, the browser demo chat, and the database check script. She also did customer research and competitor analysis, and shared the ideation with the team (confirmed by Saachi, Dec 25). Say Discord only: iMessage is in the code but was never confirmed working in a real group. Do not say it was built at DubHacks NEXT unless she confirms.
- **Languages**: list C and C++ as separate items, never "C/C++".
- Never claim LLM fine-tuning.

---

## Arhan's Page (/arhan) — on `main`, no photos yet
His page IS the main site's interface (boot, splash, dive, HUD, chat, palette) running on his content, with his
own gear reactor. Own title, icon, share image. Saachi asked for "more like mine" (Dec 23); don't redesign it apart.
- How: `components/arhan/ArhanApp.tsx` wraps the shared components in `ProfileProvider` (`lib/profile.tsx`).
  `useProfile()` is null on "/", so shared components fall back to Saachi's content. Keep that fallback intact.
  His profile: `lib/arhanProfile.ts`, builds `lib/arhanBuilds.ts`, chat `lib/arhanChat.ts`, panels `components/arhan/Panels.tsx`.
- Copy: `lib/arhan.ts` only, facts from Saachi. No contact info, major, career, or added claims.
  `SERVICE_HOURS` there is the one place to update his hours. (The "no class year" rule is
  Saachi's own; his page does say Class of 2028.)
- Photos: `public/arhan/<folder>/`, found at build time by `lib/arhanPhotos.ts`; a missing file hides
  its slot. Filenames and sizes: `docs/ARHAN_PHOTOS.md`. Run `npx tsx scripts/arhan-photos.ts --fix`
  before committing photos (removes GPS data).
- Reactor: `components/arhan/scene/GearModel.tsx` goes into the shared SceneCanvas/ReactorRig. Its molecules start
  as a cell and re-form as the HUD scrolls (`lib/arhanShapes.ts`, `scene/stage.ts`). No WebGL: `ReactorDrawing.tsx`.
  Cursor: never moves the particles (no push, no pull: Saachi asked), only brightens them, and grows molecules + small gears (`lib/moleculeField.ts`) where the main page
  draws circuits. Ambient dust = the main page's `Particles` with his colors.
  Fixed resolution (`fixedDpr` 1.5, no adaptive switch: it made dots change size) and fine dots: Saachi wants it clean, not busy.
  `ReactorDrawing` only shows without WebGL or scripts, never while loading. The jet is `lib/arhanJet.ts`.
- Style: `app/arhan/arhan.css` only sets `--accent*` (indigo #3820d8 instead of raspberry). #740505 and #3820d8
  are borders and glows, never text. Reds stay deep (no coral).
- Main site only gained: a chat rule (must stay FIRST in RULES, "saachi's" contains "hi"), a ⌘K entry,
  same-tab links in chat for URLs starting with "/", and a sitemap line.
- Tests: `scripts/verify/arhanTest.ts` (part of `scripts/verify.ts`) and `scripts/check-chat.ts`.

## Current Step
LIVE SITE = burgundy theme on `main` (Dec 23, 2026). The original cyan site is also on branch `revamp-auto`.
RED/BLUE SWITCH: top-right corner (`components/ui/ThemeSwitch.tsx`), red is the default, choice kept in localStorage.
  Blue mode = bright cyan + dark circuit-board green, green cursor circuits (Saachi's pick Dec 23; not deep blue, no purple).
- Table rows are [as written, blue theme, brighter red]. The red theme shows the third value; `/arhan` shows the first. See-through reds are
  also multiplied by `--glow` (1.8) because red looks dimmer than cyan (Saachi asked Dec 23 for red to glow like blue; no coral, no hot pink).
- Write colors in the source as their first (original red) value. `postcss-theme.cjs` turns the ones in `lib/themeTokens.json` into CSS variables; a new
  color needs a pair there or it stays red in the blue theme. Inline styles: `rgb(var(--c-red) / 0.35)`. Canvas: `useRgb()` in `lib/theme.ts`.
- Reactor colors per theme: `components/reactor/palette.ts`. Both have a white-hot center, warm white in red (Saachi asked, with thick ring glow; all other whites in the red theme are warm too, token `white`); red keeps `bloom` low and no green in
  its reds, or the rings turn orange and the haze pink. `/arhan` never turns blue. Test: `scripts/verify/themeTest.ts`.
Colors: see DESIGN.md. HUD stats around the reactor = components/reactor/ReactorReadouts.tsx.

REVAMP (unattended session Dec 10, branch `revamp-auto`, see REVAMP_LOG.md + QUESTIONS.md).
Step 0 iPhone fixes DONE. Chunk 3 DONE (dive only; Saachi picked it Dec 23, rings/charge prototypes deleted).
Chunk 4 DONE except 27 (real devices). Chunk 6 keyless widgets DONE (32, 34, 37, 38). Chunk 5 DONE. Chunk 7 DONE (39/40 skipped, need accounts). Chunk 8 DONE (44, 46, 47; 45 sound + 48 /now skipped). Polish pass DONE. Left: 27 real devices, 33/35/36 (need keys), 39/40 (accounts), 41 /resume (needs PDF), 45, 48. See QUESTIONS.md. Verify every step with `npx tsx scripts/verify.ts <step>`.

What is left, and who it is waiting on: docs/NEXT_STEPS.md.

## Revamp Plan (Dec 2026)

Update status as you go: [ ] → [IN PROGRESS] → [DONE]

### Chunk 1 — Fix wrong content
- [DONE] 1. ExperiencePanel: CoreWeave → title, dates, copy from Approved Copy (also check OperatorOverlay, FloatingCardContent, responses.ts for duplicates of experience text)
- [DONE] 2. ExperiencePanel: BioRobotics copy from Approved Copy (same duplicate check)
- [DONE] 3. LocationPanel: SEASON computed from current date, not hardcoded ("SPRING 2026")
- [DONE] 4. OperatorIDPanel + any other GitHub references: show saachi-surana, link github.com/saachi-surana
- [DONE] 5. OperatorPanel: MAJOR → Computer Science & Data Science
- [DONE] 6. Add Entrepreneurship minor: MINOR row in AboutPanel and OperatorPanel; add to JARVIS greeting and "about" responses

- Chunk 1 notes: Location panel row is QUARTER (not SEASON), from the UW registrar calendar hardcoded in lib/quarter.ts (2026–27 + 2027–28; quarter = instruction start → end of finals, breaks fill the gaps; outside the table falls back to meteorological season, named AUTUMN not FALL). Computed client-side after mount in Seattle time because "/" is statically prerendered. Dev-only `?date=YYYY-MM-DD` override (stripped from prod builds). Test: `npx tsx scripts/check-quarter.ts`. Add the 2028–29 calendar before Sep 2028. CoreWeave displays as SOFTWARE ENGINEERING INTERN // COREWEAVE // PRODUCTION ENGINEERING (chat reply: "CoreWeave, Production Engineering — Software Engineering Intern"). (FloatingCard files deleted Dec 23.) Footer degree text is "CS & DATA SCIENCE @ UW". `npm run lint` works and runs in CI. Chat matching is whole-word; test with `npx tsx scripts/check-chat.ts`.

### Chunk 2 — Recruiter essentials
- [DONE] 7. Splash: "SAACHI SURANA" large and visible from the first frame (currently only small "BUILT BY" text after boot); brighten "JUST A RATHER VERY INTELLIGENT SYSTEM" subtitle (nearly invisible)
- [DONE, resume deferred] 8. TopBar: // CONTACT (mailto saachisurana@outlook.com) is in. Resume DEFERRED: no button; chat says "available on request".
- [DONE] 9. Audit lib/projects.ts + ProjectOverlay content against Project Facts; fill in one-liner, stack, what she built, links, screenshot/GIF for each
- [DONE] 10. Make it obvious project rows are clickable (affordance/hover state)
- [DONE] 11. JarvisChat: suggestion chips (projects, resume, experience) so visitors know what to type
- [DONE] 12. SkillsPanel: replace bars with grouped tags

- Chunk 2 notes: SplashIdentity.tsx = OPERATOR_ID card (≥640px) aligned with the HUD left sidebar's first panel (left 12px, top 64px = TopBar 52 + sidebar padding 12), plain text, z-[60] so it shows over the boot overlay from frame 1; phones (<640px) = compact bottom readout, short subtitle "CS & DATA SCIENCE @ UW"; position via `.splash-id` in globals.css; position via `.splash-identity` in globals.css (24vh up on ≥640px, near bottom on phones with a dark gradient scrim and short subtitle "CS & DATA SCIENCE @ UW"). Splash coordinate labels hide <640px (DataLabels hideAllOnMobile); HUD side labels ALT/SEC hide <640px. Project copy lives only in lib/projects.ts (summary, description, built, award, team, image, githubLabel); chat briefings + ring messages are generated from it (lib/projectRules.ts). Overlay body = ProjectDetails.tsx (screenshot only renders when `image` is set; none yet). Chips = ChatSuggestions.tsx (PROJECTS/EXPERIENCE/SKILLS/CONTACT). Skills = grouped tags mirroring the "skills" chat reply (BarGauge now unused). Contact email is saachisurana@outlook.com everywhere (UW/CS emails removed). Cursor: native CSS `cursor: url(/cursor-crosshair.svg) 12 12, crosshair` on fine pointers only; CustomCursor.tsx deleted. Project ping = 1.2s `project-ping` keyframes (PING_MS in ProjectsPanel must match). Projects header hint "SELECT TO OPEN" shows on panel hover only. TopBar: // CONTACT always visible; subtitle hidden <md, version + SYSTEM ONLINE hidden <lg. Facts confirmed by Saachi: Bin Sentinel team of 4; Query built during DubHacks NEXT (startup incubator, NOT the DubHacks hackathon; team size not shown). From READMEs: Stellar link = UW-PHYS417 notebook; Bin Sentinel repo = abhay7dev/bin-sentinel; JARVIS copy dropped unverified Notion/Canvas/Flask. app/layout.tsx metadataBase uses saachi.dev (from Saachi's OG commit), left as-is. Splash layouts A/B and the ?layout= switch were removed (Saachi picked C); lib/devParams.ts devSearchParam stays for ?date=. BOOT_TITLE_CLASS (components/effects/bootTitle.ts) is the boot title class. Measured (analytic reactor radius 3.37 units × vh/7.927): the card clears boot text, coords and reactor at 1440x900 and 1024x768 (tight at 1024: ~17px); tablet widths 640–1023 with a tall viewport (e.g. 768x1024) still overlap because the desktop reactor is wider than the screen there; on phones (<640px) the splash reactor is scaled down: lib/reactorCamera.ts splashCameraZ() pulls the camera back so the outer ring spans ~84% of the width (393x852: z≈18.65, ring bottom 591px, 127px clear above the name; 375x667: 42px clear); SplashCameraFit.tsx applies it inside the Canvas; desktop stays z=8.5. The mobile scrim was removed. SplashSection's landing scale uses splashCameraZ()/HUD_Z instead of the fixed 8.5/7.2 (one-line change so the phone hand-off isn't mis-sized; not otherwise tuned, Chunk 3 replaces it). ArcReactor's // OPERATOR button moved to ArcReactorOperatorButton.tsx to keep ArcReactor under 150 lines. Boot line 2 is now "OPERATOR PORTFOLIO SYSTEM"; boot overlay has 20px side padding, title clamp(1.5rem,7vw,6rem). // CONTACT = ContactButton.tsx: copies the email (clipboard API, execCommand fallback), HUD toast "// EMAIL COPIED" (portaled to document.body with z-[2147483000] so it escapes JarvisHUD's transform-gpu stacking context and sits above drei Html labels) with OPEN MAIL APP mailto + [ESC]; Escape handled in capture phase so it doesn't trigger TopBar's Escape-to-home. Cursors: crosshair default; links/buttons use target-lock reticle (public/cursor-target.svg + -2x.svg, image-set, pointer fallback). "SELECT TO OPEN" hint removed.

### Chunk 3 — Rebuild the splash→HUD transition (one persistent scene)
Context: the current single-URL version uses TWO canvases (splash + HUD,
alternately paused), a scroll-locked runSequence (preventDefault on
wheel/key/touch), a fixed transparent overlay reactor crossfaded onto the
measured HUD reactor, and `transform-gpu` on JarvisHUD to contain fixed
overlays. It works but is fragile and still causes overlay/layering bugs.
Target architecture (Option A): one route, ONE fixed canvas behind normal
scrolling HTML, camera driven by scroll progress.
- [DONE] 13. One persistent canvas via `next/dynamic` with `ssr: false`, `aria-hidden`
- [DONE] 14. Name, headings, projects, experience stay server-rendered HTML outside the canvas component
- [DONE] 15. Static `<img>` poster of the reactor first (counts for LCP), then load Three.js once the hero is visible
- [DONE] 16. GSAP ScrollTrigger maps scroll 0→1 to the new transition (see direction below) and then to a drift/tint change per HUD section. Fully replaces runSequence + overlay crossfade + dual canvases
- [DONE] 17. Lenis on desktop only; sync with `lenis.on('scroll', ScrollTrigger.update)` + GSAP ticker; no scrollerProxy. (Caps at 60fps on Safari; lags with position:fixed on older macOS Safari)
- [DONE] 18. One page-wide scroll — no independently scrolling sidebars
- [DONE] 19. Fix layering bugs seen on the live site (Dec 9): ArcReactorLabels (drei Html: coords/ALT/SEC) render above panels and overlap the Experience card; Experience appears twice (FloatingCard over reactor + right column — verify the FloatingCard removal was actually deployed); footer text wrapping (// RESTART, operator line); duplicate footer clock
- [DONE] 20. One short pinned "panels power on" beat (< ~1 viewport). Pinning is jittery on mobile; `normalizeScroll` breaks long-press on links — keep it minimal
- BRANCHES: Chunk 2 + 3 work happens on `revamp` (branched from main after Chunk 1). `dev` holds an older, UNMERGED fake-scroll / Lusion-style experiment (components/effects/FakeScroll.tsx, lib/scrollStore.ts; it also deletes FloatingCard, ChevronHints, mouseZoneStore). Look at it as reference for Chunk 3 (`git show dev:components/effects/FakeScroll.tsx`), but don't merge it and leave dev untouched.
- DIRECTION FROM SAACHI: the current locked transition only exists because it was the version that didn't break. She does NOT want to keep it. She wants a new transition that's more interactive and even cooler. Not being skippable is not a requirement. Replace it fully; don't try to preserve or patch the old sequence.
- Transition ideas to prototype and show her (ask which direction she likes before building it out fully):
  - Scroll-scrubbed dive: scrolling flies the camera through the rings into the core, and the HUD powers on around you as you come out the other side. Scrolling back up reverses it.
  - Rings become the HUD: as you scroll, the outer rings detach, flatten, and slide out to become the panel frames and borders.
  - Hold to power up: press and hold (or keep scrolling) to charge the reactor (spin, glow, particles pulled inward), and on release it bursts and the HUD assembles. Scroll still works as a fallback so nobody gets stuck.
  - Cursor-driven: particles and rings react to the cursor throughout the transition, so it feels alive instead of just playing back.
  - Operator card morph: the splash OPERATOR_ID card (top-left) flies/morphs into the HUD's OPERATOR_ID panel at the top of the right sidebar during the transition, scrubbed by scroll, and reverses on scroll up. The splash card already shares the HUD panel styling and inset to make this read as one object.
  - Any of these can combine; the scroll-scrubbed dive is the safest base.
- Whatever she picks must work on phones (touch scroll), respect prefers-reduced-motion, and never trap scroll.
- MUST scroll both ways: scrolling up must work at every point and play the transition in reverse, all the way back to the splash. The current version breaks on scroll-up because it's a one-way event (a trigger fires, the page jumps into the HUD, and the HUD wrapper is `md:h-screen md:overflow-hidden` with sidebars that scroll on their own, so wheel events get swallowed instead of scrolling the page). The fix is structural: the transition state is a pure function of scroll position (no triggers, no jumps, no preventDefault), and there's one page-wide scroll (step 18). Test: scroll down and back up repeatedly, fast and slow, with trackpad, mouse wheel, keyboard, and touch.

### Chunk 4 — Phones, performance, accessibility (build alongside Chunk 3)
- [DONE] 21. Responsive: single stacked column on small screens, `dvh` not `vh`, hide CustomCursor on `(pointer: coarse)`
- [DONE] 22. Selective bloom: threshold 1, glowing materials `toneMapped={false}` pushed above 1, `mipmapBlur`, `multisampling={0}`, short merged effect chain, no AO/DoF
- [DONE] 23. Adaptive quality: R3F `PerformanceMonitor` or drei `AdaptiveDpr`; DPR cap ~1.5 on phones; fewer particles on mobile
- [DONE] 24. Pause rendering when tab hidden or canvas off screen
- [DONE] 25. `prefers-reduced-motion`: scene resolves to final state + plain HUD (also the low-power fallback)
- [DONE] 26. Skip link, semantic headings, visible focus states, better contrast on dim teal labels
- [ ] 27. Test on real iPhone Safari + Android Chrome via Vercel preview URLs

### Chunk 5 — Visual upgrades
- [DONE] 28. Particle field flows toward the cursor
- [DONE] 29. Scroll velocity drives ring spin, bloom intensity, slight chromatic aberration
- [DONE] 30. Custom GLSL shader for the energy core
- [DONE] 31. Glitch/scanline reveals on panel edges; hover effects on project cards

### Chunk 6 — Real data in HUD widgets (keep HUD names, add a small real label)
- [DONE] 32. Location + Atmospheric: live Seattle weather/pressure from Open-Meteo (no key)
- [ ] 33. VoicePanel: Spotify now playing; waveform animates while playing
- [DONE] 34. DiagnosticsPanel: GitHub stats (commits this week, PRs, streak, repos)
- [DONE] 35. VitalsPanel: real Lighthouse scores (lib/lighthouse.ts; re-measure after big changes)
- [DONE] 36. NetworkPanel: visitor's real ping to the API + city from Vercel request headers
- [DONE] 37. OrbitalDisplays (NEURAL LINK / QUANTUM CORE / STORAGE ARRAY): become project category filters (ML, systems, full-stack)
- [DONE] 38. All fetching in cached server route handlers (revalidate) — keys never reach the client

### Chunk 7 — Infrastructure (later)
- [ ] 39. Vercel Analytics + Speed Insights
- [ ] 40. PostHog events: resume clicks, project opens, chat messages
- [PARTIAL] 41. `/resume` route that logs then redirects to the PDF; UTM-tagged links (UTM helper DONE; /resume deferred until there's a PDF)
- [DONE] 42. Sitemap, JSON-LD Person schema, OG image check on LinkedIn, themed 404
- [DONE] 43. Lighthouse in CI

### Chunk 8 — Extras
- [DONE] 44. ⌘K command palette styled as the JARVIS terminal
- [ ] 45. Optional sound, off by default
- [DONE] 46. Easter eggs
- [DONE] 47. Full project pages at `/projects/[slug]` (built from lib/projects.ts, no MDX)
- [ ] 48. `/now` page

---

## Lessons Learned (do not reintroduce)
- `html { overflow: hidden }` in globals.css kills page scrolling.
- Scroll listeners that force-reset scrollY cancel the user's first scroll.
- `scrollIntoView()` scrolls the WINDOW too — JarvisChat must scroll its own list container (`listRef.scrollTop = scrollHeight`), or the greeting yanks the page into the HUD.
- Locking the page with `documentElement.style.overflow='hidden'` hides the scrollbar → horizontal layout shift.
- Two Three.js canvases rendering at once = lag.
- Opaque canvas backgrounds and Vignette create a black box when overlaid.
- Measuring element rects once at mount (while off-screen) gives wrong values — recompute on scroll/resize.
- Running `next build` while `next dev` is running overwrites .next and the dev page 404s its chunks — stop dev (or `rm -rf .next`) and restart.
- Saachi disliked the mouse-zone FloatingCards — don't bring them back.

## Key Architecture Notes (post-Chunk 3: some bullets below are historical)
- CHUNK 3 ARCHITECTURE: app/page.tsx (server) = SceneLayer (one fixed canvas, components/scene/*,
  poster img under it) + ScrollDriver (ScrollTrigger + Lenis desktop, writes lib/scrollProgress)
  + SplashLayer (boot, card, cue, flash) + #transition-spacer (150svh) + HudStage(JarvisHUD).
  Visuals = pose(p) from lib/transitionCurves.ts. Reactor placement: lib/reactorCamera.ts
  (splashLayout / hudLayout / placementToWorld); HUD slot = [data-reactor-slot] in CenterPanel.
  Keyboard scroll: lib/keyboardScroll.ts. drei Html must use useCanvasPortal (else lands in body).
  SplashSection/runSequence/ArcReactor.tsx/SplashCameraFit were deleted.
- State management: Zustand store at lib/store.ts (reactorMode, pingProjectId, highlightSection, pendingMessage, showAbout)
- Panel highlight system: Panel.tsx accepts sectionId prop → reads highlightSection from Zustand → pulses glow
- Ring→section map: outer 5 rings = PROJECTS/GITHUB/ABOUT/SKILLS/CONTACT; inner 5 = JARVIS/STUDYSYNC/NOTION-PLANNER/QUERY/SNIP
- Reactor mode keywords: "red alert"/"stealth"/"overdrive"/"online"/"reset" in chat → setReactorMode in store
- Ring click → queueMessage(RING_MESSAGES[sectionId]) → JarvisChat watches pendingMessage → types it out
- Panel ping: JarvisChat scans responses for project names via PROJECT_PING_MAP → pingProject(id) → ProjectsPanel flashes .pinged for 700ms
- OperatorOverlay: slides up from bottom of CenterPanel; triggered by "View profile" in the OPERATOR_ID card (ProfileButton.tsx; the old "// OPERATOR" label on the reactor was removed, Saachi disliked it) OR "about" keyword in chat; ESC/click-outside closes
- Projects: 10 entries (01–10) in lib/projects.ts; rules in lib/projectRules.ts; responses in components/chat/responses.ts
- Right sidebar order: OperatorID → Projects → Experience → Vitals → Network
- Column widths live in `.hud-grid` (globals.css): content is wider than the center by request (Dec 23); phones show projects + experience first
- Left sidebar order: About → Skills → Clock → Location → Operator → Diagnostics → Voice → Atmospheric
- ROUTING: SINGLE URL. "/" = SplashSection (100vh) stacked above JarvisHUD (100vh, skipBoot). /hud redirects to "/" (307).
- JarvisHUD root: `relative isolate transform-gpu` (containing block for fixed overlays — on phones that makes `fixed` relative to the multi-screen HUD). ProjectOverlay and the contact toast are therefore portaled to document.body. ProjectOverlay pushes a history entry on open (back gesture closes it; all close paths call history.back(), popstate closes; state is spread from history.state so Next's router keeps working); sticky [×] CLOSE (44px), bottom label hides [ESC] on hover:none devices. SplashIdentity hides itself once scrollY > 0.5×innerHeight (on iOS the 100vh splash is taller than innerHeight, so a strip of it stayed above the HUD).
- SplashSection.runSequence: scroll-locked exit sequence; overlay reactor lands on HUD reactor via measured reactorCenter/reactorHeight from mouseZoneStore; tunables Z_RATIO, EXIT_MS. (To be replaced in Chunk 3.)
- ArcReactor props: fullScreen (camera z=8.5, bloom 3.0, 3000 particles, nav disabled), paused (frameloop never), transparent (alpha canvas, no Vignette), spinningUp
- Zone-based tilt: tiltMult = zone!=="IDLE" ? 0.42 : 0.28; mouseZoneStore IDLE_RADIUS=200px, atan2 zones, 400ms debounce
- TopBar "// HOME" + Escape → smooth scroll to top. BottomBar "// RESTART" (md+ only) → scroll to top.

- DEC 23 ADDITIONS: ScrollIndicator = clickable "SCROLL TO ENTER" plate with a progress line (bottom right on phones). HUD reveal = `.hud-power`/`.hud-item` CSS driven by an eased --hud-on (HudStage); don't add time-based framer reveals to the sidebars, they fought the scroll fade. CircuitCursor + lib/circuitField.ts = cursor circuit traces (route to the reactor on the splash, dimmed over text). /projects/[slug] = full-screen ProjectPageBody + ProjectDial.

(Update "Current Step" and the checklist every time you finish a step so context can be restored.)

---

## If Context Is Lost Mid-Session
1. Read this file (CLAUDE.md)
2. Read DESIGN.md
3. Run `find . -name "*.tsx" -o -name "*.ts" | grep -v node_modules | head -60` to see what exists
4. Check "Current Step" and the Revamp Plan checklist, and continue from there

---

## History (completed sessions — reference only)

### Original Build — DONE
Scaffold, three-column layout, arc reactor (8+ rings, bloom, particles), boot
sequence, left/right sidebars, JARVIS chat (keyword matching, typewriter),
custom cursor + scanlines, mobile single-column degradation, Lighthouse 85+.

### Single-URL Scroll Session — DONE
Replaced the two-page (/ splash → router.push → /hud) architecture with one URL,
built fresh from commit 120da28a after earlier "combine" commits broke scrolling.
SplashSection.tsx (100vh, normal flow) + JarvisHUD wrapper (`relative isolate
md:h-screen md:overflow-hidden`); /hud → redirect("/"); safe inline script in
layout.tsx sets scrollRestoration='manual' + scrollTo(0,0) only. Added scroll-
locked hand-off sequence, single-canvas-at-a-time pausing, transparent overlay
reactor with measured landing (reactorCenter/reactorHeight, Z_RATIO), removed
FloatingCards from CenterPanel. Build: / = 63.5kB/151kB, zero TS errors.

### Enhancement + Interactive Features Sessions — DONE
Authorship clarity; ring navigation (hover labels, click → JARVIS message +
sidebar highlight, GITHUB opens profile, ABOUT opens OperatorOverlay); reactor
modes via chat; panel ping; GlitchTitle RGB split every 15–20s; particle burst
on core click (100 particles, color matches mode); responses.ts split.

### Content Update Session — DONE
AboutPanel and ExperiencePanel added; BIN SENTINEL added as project 09; chat
responses updated (skills, about, resume, contact, experience).

### Modularity Refactor Session — DONE
lib/constants.ts and lib/animations.ts; ArcReactor split into 6 files;
BootSequence → useBootSequence hook; OrbitalDisplays and OperatorOverlay split.
All files ≤ 150 lines.

### Cinematic HUD Density Session — DONE
48-segment casing ring, tick marks, radar sweep shader, floating HTML data
labels (coords/ALT/SEC), 2000 particles, bloom 2.5; OrbitalDisplays; scanline
and panel glow tweaks; TopBar subtitle + scan line.

### Readability & Visual Polish Session — DONE
DESIGN.md text hierarchy (PRIMARY/BODY/LABEL/MUTED); panel bg #070d0d, border
0.25; DataRow, BarGauge, ProjectsPanel, ExperiencePanel, ChatMessage, AboutPanel,
OperatorIDPanel, ProjectOverlay color/typography updates.

### Mouse Zone Navigation Session — DONE (FloatingCards later removed)
mouseZoneStore, ChevronHints, reactor tilt by zone. FloatingCard/
FloatingCardContent built, then removed from CenterPanel at Saachi's request.

### Splash → HUD Routing Session — SUPERSEDED by Single-URL
### Favicon Session — DONE (arc reactor favicon.svg; title "Saachi Surana")
### Splash Spin-Up Session — DONE (ScrollIndicator; spin-up/shake/exit states)
### Splash/HUD Polish Session — DONE (fullScreen reactor props; TopBar // HOME)
### Polish Session — DONE (relative skill bars; OperatorOverlay; // OPERATOR label)
