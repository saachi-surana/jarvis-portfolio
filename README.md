# saachi.dev

My portfolio, built as a working JARVIS-style HUD. Live at **[saachi.dev](https://saachi.dev)**.

![Share preview of saachi.dev](https://saachi.dev/opengraph-image)

## What's in it

- **Scroll dive:** scrolling flies the camera through a 3D reactor and into the HUD. It runs in reverse when you scroll back up.
- **JARVIS chat:** ask about my projects, experience or skills. It uses keyword matching, with no AI API behind it.
- **Command palette:** press `Cmd+K` or `Ctrl+K` to jump anywhere or open a project.
- **Live data:** Seattle weather, my public GitHub activity, and your own ping to the site.
- **A page for every project**, like [saachi.dev/projects/query](https://saachi.dev/projects/query).

## Built with

Next.js 14, TypeScript, Tailwind CSS, Three.js (React Three Fiber) with custom GLSL shaders, GSAP ScrollTrigger, Lenis, Framer Motion and Zustand. Deployed on Vercel.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. No API keys needed.

## Checks

```bash
npm run lint
npx tsx scripts/check-chat.ts     # what the chat answers to 28 example questions
npx tsx scripts/verify.ts local   # builds, then tests desktop, tablet and iPhone sizes
```

The last one uses Playwright (`npx playwright install chromium webkit` the first time). It scrolls the whole page both ways, checks for overflow and console errors, tests reduced motion, and makes sure the site still works in a browser without 3D graphics.

## Where things are

| Folder | What it holds |
|---|---|
| `components/scene`, `components/reactor` | The 3D reactor and its shaders |
| `components/panels` | HUD panels |
| `lib/projects.ts` | All project copy, used by the HUD, chat and project pages |
| `lib/transitionCurves.ts` | The scroll dive, as a function of scroll position |

Designed and built by Saachi Surana.
