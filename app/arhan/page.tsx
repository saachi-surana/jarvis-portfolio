import { ARHAN, BUILDS, LEGOS } from "@/lib/arhan";
import { gallery, photo } from "@/lib/arhanPhotos";
import IdCard from "@/components/arhan/IdCard";
import Section from "@/components/arhan/Section";
import Builds from "@/components/arhan/Builds";
import Service from "@/components/arhan/Service";
import Photography from "@/components/arhan/Photography";
import { Activities, Awards, Internship, OffDuty } from "@/components/arhan/Record";

// Static page. Photos are looked up at build time, so adding a file and
// redeploying is all it takes for a hidden slot to appear.
export default async function ArhanPage() {
  const slots = [
    ...BUILDS.flatMap((b) => b.photos.map((s) => [s, `${b.title}: ${s.split("/")[1]}`] as const)),
    ...LEGOS.map((l) => [l.photo, `${l.line} ${l.name}`] as const),
  ];
  const photos = Object.fromEntries(await Promise.all(slots.map(async ([s, alt]) => [s, await photo(s, alt)] as const)));
  const [profile, frc, shots] = await Promise.all([
    photo("profile/arhan", ARHAN.name),
    gallery("frc", "Team 1899 Saints Robotics"),
    gallery("photography", `Photo by ${ARHAN.name}`),
  ]);

  const sections = [
    { id: "builds", title: "Builds", body: <Builds photos={photos} frc={frc} /> },
    { id: "experience", title: "Experience", body: <Internship /> },
    { id: "activities", title: "Leadership and activities", nav: "Activities", body: <Activities /> },
    { id: "awards", title: "Awards", body: <Awards /> },
    { id: "service", title: "Service", body: <Service /> },
    ...(shots.length ? [{ id: "photography", title: "Photography", body: <Photography photos={shots} /> }] : []),
    { id: "off-duty", title: "Off-duty", body: <OffDuty /> },
  ].map((s, i) => ({ nav: s.title, ...s, n: String(i + 2).padStart(2, "0") }));

  return (
    <main id="main" className="mx-auto max-w-[1440px]">
      <IdCard photo={profile} />
      <div className="a-body">
        <nav aria-label="Sections" className="a-index">
          <ol>
            {sections.map((s) => (
              <li key={s.id}><a href={`#${s.id}`}><span aria-hidden className="text-[#d6d0ff]">{s.n}</span>{s.nav}</a></li>
            ))}
          </ol>
        </nav>
        <div className="min-w-0 flex flex-col gap-14 lg:gap-20">
          {sections.map((s) => <Section key={s.id} id={s.id} n={s.n} title={s.title}>{s.body}</Section>)}
        </div>
      </div>
    </main>
  );
}
