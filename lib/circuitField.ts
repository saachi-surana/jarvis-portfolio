// Interactive circuit field: the cursor energizes nodes on a grid and sends
// glowing traces running along it, turning at right angles and branching. With
// a `target` (the reactor on the splash) traces prefer to route toward it.
// Pure 2D-canvas logic; components/effects/CircuitCursor.tsx owns the element.
const CELL = 22;          // grid pitch, px
const STEP_MS = 26;       // time for a trace to cross one cell
const FADE_MS = 1100;     // how long a lit segment lives
const MAX_SEGMENTS = 600;
const MAX_TRACES = 50;
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]] as const;

interface Segment { x: number; y: number; d: number; t: number; purple: boolean }
interface Trace { x: number; y: number; d: number; left: number; next: number; purple: boolean }
interface Node { x: number; y: number; t: number; size: number }
export interface Point { x: number; y: number }

// What the cursor overlay draws: circuits here, molecules on /arhan.
export interface CursorField {
  readonly alive: boolean;
  move(px: number, py: number, now: number, density?: number): void;
  pulse(px: number, py: number, now: number): void;
  leave(): void;
  step(now: number, target: Point | null): void;
  draw(ctx: CanvasRenderingContext2D, now: number, strength: number): void;
}

export class CircuitField implements CursorField {
  private segments: Segment[] = [];
  private traces: Trace[] = [];
  private nodes: Node[] = [];
  private lastCell: Point | null = null;
  constructor(private accent = "#9c3790", private main = "#d41233", private head = "#ffffff") {}

  get alive() { return this.segments.length + this.traces.length + this.nodes.length > 0; }

  // Cursor moved: light every cell crossed since the last event.
  move(px: number, py: number, now: number, density = 1) {
    const x = Math.round(px / CELL), y = Math.round(py / CELL);
    const from = this.lastCell ?? { x, y };
    const n = Math.min(24, Math.max(Math.abs(x - from.x), Math.abs(y - from.y)));
    for (let i = 1; i <= n; i++) {
      const cx = Math.round(from.x + ((x - from.x) * i) / n);
      const cy = Math.round(from.y + ((y - from.y) * i) / n);
      if (Math.random() < density) this.nodes.push({ x: cx, y: cy, t: now, size: 4 });
      if (Math.random() < 0.36 * density) this.spawn(cx, cy, Math.floor(Math.random() * 4), 5 + Math.random() * 8, now);
    }
    this.lastCell = { x, y };
  }

  // Click or tap: a pulse of traces in every direction.
  pulse(px: number, py: number, now: number) {
    const x = Math.round(px / CELL), y = Math.round(py / CELL);
    this.nodes.push({ x, y, t: now, size: 8 });
    for (let i = 0; i < 12; i++) this.spawn(x, y, i % 4, 8 + Math.random() * 8, now + Math.floor(i / 4) * 30);
  }

  leave() { this.lastCell = null; }

  private spawn(x: number, y: number, d: number, left: number, now: number) {
    if (this.traces.length >= MAX_TRACES) return;
    this.traces.push({ x, y, d, left, next: now, purple: Math.random() < 0.35 });
  }

  private turn(tr: Trace, target: Point | null) {
    const r = Math.random();
    if (target && r < 0.42) {
      const dx = target.x / CELL - tr.x, dy = target.y / CELL - tr.y;
      const alongX = Math.random() < Math.abs(dx) / (Math.abs(dx) + Math.abs(dy) + 0.001);
      const want = alongX ? (dx > 0 ? 0 : 2) : dy > 0 ? 1 : 3;
      if (want !== (tr.d + 2) % 4) tr.d = want; // never double back
    } else if (r > 0.8) tr.d = (tr.d + (Math.random() < 0.5 ? 1 : 3)) % 4;
  }

  step(now: number, target: Point | null) {
    for (const tr of [...this.traces]) {
      while (tr.left > 0 && tr.next <= now) {
        this.segments.push({ x: tr.x, y: tr.y, d: tr.d, t: tr.next, purple: tr.purple });
        tr.x += DIRS[tr.d][0];
        tr.y += DIRS[tr.d][1];
        tr.left -= 1;
        tr.next += STEP_MS;
        if (Math.random() < 0.025) this.spawn(tr.x, tr.y, (tr.d + 1) % 4, tr.left * 0.6, tr.next);
        this.turn(tr, target);
      }
      if (tr.left <= 0) this.nodes.push({ x: tr.x, y: tr.y, t: now, size: 4 });
    }
    this.traces = this.traces.filter((tr) => tr.left > 0);
    this.segments = this.segments.filter((s) => now - s.t < FADE_MS).slice(-MAX_SEGMENTS);
    this.nodes = this.nodes.filter((n) => now - n.t < FADE_MS);
  }

  draw(ctx: CanvasRenderingContext2D, now: number, strength: number) {
    ctx.lineWidth = 1.25;
    for (const s of this.segments) {
      const a = 1 - Math.max(0, now - s.t) / FADE_MS;
      ctx.globalAlpha = a * a * strength;
      ctx.strokeStyle = s.purple ? this.accent : this.main;
      ctx.beginPath();
      ctx.moveTo(s.x * CELL, s.y * CELL);
      ctx.lineTo((s.x + DIRS[s.d][0]) * CELL, (s.y + DIRS[s.d][1]) * CELL);
      ctx.stroke();
    }
    ctx.fillStyle = this.main;
    for (const n of this.nodes) {
      const a = 1 - Math.max(0, now - n.t) / FADE_MS;
      ctx.globalAlpha = a * strength;
      ctx.fillRect(n.x * CELL - n.size / 2, n.y * CELL - n.size / 2, n.size, n.size);
    }
    ctx.fillStyle = this.head; // bright trace heads
    ctx.globalAlpha = strength;
    for (const tr of this.traces) ctx.fillRect(tr.x * CELL - 1.5, tr.y * CELL - 1.5, 3, 3);
    ctx.globalAlpha = 1;
  }
}
