import { SERVICE, SERVICE_HOURS } from "@/lib/arhan";
import HoursCounter from "./HoursCounter";

export default function Service() {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div className="a-panel a-solid p-5 sm:p-8"><HoursCounter hours={SERVICE_HOURS} /></div>
      <article className="a-panel p-5 sm:p-7">
        <h3 className="font-ui font-semibold text-white text-[1.5rem] leading-[1.15]">{SERVICE.org}</h3>
        <ol className="mt-4 border-l-[3px] border-[#3820d8]">
          {SERVICE.steps.map((s) => (
            <li key={s.grade} className="pl-4 py-2">
              <span className="a-label block">{s.grade}</span>
              <span className="font-ui font-semibold text-white text-[1.3rem]">{s.role}</span>
            </li>
          ))}
        </ol>
      </article>
    </div>
  );
}
