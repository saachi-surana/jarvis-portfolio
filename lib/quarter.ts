// UW academic quarter label for the Location panel, e.g. "AUTUMN 2026" or
// "WINTER BREAK". Dates are Seattle-local ISO strings ("YYYY-MM-DD"), so plain
// string comparison orders them correctly.
//
// Source: UW Office of the University Registrar academic calendars
//   washington.edu/students/reg/2627cal.html and 2728cal.html
// A quarter runs from "Instruction Begins" through the end of finals week;
// breaks are the registrar's "Quarter Breaks" ranges. All dates inclusive.

interface Range { start: string; end: string; label: string }

const UW_CALENDAR: Range[] = [
  // 2026–27
  { start: "2026-09-30", end: "2026-12-18", label: "AUTUMN 2026"  },
  { start: "2026-12-19", end: "2027-01-03", label: "WINTER BREAK" },
  { start: "2027-01-04", end: "2027-03-19", label: "WINTER 2027"  },
  { start: "2027-03-20", end: "2027-03-28", label: "SPRING BREAK" },
  { start: "2027-03-29", end: "2027-06-11", label: "SPRING 2027"  },
  { start: "2027-06-12", end: "2027-06-20", label: "SUMMER BREAK" },
  { start: "2027-06-21", end: "2027-08-20", label: "SUMMER 2027"  },
  { start: "2027-08-21", end: "2027-09-28", label: "AUTUMN BREAK" },
  // 2027–28
  { start: "2027-09-29", end: "2027-12-17", label: "AUTUMN 2027"  },
  { start: "2027-12-18", end: "2028-01-02", label: "WINTER BREAK" },
  { start: "2028-01-03", end: "2028-03-17", label: "WINTER 2028"  },
  { start: "2028-03-18", end: "2028-03-26", label: "SPRING BREAK" },
  { start: "2028-03-27", end: "2028-06-09", label: "SPRING 2028"  },
  { start: "2028-06-10", end: "2028-06-19", label: "SUMMER BREAK" },
  { start: "2028-06-20", end: "2028-08-18", label: "SUMMER 2028"  },
  { start: "2028-08-19", end: "2028-09-26", label: "AUTUMN BREAK" },
];

// Fallback outside the table: meteorological season (Dec–Feb winter, etc.),
// named AUTUMN rather than FALL to match UW.
const SEASONS = ["WINTER", "WINTER", "SPRING", "SPRING", "SPRING", "SUMMER",
                 "SUMMER", "SUMMER", "AUTUMN", "AUTUMN", "AUTUMN", "WINTER"] as const;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Today's date in Seattle as "YYYY-MM-DD". */
export function seattleToday(now: Date = new Date()): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(now);
}

/** True for a real calendar date in "YYYY-MM-DD" form (rejects 2027-02-30). */
export function isValidIsoDate(s: string): boolean {
  if (!ISO_DATE.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

/** Quarter or break label for a Seattle-local "YYYY-MM-DD" date. */
export function getQuarterLabel(isoDate: string): string {
  const hit = UW_CALENDAR.find((r) => isoDate >= r.start && isoDate <= r.end);
  if (hit) return hit.label;
  const [year, month] = isoDate.split("-");
  return `${SEASONS[Number(month) - 1]} ${year}`;
}

/**
 * Dev-only: `?date=YYYY-MM-DD` in the URL overrides today's date on localhost.
 * NODE_ENV is inlined at build time, so production builds always return null.
 */
export function devDateOverride(): string | null {
  if (process.env.NODE_ENV !== "development" || typeof window === "undefined") return null;
  const param = new URLSearchParams(window.location.search).get("date");
  return param && isValidIsoDate(param) ? param : null;
}
