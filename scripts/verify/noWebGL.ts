import { chromium } from "@playwright/test";
import { BASE } from "./server";
import { type Failures, transitionEnd, scrollToY, waitForBoot } from "./helpers";

// A browser with 3D graphics blocked must still get the whole site.
export async function noWebGL(dir: string, fails: Failures) {
  const b = await chromium.launch({ args: ["--disable-3d-apis", "--disable-gpu", "--disable-software-rasterizer"] });
  const page = await b.newPage({ viewport: { width: 1440, height: 900 } });
  page.on("pageerror", (e) => fails.push(`no WebGL: page error: ${e.message.slice(0, 200)}`));
  await page.goto(`${BASE}/`);
  await waitForBoot(page);
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${dir}/no3d-splash.png` });
  await scrollToY(page, await transitionEnd(page));
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${dir}/no3d-hud.png` });
  if (!(await page.getByText("// ACTIVE_PROJECTS").first().isVisible().catch(() => false))) fails.push("no WebGL: projects are not visible");
  if ((await page.title()) !== "Saachi Surana") fails.push("no WebGL: page crashed");
  await page.goto(`${BASE}/arhan`);
  await waitForBoot(page);
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${dir}/no3d-arhan.png` });
  if ((await page.title()) !== "Arhan Surana") fails.push("no WebGL: /arhan crashed");
  if (!(await page.locator(".scene-drawing svg").isVisible())) fails.push("no WebGL: /arhan has no drawn reactor");
  await b.close();
}
