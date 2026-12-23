// Arhan's cursor field: the same idea as the main page's circuit traces, but
// what grows is chemistry. The cursor bonds atoms along a honeycomb lattice,
// loose atoms drift in to join it, and small gears turn where a ring closes.
// Pure 2D-canvas logic; components/effects/CircuitCursor.tsx owns the element.
import { gearOutline } from "./arhanShapes";
import type { CursorField, Point } from "./circuitField";

const L = 17, W = Math.sqrt(3) * L; // bond length and cell width, px
const STEP_MS = 34;       // time for a chain to grow one bond
const FADE_MS = 1300;
const MAX_BONDS = 420, MAX_CHAINS = 36, MAX_LOOSE = 90, MAX_GEARS = 6;
const RED = "#e01a38";

// A honeycomb vertex: lattice cell (i, j) and which of its two atoms (s).
interface Site { i: number; j: number; s: 0 | 1 }
interface Chain { at: Site; from: Site | null; left: number; next: number; alt: boolean }
interface Bond { a: Point; b: Point; t: number; alt: boolean; double: boolean }
interface Atom { x: number; y: number; t: number; r: number; alt: boolean }
interface Loose { x: number; y: number; t: number; life: number; swirl: number; alt: boolean }
interface Gear { x: number; y: number; t: number; r: number; dir: number; alt: boolean }

const pos = ({ i, j, s }: Site): Point => ({ x: i * W + (j * W) / 2, y: j * 1.5 * L + s * L });
const bonded = ({ i, j, s }: Site): Site[] => (s === 0
  ? [{ i, j, s: 1 }, { i, j: j - 1, s: 1 }, { i: i + 1, j: j - 1, s: 1 }]
  : [{ i, j, s: 0 }, { i, j: j + 1, s: 0 }, { i: i - 1, j: j + 1, s: 0 }]);
const same = (a: Site, b: Site | null) => !!b && a.i === b.i && a.j === b.j && a.s === b.s;
const siteAt = (x: number, y: number): Site => {
  const j = Math.round(y / (1.5 * L));
  return { i: Math.round(x / W - j / 2), j, s: 0 };
};
const TEETH = gearOutline(1, 9, 0.16);
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

export class MoleculeField implements CursorField {
  private chains: Chain[] = [];
  private bonds: Bond[] = [];
  private atoms: Atom[] = [];
  private loose: Loose[] = [];
  private gears: Gear[] = [];
  private last: Point | null = null;
  private cursor: Point = { x: 0, y: 0 };
  private prev = 0;
  constructor(private accent = "#7a62ff") {}
  get alive() { return this.chains.length + this.bonds.length + this.atoms.length + this.loose.length + this.gears.length > 0; }

  move(px: number, py: number, now: number, density = 1) {
    const from = this.last ?? { x: px, y: py };
    this.cursor = { x: px, y: py };
    const n = Math.min(16, Math.floor(Math.hypot(px - from.x, py - from.y) / L));
    if (this.last && n < 1) return;
    for (let k = 1; k <= n; k++) {
      const x = from.x + ((px - from.x) * k) / n, y = from.y + ((py - from.y) * k) / n;
      if (Math.random() < 0.6 * density) this.grow(siteAt(x, y), 3 + Math.random() * 6, now);
      if (Math.random() < 1.4 * density) this.drift(x, y, now);
      if (Math.random() < 0.045 * density) this.gear(siteAt(x, y), now, 9);
    }
    this.last = { x: px, y: py };
  }

  // Click or tap: a full ring closes around a gear and chains grow off it.
  pulse(px: number, py: number, now: number) {
    this.cursor = { x: px, y: py };
    const c = siteAt(px, py - 2 * L);
    this.gear(c, now, 11);
    const { i, j } = c;
    const ring: Site[] = [{ i, j, s: 1 }, { i, j: j + 1, s: 0 }, { i, j: j + 1, s: 1 }, { i: i - 1, j: j + 2, s: 0 }, { i: i - 1, j: j + 1, s: 1 }, { i: i - 1, j: j + 1, s: 0 }];
    ring.forEach((site, k) => {
      this.bond(site, ring[(k + 1) % 6], now + k * 20, k % 2 === 0, k % 2 === 0);
      this.grow(site, 5 + Math.random() * 6, now + 120, ring[(k + 1) % 6]);
    });
    for (let k = 0; k < 22; k++) this.drift(px, py, now);
  }

  leave() { this.last = null; }
  private grow(at: Site, left: number, now: number, from: Site | null = null) {
    if (this.chains.length < MAX_CHAINS) this.chains.push({ at, from, left, next: now, alt: Math.random() < 0.45 });
  }
  private drift(x: number, y: number, now: number) {
    if (this.loose.length >= MAX_LOOSE) return;
    const a = Math.random() * Math.PI * 2, r = 50 + Math.random() * 130;
    this.loose.push({ x: x + Math.cos(a) * r, y: y + Math.sin(a) * r, t: now, life: 700 + Math.random() * 700, swirl: Math.random() < 0.5 ? -1 : 1, alt: Math.random() < 0.5 });
  }
  private gear(c: Site, now: number, r: number) {
    if (this.gears.length >= MAX_GEARS) return;
    const p = pos({ ...c, s: 0 });
    this.gears.push({ x: p.x, y: p.y + 2 * L, t: now, r, dir: Math.random() < 0.5 ? -1 : 1, alt: Math.random() < 0.5 });
  }
  private bond(a: Site, b: Site, t: number, alt: boolean, double: boolean) {
    const pa = pos(a), pb = pos(b);
    this.bonds.push({ a: pa, b: pb, t, alt, double });
    this.atoms.push({ ...pb, t, r: Math.random() < 0.25 ? 4 : 2.6, alt });
  }

  step(now: number, target: Point | null) {
    const dt = Math.min(50, now - (this.prev || now)) / 1000;
    this.prev = now;
    for (const c of [...this.chains]) {
      while (c.left > 0 && c.next <= now) {
        const open = bonded(c.at).filter((s) => !same(s, c.from));
        const d = (s: Site) => { const p = pos(s); return target ? Math.hypot(p.x - target.x, p.y - target.y) : 0; };
        const to = target && Math.random() < 0.6 ? open.reduce((a, b) => (d(b) < d(a) ? b : a)) : pick(open);
        this.bond(c.at, to, c.next, c.alt, Math.random() < 0.22);
        c.from = c.at; c.at = to; c.left -= 1; c.next += STEP_MS;
      }
    }
    // Loose atoms spiral in toward the cursor.
    for (const m of this.loose) {
      const dx = this.cursor.x - m.x, dy = this.cursor.y - m.y, k = Math.min(1, dt * 2.6);
      m.x += (dx - dy * 0.5 * m.swirl) * k; m.y += (dy + dx * 0.5 * m.swirl) * k;
    }
    this.chains = this.chains.filter((c) => c.left > 0);
    this.bonds = this.bonds.filter((b) => now - b.t < FADE_MS).slice(-MAX_BONDS);
    this.atoms = this.atoms.filter((a) => now - a.t < FADE_MS).slice(-MAX_BONDS);
    this.loose = this.loose.filter((m) => now - m.t < m.life);
    this.gears = this.gears.filter((g) => now - g.t < FADE_MS * 1.4);
    if (!this.alive) this.prev = 0;
  }

  draw(ctx: CanvasRenderingContext2D, now: number, strength: number) {
    const fade = (t: number, life = FADE_MS) => (now < t ? 0 : 1 - (now - t) / life);
    const dot = (x: number, y: number, r: number) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); };
    const tone = (alt: boolean) => (alt ? this.accent : RED);
    ctx.lineWidth = 1.5;
    for (const { a, b, t, alt, double } of this.bonds) {
      const f = fade(t);
      ctx.globalAlpha = f * f * strength; ctx.strokeStyle = tone(alt);
      const nx = ((b.y - a.y) / L) * 2, ny = ((a.x - b.x) / L) * 2;
      ctx.beginPath();
      for (const o of double ? [-1, 1] : [0]) { ctx.moveTo(a.x + nx * o, a.y + ny * o); ctx.lineTo(b.x + nx * o, b.y + ny * o); }
      ctx.stroke();
    }
    for (const a of this.atoms) { ctx.globalAlpha = fade(a.t) * strength; ctx.fillStyle = tone(a.alt); dot(a.x, a.y, a.r); }
    for (const m of this.loose) {
      const u = (now - m.t) / m.life;
      ctx.globalAlpha = Math.sin(Math.max(0, u) * Math.PI) * strength; ctx.fillStyle = m.alt ? "#a99aff" : "#ff4a62"; dot(m.x, m.y, 2);
    }
    for (const g of this.gears) {
      const a = ((now - g.t) / 900) * g.dir, c = Math.cos(a) * g.r, s = Math.sin(a) * g.r;
      ctx.globalAlpha = Math.max(0, fade(g.t, FADE_MS * 1.4)) * strength; ctx.strokeStyle = tone(g.alt);
      ctx.beginPath();
      TEETH.forEach(([x, y], k) => ctx[k ? "lineTo" : "moveTo"](g.x + x * c - y * s, g.y + x * s + y * c));
      ctx.closePath(); ctx.moveTo(g.x + g.r * 0.35, g.y); ctx.arc(g.x, g.y, g.r * 0.35, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = "#ffffff"; // bright growing tips
    ctx.globalAlpha = strength;
    for (const c of this.chains) { const p = pos(c.at); dot(p.x, p.y, 1.8); }
    ctx.globalAlpha = 1;
  }
}
