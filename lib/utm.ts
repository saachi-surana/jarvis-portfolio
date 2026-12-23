import { SITE_URL } from "./site";

// UTM-ready links (Chunk 7). Analytics isn't wired up yet (QUESTIONS.md), so
// for now this only builds tagged share links and remembers the first-touch
// tags for the session, ready for whichever analytics gets enabled later.
export type UtmSource = "linkedin" | "resume" | "github" | "email" | "handshake";

export function utmLink(source: UtmSource, medium = "referral", campaign = "portfolio", path = "/"): string {
  const u = new URL(path, SITE_URL);
  u.searchParams.set("utm_source", source);
  u.searchParams.set("utm_medium", medium);
  u.searchParams.set("utm_campaign", campaign);
  return u.toString();
}

const KEY = "jarvis:utm";
export function captureUtm(): Record<string, string> | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = sessionStorage.getItem(KEY);
    if (saved) return JSON.parse(saved);
    const params = new URLSearchParams(window.location.search);
    const tags: Record<string, string> = {};
    params.forEach((v, k) => { if (k.startsWith("utm_")) tags[k] = v.slice(0, 100); });
    if (!Object.keys(tags).length) return null;
    sessionStorage.setItem(KEY, JSON.stringify(tags));
    return tags;
  } catch {
    return null;
  }
}
