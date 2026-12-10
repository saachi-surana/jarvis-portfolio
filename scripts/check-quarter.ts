// Prints the Location panel QUARTER label for a set of test dates.
// Run: npx tsx scripts/check-quarter.ts
import { getQuarterLabel, isValidIsoDate, seattleToday } from "../lib/quarter";

const CASES: [date: string, expected: string][] = [
  ["2025-12-01", "WINTER 2025"],  // before table → season fallback
  ["2026-09-29", "AUTUMN 2026"],  // day before Autumn 2026 → fallback
  ["2026-09-30", "AUTUMN 2026"],  // first day of instruction
  ["2026-12-09", "AUTUMN 2026"],
  ["2026-12-18", "AUTUMN 2026"],  // last day of finals
  ["2026-12-19", "WINTER BREAK"],
  ["2027-01-03", "WINTER BREAK"],
  ["2027-01-04", "WINTER 2027"],
  ["2027-03-19", "WINTER 2027"],
  ["2027-03-20", "SPRING BREAK"],
  ["2027-03-29", "SPRING 2027"],
  ["2027-06-11", "SPRING 2027"],
  ["2027-06-15", "SUMMER BREAK"],
  ["2027-07-15", "SUMMER 2027"],
  ["2027-09-01", "AUTUMN BREAK"],
  ["2027-09-28", "AUTUMN BREAK"],
  ["2027-09-29", "AUTUMN 2027"],
  ["2027-12-25", "WINTER BREAK"],
  ["2028-02-14", "WINTER 2028"],
  ["2028-03-20", "SPRING BREAK"],
  ["2028-05-01", "SPRING 2028"],
  ["2028-06-15", "SUMMER BREAK"],
  ["2028-07-15", "SUMMER 2028"],
  ["2028-09-01", "AUTUMN BREAK"],
  ["2028-09-27", "AUTUMN 2028"],  // after table → season fallback
];

let failures = 0;
for (const [date, expected] of CASES) {
  const got = getQuarterLabel(date);
  const ok = got === expected;
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${date}  ${got.padEnd(13)}${ok ? "" : `(expected ${expected})`}`);
}

for (const bad of ["2027-02-30", "2027-1-04", "junk"]) {
  console.log(`isValidIsoDate(${JSON.stringify(bad)}) = ${isValidIsoDate(bad)}`);
}
console.log(`\nToday in Seattle: ${seattleToday()} → ${getQuarterLabel(seattleToday())}`);
console.log(failures ? `\n${failures} FAILED` : `\nAll ${CASES.length} cases passed.`);
process.exit(failures ? 1 : 0);
