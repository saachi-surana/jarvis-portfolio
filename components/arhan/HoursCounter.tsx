"use client";

import { useEffect, useRef, useState } from "react";

// Counts up once when it scrolls into view. The server renders the final number,
// so it is right without JavaScript, with reduced motion, and for screen readers.
export default function HoursCounter({ hours }: { hours: number }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [n, setN] = useState(hours);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already seen: leave it
    let raf = 0;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1600);
        setN(Math.round(hours * (1 - Math.pow(1 - t, 3))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [hours]);

  return (
    <p ref={ref}>
      <span className="sr-only">{hours.toLocaleString("en-US")}+ total community service hours</span>
      <span aria-hidden data-hours className="block font-mono font-bold text-white tabular-nums leading-none text-[clamp(3.4rem,5.2vw,5rem)]">
        {n.toLocaleString("en-US")}+
      </span>
      <span aria-hidden className="a-gauge" style={{ "--fill": n / hours } as React.CSSProperties} />
      <span aria-hidden className="block mt-3 font-ui font-semibold text-white text-[1.2rem] leading-tight">total community service hours</span>
    </p>
  );
}
