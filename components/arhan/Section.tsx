// One numbered section of /arhan. The id is the index link target.
export default function Section({ id, n, title, children }: { id: string; n: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <div className="flex items-center gap-4 mb-4">
        <span className="a-chip" aria-hidden>{n}</span>
        <h2 id={`${id}-title`} className="font-ui font-semibold uppercase tracking-[0.04em] leading-none text-white text-[clamp(1.9rem,4.5vw,3rem)]">
          {title}
        </h2>
        <span aria-hidden className="flex-1 h-px bg-[#740505]" />
      </div>
      {children}
    </section>
  );
}
