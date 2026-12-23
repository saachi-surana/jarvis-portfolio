import { ACTIVITIES, AWARDS, INTERNSHIP, OFF_DUTY } from "@/lib/arhan";

const BODY = "font-ui text-[#f3dada] text-[1.2rem] leading-[1.5]";

export function Internship() {
  return (
    <article className="a-panel p-5 sm:p-7">
      <p className="a-label">{INTERNSHIP.when}</p>
      <h3 className="mt-2 font-ui font-semibold text-white text-[1.7rem] sm:text-[2rem] leading-[1.1]">{INTERNSHIP.role}</h3>
      <p className="font-ui font-semibold text-[#d6d0ff] text-[1.35rem]">{INTERNSHIP.company}</p>
      <p className={`${BODY} mt-4 max-w-[60ch]`}>{INTERNSHIP.summary}</p>
      <dl className="mt-5 grid gap-4 sm:grid-cols-2">
        {INTERNSHIP.parts.map((p) => (
          <div key={p.label} className="border-l-[3px] border-[#3820d8] pl-4">
            <dt className="font-ui font-semibold text-white text-[1.25rem]">{p.label}</dt>
            <dd className={BODY}>{p.text}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

export function Activities() {
  return (
    <ul className="a-panel px-5 sm:px-7 py-3 grid gap-x-10 md:grid-cols-2">
      {ACTIVITIES.map((a) => (
        <li key={a.name} className="py-3 border-b border-[#740505]">
          <span className="block font-ui font-semibold text-white text-[1.35rem] leading-tight">{a.name}</span>
          {a.role && <span className={BODY}>{a.role}</span>}
        </li>
      ))}
    </ul>
  );
}

export function Awards() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {AWARDS.map((g) => (
        <article key={g.source} className="a-panel p-5 sm:p-6">
          <p className="a-chip">{g.kind}</p>
          <h3 className="mt-3 font-ui font-semibold text-white text-[1.4rem] leading-[1.15]">{g.source}</h3>
          <ul className="mt-3">
            {g.items.map((i) => (
              <li key={i.name + i.detail} className="py-3 border-t border-[#740505]">
                <span className="block font-ui font-medium text-white text-[1.2rem] leading-[1.3]">{i.name}</span>
                {i.detail && <span className="font-ui text-[#f3dada] text-[1.1rem]">{i.detail}</span>}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export function OffDuty() {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {OFF_DUTY.map((o) => (
        <li key={o} className="font-ui font-medium text-white text-[1.25rem] leading-tight px-4 py-2.5 bg-[#1a0202] border border-[#740505] border-l-[3px] border-l-[#3820d8]">{o}</li>
      ))}
    </ul>
  );
}
