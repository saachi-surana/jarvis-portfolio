// Explicit keyboard scrolling (arrows, Page Up/Down, Space, Home/End).
// Lenis has no keyboard support, and with the fixed canvas + pinned HUD the
// browser's own key scrolling stalled in Chromium after the first press. This
// moves the page by the usual amounts in both directions; it never blocks keys
// inside inputs, buttons, overlays or with modifier keys held.
type LenisLike = { scrollTo: (y: number, o?: object) => void; targetScroll: number };

const EDITABLE = "input, textarea, select, [contenteditable=''], [contenteditable='true']";

export function installKeyboardScroll(getLenis: () => LenisLike | null): () => void {
  const onKey = (e: KeyboardEvent) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target as HTMLElement | null;
    if (t?.closest?.(EDITABLE)) return;
    if (e.key === " " && t?.closest?.("button, a, [role='button']")) return;
    const page = window.innerHeight * 0.85;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    let delta: number | null = null;
    let to: number | null = null;
    if (e.key === "ArrowDown") delta = 80;
    else if (e.key === "ArrowUp") delta = -80;
    else if (e.key === "PageDown" || (e.key === " " && !e.shiftKey)) delta = page;
    else if (e.key === "PageUp" || (e.key === " " && e.shiftKey)) delta = -page;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = max;
    if (delta === null && to === null) return;
    e.preventDefault();
    const lenis = getLenis();
    const from = lenis ? lenis.targetScroll : window.scrollY;
    const y = Math.max(0, Math.min(max, to ?? from + (delta as number)));
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
  };
  window.addEventListener("keydown", onKey);
  return () => window.removeEventListener("keydown", onKey);
}
