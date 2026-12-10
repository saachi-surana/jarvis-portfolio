// Dev-only URL overrides (e.g. ?date=2027-03-20) for testing on
// localhost. NODE_ENV is inlined at build time, so in production builds this
// always returns null and the override code is stripped.
export function devSearchParam(name: string): string | null {
  if (process.env.NODE_ENV !== "development" || typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get(name);
}
