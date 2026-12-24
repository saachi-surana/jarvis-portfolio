// End-to-end visual + behavior check against the production build.
// Usage: npx tsx scripts/verify.ts <step> [--skip-build] [--dev] [--only=chromium|webkit] [--query=?x=y]
import { mkdirSync, writeFileSync } from "node:fs";
import { chromium, webkit, devices } from "@playwright/test";
import { startServer, stopServer, BASE } from "./verify/server";
import { takeShots, reducedMotion, type Target } from "./verify/shots";
import { noWebGL } from "./verify/noWebGL";
import { scrollCycle } from "./verify/scrollTest";
import { overlayTest } from "./verify/overlayTest";
import { widgetTest } from "./verify/widgetTest";
import { paletteTest } from "./verify/paletteTest";
import { arhanShots, arhanReducedMotion, arhanLinks } from "./verify/arhanTest";
import { themeTest } from "./verify/themeTest";
import { watchConsole, waitForBoot } from "./verify/helpers";

const args = process.argv.slice(2);
const stepName = args.find((a) => !a.startsWith("--")) ?? "manual";
const skipBuild = args.includes("--skip-build");
const dev = args.includes("--dev");
const only = args.find((a) => a.startsWith("--only="))?.split("=")[1];
const query = args.find((a) => a.startsWith("--query="))?.slice(8) ?? "";
const dir = `screenshots/${stepName}`;
mkdirSync(dir, { recursive: true });

const DESKTOP: Target[] = [
  { name: "c1440", options: { viewport: { width: 1440, height: 900 } } },
  { name: "c1024", options: { viewport: { width: 1024, height: 768 } } },
  { name: "c768", options: { viewport: { width: 768, height: 1024 } } },
  { name: "c393", options: { viewport: { width: 393, height: 852 }, hasTouch: true } },
];
// iPhone 17 preset: 402×874 screen, 402×681 visible viewport (Safari toolbars).
const IPHONE: Target = { name: "wk-iphone17", options: { ...devices["iPhone 17"] } };

async function main() {
  const fails: string[] = [];
  const notes: string[] = [];
  const server = await startServer(skipBuild, dev);
  try {
    if (only !== "webkit") {
      await noWebGL(dir, fails);
      const b = await chromium.launch({
        // Real GPU via Metal (Apple Silicon). Software GL would take the low-power path.
        args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"],
      });
      for (const t of DESKTOP) await takeShots(b, t, dir, fails, notes, query);
      await reducedMotion(b, DESKTOP[0], dir, fails, notes);
      for (const t of DESKTOP) await arhanShots(b, t, dir, fails, notes);
      await arhanReducedMotion(b, DESKTOP[0], fails, notes);
      await themeTest(b, dir, fails, notes);
      const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      watchConsole(page, "c1440-scroll", fails, notes);
      await page.goto(`${BASE}/${query}`);
      await waitForBoot(page);
      await page.mouse.move(720, 450);
      for (const m of ["wheel-fast", "wheel-slow", "keyboard"] as const) await scrollCycle(page, m, "chromium", fails);
      await widgetTest(page, fails, notes);
      await paletteTest(page, fails);
      await arhanLinks(page, fails);
      await ctx.close();
      await b.close();
    }
    if (only !== "chromium") {
      const b = await webkit.launch();
      await takeShots(b, IPHONE, dir, fails, notes, query);
      await reducedMotion(b, IPHONE, dir, fails, notes);
      await arhanShots(b, IPHONE, dir, fails, notes);
      await arhanReducedMotion(b, IPHONE, fails, notes);
      const ctx = await b.newContext(IPHONE.options);
      const page = await ctx.newPage();
      watchConsole(page, "wk-scroll", fails, notes);
      await page.goto(`${BASE}/${query}`);
      await waitForBoot(page);
      for (const m of ["touch", "touch", "keyboard"] as const) await scrollCycle(page, m, "webkit", fails);
      await page.goto(`${BASE}/${query}`);
      await waitForBoot(page);
      await overlayTest(page, "wk-iphone17", dir, fails);
      await ctx.close();
      await b.close();
    }
  } finally {
    stopServer(server);
  }
  const report = { step: stepName, query, fails, notes: Array.from(new Set(notes)) };
  writeFileSync(`${dir}/report.json`, JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  console.log(fails.length ? `\nVERIFY FAILED (${fails.length})` : "\nVERIFY PASSED");
  process.exit(fails.length ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(2);
});
