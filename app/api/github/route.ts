import { NextResponse } from "next/server";

// Public GitHub activity for saachi-surana (no token). Cached on the server for
// an hour; on rate limit or error the client keeps the HUD's default readout.
export const revalidate = 3600;

const USER = "saachi-surana";
const HEADERS = { Accept: "application/vnd.github+json", "User-Agent": "jarvis-portfolio" };
const DAY = 86_400_000;

type GhEvent = { type: string; created_at: string; payload?: { size?: number; commits?: unknown[]; action?: string } };

function streakDays(dates: string[]): number {
  const days = new Set(dates.map((d) => d.slice(0, 10)));
  let streak = 0;
  for (let t = Date.now(); days.has(new Date(t).toISOString().slice(0, 10)); t -= DAY) streak++;
  // Allow today to be empty (streak counted through yesterday).
  if (streak === 0) for (let t = Date.now() - DAY; days.has(new Date(t).toISOString().slice(0, 10)); t -= DAY) streak++;
  return streak;
}

export async function GET() {
  try {
    const [u, e] = await Promise.all([
      fetch(`https://api.github.com/users/${USER}`, { headers: HEADERS, next: { revalidate: 3600 } }),
      fetch(`https://api.github.com/users/${USER}/events/public?per_page=100`, { headers: HEADERS, next: { revalidate: 3600 } }),
    ]);
    if (!u.ok || !e.ok) throw new Error(`${u.status}/${e.status}`);
    const user = await u.json();
    const events: GhEvent[] = await e.json();
    const weekAgo = Date.now() - 7 * DAY;
    const week = events.filter((ev) => Date.parse(ev.created_at) >= weekAgo);
    const commits = week
      .filter((ev) => ev.type === "PushEvent")
      .reduce((n, ev) => n + (ev.payload?.size ?? ev.payload?.commits?.length ?? 1), 0);
    const prs = week.filter((ev) => ev.type === "PullRequestEvent" && ev.payload?.action === "opened").length;
    return NextResponse.json({
      ok: true,
      repos: Number(user.public_repos ?? 0),
      commitsWeek: commits,
      prsWeek: prs,
      streak: streakDays(events.map((ev) => ev.created_at)),
    });
  } catch {
    return NextResponse.json({ ok: false });
  }
}
