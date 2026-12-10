# QUESTIONS — decisions taken with a default while you were away

1. **SCROLL cue on phones** — hidden below 640px because it overlapped the reactor. Default: no
   scroll cue on phones. Want a small one under the name card instead?

2. **Project categories for the dial filters** — default mapping: ML / AI = JARVIS, StudySync,
   Stellar Classification, FlexNet, Bin Sentinel; SYSTEMS = Snip, TrafficOp; FULL-STACK = Query,
   Notion-Planner. Change `category` in lib/projects.ts if you'd file any differently.
3. **Diagnostics gauges ↔ GitHub stats** — default: POWER = commits/7d (ring full at 50),
   GRID = PRs opened/7d (full at 10), SHIELD = streak days (full at 30), COMMS = public repos
   (full at 50). Commit counts come from the public events feed (last ~100 events), so they
   can undercount very busy weeks. OK, or prefer different stats?
4. **Vercel Analytics, Speed Insights, PostHog (step 39/40)** — skipped: they need your
   accounts/project settings. Default: leave out until you enable them.
5. **OG image font** — `app/opengraph-image.tsx` (from your earlier OG commit) renders with the
   default sans-serif, not Space Mono/Orbitron. Default: left as-is. Want it re-done in the HUD fonts?
6. **/resume route (step 41)** — needs a resume PDF in /public. Default: skipped; chat still says
   "available on request".
7. **Sound (step 45) and /now page (step 48)** — skipped per the work order. A /now page needs
   your current-focus copy. Default: not built.
8. **Easter egg lines** — wrote two short JARVIS lines for the Konami code and the palette's
   SELF DESTRUCT (see REVAMP_LOG Chunk 8). They're jokes, not facts. Keep, reword, or drop?
