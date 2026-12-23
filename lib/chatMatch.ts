export function normalize(s: string): string {
  return s.toLowerCase().replace(/[^\w\s]/g, " ").replace(/\s+/g, " ").trim();
}

// Whole words only (a trailing "s" is fine), so "hi" no longer matches "this".
export function hasPhrase(text: string, phrase: string): boolean {
  const t = ` ${normalize(text)} `, p = normalize(phrase);
  return t.includes(` ${p} `) || t.includes(` ${p}s `);
}
