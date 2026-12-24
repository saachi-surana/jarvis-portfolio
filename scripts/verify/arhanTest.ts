import type { Browser, Page } from "@playwright/test";
import { BASE } from "./server";
import { type Failures, watchConsole, checkOverflow, waitForBoot, transitionEnd, scrollToY } from "./helpers";
import type { Target } from "./shots";

// WCAG contrast of every visible text node on /arhan against the solid color
// behind it (also used by themeTest). Text needs 4.5:1, or 3:1 when large (24px, or 18.66px bold).
export const CONTRAST = `(() => {
  const rgb = (s) => (s.match(/[\\d.]+/g) || []).map(Number);
  const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const bad = [];
  const walk = document.createTreeWalker(document.querySelector("#hud"), NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const el = walk.currentNode.parentElement;
    if (walk.currentNode.textContent.trim().length < 2 || el.closest(".sr-only, [aria-hidden], svg")) continue;
    const cs = getComputedStyle(el);
    let bg = [0, 0, 0];
    for (let e = el; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c.length === 3 || c[3] === 1) { bg = c.slice(0, 3); break; } }
    const a = lum(rgb(cs.color).slice(0, 3)), b = lum(bg);
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    const px = parseFloat(cs.fontSize), large = px >= 24 || (px >= 18.66 && Number(cs.fontWeight) >= 700);
    if (ratio < (large ? 3 : 4.5)) bad.push(el.textContent.trim().slice(0, 30) + " " + ratio.toFixed(2));
    if (px < 12) bad.push(el.textContent.trim().slice(0, 30) + " only " + px + "px");
  }
  return bad;
})()`;

const PANELS = ["about", "leadership_and_activities", "off_duty", "builds", "experience", "awards", "service"].map((x) => `// ${x}`);

async function checkPage(page: Page, name: string, fails: Failures) {
  if ((await page.title()) !== "Arhan Surana") fails.push(`${name}: /arhan title is "${await page.title()}"`);
  const heads = (await page.locator("#hud h2").allTextContents()).map((h) => h.trim().toLowerCase());
  for (const p of PANELS) if (!heads.includes(p)) fails.push(`${name}: /arhan has no ${p} panel`);
  for (const b of await page.evaluate(CONTRAST) as string[]) fails.push(`${name}: /arhan contrast or size: ${b}`);
  await checkOverflow(page, `${name} /arhan`, fails);
  // No contact details and nothing of Saachi's.
  const text = (await page.locator("#hud, .splash-id").allInnerTexts()).join(" ");
  if (/@[a-z]|mailto|instagram|linkedin|github|\d{3}[-.\s]\d{3}[-.\s]\d{4}/i.test(text)) fails.push(`${name}: /arhan shows something like contact info`);
  if (/saachi|coreweave|studysync|washington/i.test(text)) fails.push(`${name}: /arhan shows Saachi's content`);
  if (await page.locator('a[href^="mailto:"], a[href^="tel:"]').count()) fails.push(`${name}: /arhan has contact links`);
}

export async function arhanShots(browser: Browser, t: Target, dir: string, fails: Failures, notes: string[]) {
  const ctx = await browser.newContext(t.options);
  const page = await ctx.newPage();
  watchConsole(page, `${t.name}-arhan`, fails, notes);
  await page.goto(`${BASE}/arhan`, { waitUntil: "load" });
  await waitForBoot(page);
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${dir}/${t.name}-arhan-splash.png` });
  const still = await page.evaluate("document.documentElement.dataset.no3d ? '0' : getComputedStyle(document.querySelector('.scene-drawing')).opacity");
  if (still !== "0") fails.push(`${t.name}: /arhan shows the plain drawing while 3D works`);
  // The cursor grows molecules behind it.
  await page.mouse.move(120, 420);
  await page.mouse.move(300, 520, { steps: 12 });
  await page.waitForTimeout(150);
  const lit = await page.evaluate("(() => { const c = document.querySelector('.circuit-cursor'); return c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some((v, i) => i % 4 === 3 && v > 60); })()");
  if (!lit) fails.push(`${t.name}: /arhan cursor draws nothing`);
  const boxes = await page.evaluate("[...document.querySelectorAll('[data-identity-text] p, .scroll-cue')].map((e) => { const r = document.createRange(); r.selectNodeContents(e); const b = (e.matches('p') ? r : e).getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; })") as number[][];
  const cue = boxes.pop() ?? [];
  if (boxes.some((b) => b[2] > cue[0] && b[0] < cue[2] && b[3] > cue[1] && b[1] < cue[3])) fails.push(`${t.name}: /arhan start button covers his name card`);
  await scrollToY(page, (await transitionEnd(page)) * 0.45);
  await page.screenshot({ path: `${dir}/${t.name}-arhan-dive.png` });
  await scrollToY(page, (await transitionEnd(page)) + 2);
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${dir}/${t.name}-arhan-hud.png` });
  await checkPage(page, t.name, fails);
  await page.locator("[data-hours]").scrollIntoViewIfNeeded();
  await page.waitForTimeout(2300);
  const hours = await page.locator("[data-hours]").innerText();
  if (hours !== "1,100+") fails.push(`${t.name}: hours counter ended at ${hours}`);
  await page.screenshot({ path: `${dir}/${t.name}-arhan-service.png` });
  // Every build opens a pop-up; back closes it.
  await scrollToY(page, (await transitionEnd(page)) + 2);
  await page.getByRole("button", { name: /^Open .* project details$/ }).first().click();
  await page.waitForTimeout(700);
  if (!(await page.getByText("// BUILD_01").isVisible())) fails.push(`${t.name}: build pop-up did not open`);
  await page.goBack();
  await page.waitForTimeout(700);
  if (await page.getByText("// BUILD_01").count()) fails.push(`${t.name}: build pop-up did not close`);
  const broken = await page.locator("img").evaluateAll((els) => els.filter((e) => (e as HTMLImageElement).complete && !(e as HTMLImageElement).naturalWidth).length);
  if (broken) fails.push(`${t.name}: ${broken} broken images on /arhan`);
  await scrollToY(page, 0);
  if (await page.evaluate("scrollY")) fails.push(`${t.name}: /arhan did not scroll back to the splash`);
  await ctx.close();
}

export async function arhanReducedMotion(browser: Browser, t: Target, fails: Failures, notes: string[]) {
  const ctx = await browser.newContext({ ...t.options, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  watchConsole(page, `${t.name}-arhan-rm`, fails, notes);
  await page.goto(`${BASE}/arhan`, { waitUntil: "load" });
  await waitForBoot(page);
  if ((await page.locator("[data-hours]").innerText()) !== "1,100+") fails.push(`${t.name}: counter is not static under reduced motion`);
  await scrollToY(page, (await transitionEnd(page)) + 2);
  if (!(await page.getByText("// BUILDS", { exact: true }).first().isVisible())) fails.push(`${t.name}: /arhan HUD missing under reduced motion`);
  await ctx.close();
}

// Main page → /arhan: every chat phrase answers with a working link, and ⌘K goes there.
export async function arhanLinks(page: Page, fails: Failures) {
  await scrollToY(page, await transitionEnd(page));
  const input = page.locator(".chat-section input");
  const links = page.locator('.chat-section a[href="/arhan"]');
  for (const [i, phrase] of Array.from(["arhan", "who is arhan", "brother", "saachi's brother"].entries())) {
    await page.waitForFunction("!document.querySelector('.chat-section input').disabled", null, { timeout: 30000 });
    await input.fill(phrase);
    await input.press("Enter");
    await links.nth(i).waitFor({ timeout: 9000 }).catch(() => fails.push(`chat: "${phrase}" gave no /arhan link`));
  }
  await links.last().click();
  await page.waitForURL("**/arhan", { timeout: 8000 }).catch(() => fails.push("chat: the /arhan link did not open his page"));
  await page.goto(`${BASE}/`);
  await waitForBoot(page);
  await page.keyboard.press("ControlOrMeta+k");
  await page.keyboard.type("arhan");
  await page.keyboard.press("Enter");
  await page.waitForURL("**/arhan", { timeout: 8000 }).catch(() => fails.push("palette: 'arhan' did not open his page"));
  if ((await page.title()) !== "Arhan Surana") fails.push("palette: title did not change to Arhan Surana");
  await page.goBack();
  await waitForBoot(page);
  await page.keyboard.press("End");
  await page.waitForTimeout(800);
  if ((await page.evaluate("scrollY") as number) < 200) fails.push("back from /arhan: main page does not scroll");
}
