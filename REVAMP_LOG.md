# REVAMP_LOG — unattended session on `revamp-auto` (Dec 10, 2026)

(Final summary goes at the top when the session ends.)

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
