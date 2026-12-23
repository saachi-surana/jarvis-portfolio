# QUESTIONS — decisions taken with a default while you were away

1. **SCROLL cue on phones** — RESOLVED Dec 23: a SCROLL button sits beside the name on phones.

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

## Arhan's page (Dec 23)

9. **Published Dec 23 at your request, without photos.** Still worth checking with Arhan and your parents: It names a high schooler with his
   school and class year, and the sitemap asks Google to index it. Default: indexable, as you asked.
   To make it link-only, set `robots: { index: false }` in app/arhan/layout.tsx and drop the
   sitemap line.
10. **Lego gallery with no photos** — the photo grid is hidden, but the list of set names stays, since
    those are facts you gave me. The Photography section disappears completely without photos.
11. **Titanic and Red Bull F1** are labeled "LEGO"; the four cars are "LEGO Technic". Is the Red Bull
    one Technic too?
12. **"Spirit" (yearbook award)** — shown exactly as you wrote it: "2024 yearbook, Spirit". Is that the
    award category or the yearbook's theme?
13. **Awards wording** — "Pacific Northwest District Championship Finalist, 2024" is labeled a team award.
14. **No link back to your site** from his page, so it feels like his own. Want a small "Built by
    Saachi" line at the bottom?
15. **Share image font** — plain sans, same as yours (question 5). I'd redo both together.
