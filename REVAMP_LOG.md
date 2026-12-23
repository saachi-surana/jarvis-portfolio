# REVAMP_LOG — unattended session on `revamp-auto` (Dec 10, 2026)

## Final summary (read this first)

**Branch:** `revamp-auto` (from `revamp`), pushed. main, dev and revamp untouched; nothing merged.

**Preview:** Vercel builds every push to revamp-auto (all succeeded). Branch URL:
https://jarvis-portfolio-git-revamp-auto-saachi-suranas-projects.vercel.app.
It's behind Vercel Deployment Protection, so you need to be logged in to Vercel to open it
(or turn on a shareable link in the Vercel dashboard to test on other phones).

**Done**
- Step 0: iPhone fixes (svh/lvh + safe areas, boot spacing, SCROLL cue, overlay close in WebKit).
- Chunk 3: one persistent canvas, scroll-scrubbed dive with the operator-card morph. It's a
  pure function of scroll and fully reversible; old locked sequence deleted; layering bugs fixed.
- Chunk 4 (21–26): selective bloom, adaptive DPR, offscreen pause, reduced-motion/low-power path,
  skip link, headings, focus styles.
- Chunk 6 (32, 34, 37, 38): live Seattle weather/pressure, public GitHub stats, dials filter
  projects, all via cached server routes.
- Chunk 5 (28–31): cursor-reactive particles, scroll-velocity response, GLSL plasma core, panel
  scan reveal, project-row glitch hover.
- Chunk 7 (42, 43, part of 41): sitemap, robots, JSON-LD Person, themed 404, OG check, UTM helper,
  Lighthouse CI workflow (passing on GitHub Actions).
- Chunk 8 (44, 46, 47): ⌘K command palette, 2 easter eggs, `/projects/[slug]` pages.
- Polish: splash card aligned to the HUD panel grid, new poster, fixed a real phone layout jump
  (canvas default size).

**Update Dec 23:** Saachi picked the dive; rings/charge were removed, so the comparison links below no longer work.

**Comparing the three transitions:** run `npm run dev`, then open
`http://localhost:3000/` (dive, default), `http://localhost:3000/?transition=rings`, and
`http://localhost:3000/?transition=charge` (press and hold on the splash, or just scroll).
The parameter only works in dev; production always uses the dive.

**Lighthouse (mobile, M4 GPU):**

| | Perf | A11y | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Before (`revamp`) | 50 | 90 | 100 | 100 | 4.9 s | 5,110 ms | 0.004 |
| After (`revamp-auto`) | 99 | 100 | 100 | 100 | 2.3 s | 40 ms | 0 |

**Left to do**
- 27: test on a real iPhone (Safari) and Android (Chrome) via the preview.
- 33 Spotify, 35 WakaTime, 36 visitor ping/city: need keys or accounts.
- 39/40 Vercel Analytics/PostHog: need your accounts. 41 `/resume`: needs a PDF.
- 45 sound and 48 `/now`: skipped per the work order.
- LinkedIn Post Inspector check once saachi.dev points at this deploy.

**Questions:** see QUESTIONS.md (8 items, each with the default I used).

**Re-verify:** `npx tsx scripts/verify.ts <name>` (build + Playwright, all sizes + WebKit iPhone);
`scripts/lighthouse.sh <name>` for mobile Lighthouse.

---

## Setup
- Branch `revamp-auto` from `revamp`. Added devDeps `@playwright/test`, `tsx`; deps `gsap`, `lenis` (for Chunk 3).
- `scripts/verify.ts` (+ `scripts/verify/*`): builds, runs `next start` on :3456, then
  Chromium (swiftshader WebGL) at 1440×900, 1024×768, 768×1024, 393×852 and WebKit with the
  Playwright "iPhone 17" preset (402×874 screen, 402×681 visible viewport = Safari with toolbars).
  Shots: boot, t0/25/50/75/100 of the transition, HUD, open project overlay, reduced-motion top/HUD.
  Scroll cycles: wheel fast, wheel slow, keyboard (Chromium); synthetic touch ×2 + keyboard (WebKit).
  Overlay test (WebKit): open → sticky close; open → history back. Output: `screenshots/<step>/report.json`.
  Usage: `npx tsx scripts/verify.ts <step> [--skip-build] [--only=chromium|webkit]`.
- Limits: Playwright can't do native touch scrolling. The touch test dispatches touchstart/move/end
  and fails if any handler cancels touchmove (a scroll trap), then scrolls by the swipe distance.
  Headless swiftshader renders the bloom as a grey haze and the radar sweep as a solid wedge; that's
  a software-GL artifact (same in baseline), not a site bug.
- Baseline (before changes): WebKit overlay close button 9px above the visible top; touch scroll trapped.

## Step 0 — iPhone fixes
- Splash height: `.splash-stage` = `100lvh + safe-area` so the HUD can't peek out behind Safari's
  toolbar; `--toolbar-gap = 100lvh - 100svh` lifts the name card and boot group above the toolbar.
  `viewportFit: "cover"` so env(safe-area-inset-*) works.
- Boot overlay (`.boot-overlay`): on phones the title/subtitle/divider/boot text are centered in
  the space above the name card (11rem bottom padding) instead of the whole screen.
- SCROLL indicator hidden below 640px (no room beside the 84%-wide reactor).
- Project overlay: positioned on the visual viewport (`lib/useVisualViewportBox.ts`) and the close
  control is a real sticky bar with safe-area top padding. In WebKit it was 9px off-screen before.
- Custom 4px scrollbar now only for fine pointers (WebKit was reserving it on touch emulation).
- Checked: verify run `step0`: everything passes except the touch scroll trap, which is the old
  locked transition (replaced in Chunk 3). Looked at boot / t0 / overlay shots in WebKit.
- Unsure: real iOS 26 toolbar behavior can't be emulated; the lvh/svh approach is the standard fix.

## Chunk 3 — new transition (steps 13–19)
- Architecture: `app/page.tsx` (server component) = SceneLayer (ONE fixed canvas, `next/dynamic`
  ssr:false, aria-hidden, loaded on idle with a static `/reactor-poster.jpg` underneath) +
  ScrollDriver (GSAP ScrollTrigger maps the 150svh `#transition-spacer` to p 0→1; Lenis on
  fine-pointer desktops only, synced via `lenis.on('scroll', ScrollTrigger.update)` + gsap ticker)
  + SplashLayer (fixed boot overlay, OPERATOR_ID card, scroll cue, flash) + HudStage(JarvisHUD).
- State is a pure function of scroll: `lib/scrollProgress.ts` (store), `lib/transitionCurves.ts`
  (pose(p) per variant), `lib/reactorCamera.ts` (splashLayout / hudLayout / placementToWorld).
  No triggers, no jumps, no preventDefault on wheel/touch. HUD is held at the viewport top during
  the transition (translateY(scrollY − d)), then scrolls normally.
- Dive (default): camera flies through the rings into the core (p 0→0.6), a flash hides the swap,
  then the reactor re-forms in the HUD slot and the HUD powers on block by block (`.hud-power`,
  `--hud-on`). The splash OPERATOR_ID card flies to the HUD OPERATOR_ID panel and crossfades.
  Phones: a copy of the OPERATOR_ID panel now sits at the top of the HUD (name first; the card
  lands there). The right-sidebar copy shows on md+.
- One page-wide scroll: sidebars no longer scroll on their own; desktop center column (reactor +
  chat) is sticky; top bar sticky on md+.
- Reactor slot: CenterPanel has a transparent `[data-reactor-slot]`; the canvas places the reactor
  there every frame (same size as the old slot canvas). Ring clicks work through
  `eventSource=document.body`. Rendering stops when p=1 and the slot is off screen.
- Tablet splash: `splashLayout` puts the reactor beside the card (≥48px clearance) or below it on
  tall screens; 1440×900 unchanged (this also covers the Chunk 4 tablet fix).
- Step 19 bugs: drei `<Html>` labels were portaled to <body> → now portaled into the canvas
  wrapper (`useCanvasPortal`) with zIndexRange [5,0], so they sit under panels and can't overflow
  the page. FloatingCard confirmed not rendered anywhere. Footer: every label nowrap, low-priority
  labels drop out on narrow screens. Duplicate clock: footer clock removed (Clock panel keeps it).
  Coordinate side labels hide below 1024px.
- Keyboard: Chromium's native key scrolling stalled after the first press on this layout, so
  `lib/keyboardScroll.ts` handles arrows/Page/Space/Home/End (skips inputs, buttons, modifiers).
- Old code deleted: SplashSection (runSequence, overlay crossfade), ArcReactor.tsx (dual canvas),
  SplashCameraFit, mouseZoneStore.reactorHeight.
- Checked: verify `chunk3-d` passes (all sizes, wheel fast/slow, keyboard, WebKit touch ×2,
  overlay close + history back, reduced motion). Reviewed t0–t100 + HUD shots at 1440/768/iPhone.
- Unsure: First Load JS for / went 66 → ~118 kB (GSAP + Lenis + scene code split). Lighthouse in
  Chunk 4. On phones the reactor follows the HUD slot via rAF, so during fast momentum scroll it
  may trail the HTML by a frame (needs a real-device look). Swiftshader screenshots show a grey
  bloom haze that a real GPU shouldn't.
- Alternates (dev only, `lib/transitionVariant.ts` via `devSearchParam`): `?transition=rings` —
  rings expand outward past the screen while the HUD frames draw in early; `?transition=charge` —
  scrolling (or press-and-hold on the splash, `lib/useHoldToCharge.ts`) spins the reactor up and
  pulls particles in, then it bursts into the HUD. Both are pure functions of scroll, reversible,
  and passed the wheel/keyboard scroll cycles (`screenshots/alt-rings`, `alt-charge`).
  **To compare:** `npm run dev`, then open `http://localhost:3000/`,
  `http://localhost:3000/?transition=rings`, `http://localhost:3000/?transition=charge`.
  Production builds ignore the parameter (always the dive).
- Fix: the splash reactor layout now uses the card's resting rect (it drifted while the card flew).

## Chunk 4 — phones, performance, accessibility (steps 21–26)
- Lighthouse (mobile emulation, `scripts/lighthouse.sh <label>`, headless Chrome on the M4 GPU via
  `--use-angle=metal`). **Before** (`revamp` branch, built in a worktree): perf 50, a11y 90,
  best-practices 100, SEO 100 (LCP 4.9 s, TBT 5.1 s). With software GL it was 49/90.
  **After Chunk 4:** perf 98, a11y 100, BP 100, SEO 100 (LCP 2.2 s, TBT 10 ms, CLS 0.071).
- 22 Selective bloom: threshold 1 + mipmapBlur, multisampling 0; only toneMapped={false}
  emissives above 1 (rings, core) glow. Phones/low-power: bloom only (no CA/vignette).
- 23 Adaptive quality: drei PerformanceMonitor drops DPR to 1 on decline; DPR cap 1.5 on touch,
  1 in low-power; particles 2400 desktop / 1200 phone / 700 low-power.
- 24 Rendering stops when the HUD slot is off screen after the transition; rAF pauses in hidden tabs.
- 25 Reduced motion + low-power (`components/scene/sceneConfig.ts`): software WebGL (SwiftShader,
  llvmpipe) or prefers-reduced-motion → frameloop "demand" (draws on scroll/pointer, 4 fps idle
  tick; none under reduced motion), no dive/flash/spin, shorter 70svh transition, no Lenis.
- Biggest perf win: the live scene now loads after the boot overlay finishes (it hid the splash
  anyway) or on first scroll/pointer/key, with the static poster underneath. Three.js init and
  shader compile were the 0.5–0.7 s long tasks.
- 26 Skip link ("Skip to the portfolio HUD" → #hud), panel labels are now <h2> (same styling),
  CenterPanel is the <main id="main"> landmark with an sr-only heading, global :focus-visible
  outline. 21: phones were already single column; vh → svh/lvh where it matters; cursor CSS is
  fine-pointer only.
- Checked: verify `chunk4-a` passes; screenshots reviewed (1440 t0/hud, iPhone t0).
- Not done: 27 (real iPhone Safari / Android Chrome); needs you on the Vercel preview.
- Note: WebKit headless still renders through software GL, so its shots look a bit hazier.

## Chunk 6 — keyless widgets (32, 34, 37, 38)
- `app/api/weather` (Open-Meteo, revalidate 900 s) and `app/api/github` (public REST, no token,
  revalidate 3600 s). Both are ISR route handlers: visitors hit our cached JSON, never the upstream.
  On error/rate limit they return `{ ok: false }` and the panels keep their original HUD readout.
- Location: WEATHER row = live condition + °F (e.g. "OVERCAST 51°F") + "LIVE // OPEN-METEO".
  Atmospheric: live sea-level pressure (inHg) on the BARO gauge + "LIVE // SEATTLE // OPEN-METEO".
- Diagnostics: HUD names kept, small real labels added: POWER = commits in the last 7 days,
  GRID = PRs opened in 7 days, SHIELD = activity streak (days), COMMS = public repos.
  "LIVE // GITHUB.COM/SAACHI-SURANA" footer. (Build-time values: 16 repos, 7 commits/7d.)
- Dials → filters: NEURAL LINK = ML / AI, QUANTUM CORE = SYSTEMS, STORAGE ARRAY = FULL-STACK.
  Click toggles (aria-pressed); ACTIVE_PROJECTS shows the filtered list with a "[×]" clear button.
  Categories added to lib/projects.ts (see QUESTIONS.md for the mapping).
- Checked: verify `chunk6-b` (new widgetTest: routes 200, ML filter narrows 9 → 5 and clears).

## Chunk 5 — visual upgrades (28–31)
- 28 Particles drift toward the cursor (ray → z=0 plane, transformed into the particle field's
  local space; strength fades ~1.5 s after the pointer stops). Mouse/trackpad only.
- 29 Scroll velocity (ScrollTrigger getVelocity, decays when scrolling stops) speeds up ring spin,
  raises bloom up to +50% and widens chromatic aberration (0.0008 → 0.003).
- 30 Core sphere uses a custom GLSL plasma shader (`components/reactor/coreShader.ts`: fbm
  noise filaments + fresnel rim, output > 1 feeds the bloom). Mode/hover/click logic unchanged
  (maps onto uColor/uIntensity). At its on-screen size (~20 px) it mostly reads as a flickering
  hot core; hover (1.45×) shows more.
- 31 Panels get a one-pass scan line when the HUD powers on (replays on re-entry); project rows
  get a 0.3 s RGB-split glitch on hover/focus. All of it is off under reduced motion; 28/29 are off
  in low-power mode.
- BurstParticles moved to `ArcReactorBurst.tsx` (file length).
- Checked: verify `chunk5-b` passes. Lighthouse mobile: perf 98, a11y 100, BP 100, SEO 100
  (TBT 30 ms).

## Chunk 7 — infrastructure (41 partial, 42, 43; 39/40 skipped)
- 41 UTM: `lib/utm.ts` → `utmLink("linkedin")` builds e.g.
  `https://saachi.dev/?utm_source=linkedin&utm_medium=referral&utm_campaign=portfolio`
  (sources: linkedin, resume, github, email, handshake). First-touch utm_* tags are kept in
  sessionStorage (`jarvis:utm`) for whichever analytics gets enabled. No /resume route (no PDF yet).
  Checked: verify passes with `?utm_source=linkedin&utm_medium=referral`.
- 42 `app/sitemap.ts`, `app/robots.ts` (disallows /api/), canonical "/", JSON-LD Person
  (`components/seo/PersonJsonLd.tsx`: name, url, email, GitHub, LinkedIn, UW, degree; facts from
  `lib/site.ts`), themed 404 (`app/not-found.tsx`, "// ERROR_404 SIGNAL LOST", returns 404).
  OG check: /opengraph-image renders 1200×630, og:image is an absolute https://saachi.dev URL with
  width/height, twitter summary_large_image. Couldn't run LinkedIn's Post Inspector (needs your
  login and the real domain); do that once saachi.dev points at this deploy.
- 43 `.github/workflows/lighthouse.yml` + `lighthouserc.json`: mobile Lighthouse CI on pushes to
  main/revamp/revamp-auto and PRs. Fails on a11y < 95 or SEO < 90; perf < 85 is a warning (CI
  runners render WebGL in software). Reports are uploaded as a workflow artifact (not public storage).
- CI fix (later): the first runs failed because `preset: "perf"` limited Lighthouse to the
  performance category, so a11y/SEO had no score. Removed the preset; the run now passes.
- Checked: verify `chunk7-a` (one WebKit "no WebGL context" note; re-run `chunk7-wk` clean).

## Chunk 8 — extras (44, 46, 47; 45 and 48 skipped)
- 44 ⌘K / Ctrl+K palette (`components/command/*`, commands in `lib/commands.ts`), styled as a
  "JARVIS://" terminal prompt. Also opens from a "// CMD ⌘K" button in the TopBar (md+).
  Commands: navigate (splash, HUD, projects, experience, skills, operator profile), open any
  project overlay (scrolls into the HUD first), project pages, dial filters, email / copy email /
  GitHub / LinkedIn, reactor modes. Arrow keys + Enter, Escape (capture phase, so it doesn't
  trigger Escape-to-home), focus returns to where it was. Panels now carry `data-section`.
- 46 Easter eggs (`components/command/EasterEggs.tsx`):
  1. Konami code (↑↑↓↓←→←→BA) → reactor OVERDRIVE + JARVIS: "Cheat code accepted. Overdrive engaged."
  2. "SELF DESTRUCT" in the palette → RED ALERT, then after 4 s "Self-destruct cancelled. Nice try."
  (The existing "iron man" chat reply is still there.)
- 47 `/projects/[slug]` (9 static pages: jarvis, studysync, notion-planner, query, snip, trafficop,
  stellar-classification, flexnet, bin-sentinel). Built only from lib/projects.ts via the same
  ProjectDetails body as the overlay (h1 on the page); per-page title/description/canonical; in the
  sitemap; "NEXT // <project>" link. The overlay has a new "PROJECT PAGE →" link.
- Checked: verify `chunk8-b` (new paletteTest: ⌘K from the splash, "flexnet" + Enter opens the
  overlay, Escape closes without moving the page, all 9 project pages 200 with an h1).
  Screenshots: palette at 1440, Bin Sentinel page at 393.

## Polish pass
- Contact sheets reviewed at 1440/1024/768/393 + iPhone (WebKit): splash t0, transition 25–100%,
  HUD, overlay, palette, project page, 404. No overlaps or clipped text found.
- Splash card top 64 → 62px so it lines up exactly with the HUD's first left-sidebar panel
  (measured: card 12,62 vs CLOCK panel 12,62 at 1440/1024/768). Nothing else moved.
- Poster (`public/reactor-poster.jpg`) re-cut from a real-GPU (Metal) frame; the old one had
  the software-GL grey haze. 68 KB.
- Real mobile bug found via CLS: the Network panel radar and the Voice waveform `<canvas>`
  rendered at the browser default 300×150 until their effects ran, which briefly made the phone
  layout 472px wide (page zoomed out, then snapped back). Both now get their size in markup.
  Mobile Lighthouse CLS 0.071 → 0.
- Final Lighthouse (mobile): perf 99, a11y 100, best practices 100, SEO 100
  (LCP 2.3 s, TBT 40 ms, CLS 0).
- Checked: verify `polish-a`, `polish-b` pass.

## Arhan's page (Dec 23, branch `arhan-page`)
- New static page at /arhan, sections in the requested order. See CLAUDE.md for where things live.
- The three dials in the ID card illustrate the tagline: a cell, gears, a market chart.
- Added `sharp` (dev) to read photo sizes at build time and clean photos.
- Tested: all sizes + WebKit iPhone, contrast of every text node, 44px tap targets, counter (and static
  under reduced motion), chat phrases, ⌘K, back button. Also with sample photos in a throwaway copy,
  including a sideways phone photo. Lighthouse mobile: 100/100/100/100.
- `scripts/lighthouse.sh` takes `URL_PATH=/arhan`.
