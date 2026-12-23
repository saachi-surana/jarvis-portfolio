import { BUILDS, LEGOS } from "@/lib/arhan";
import type { Photo } from "@/lib/arhanPhotos";
import PhotoFrame from "./PhotoFrame";

const HALF = "(min-width: 1024px) 38vw, (min-width: 640px) 46vw, 92vw";
const THIRD = "(min-width: 1024px) 26vw, (min-width: 640px) 46vw, 92vw";

// Section 2. `photos` is keyed by slot name; missing slots render nothing.
export default function Builds({ photos, frc }: { photos: Record<string, Photo | null>; frc: Photo[] }) {
  const legoPhotos = LEGOS.filter((l) => photos[l.photo]);
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {BUILDS.map((b) => {
          const pics = b.title.includes("Robotics") ? frc : b.photos.flatMap((s) => photos[s] ?? []);
          return (
            <article key={b.title} className="a-panel p-5 sm:p-6">
              {b.tag && <p className="a-label mb-2">{b.tag}</p>}
              <h3 className="font-ui font-semibold text-white text-[1.6rem] leading-[1.1]">{b.title}</h3>
              {b.text && <p className="mt-2 font-ui text-[#f3dada] text-[1.2rem] leading-[1.5]">{b.text}</p>}
              {pics.length > 0 && (
                <div className={`mt-4 grid gap-3 ${pics.length > 1 ? "grid-cols-2" : ""}`}>
                  {pics.map((p) => <PhotoFrame key={p.src} photo={p} sizes={HALF} />)}
                </div>
              )}
            </article>
          );
        })}
      </div>
      <article className="a-panel p-5 sm:p-6">
        <p className="a-label mb-2">LEGO_SETS</p>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {LEGOS.map((l) => (
            <li key={l.name} className="flex items-baseline justify-between gap-4 py-2 border-b border-[#740505]">
              <span className="font-ui font-semibold text-white text-[1.3rem] leading-tight">{l.name}</span>
              <span className="font-ui text-[#f3dada] text-[1.1rem] whitespace-nowrap">{l.line}</span>
            </li>
          ))}
        </ul>
        {legoPhotos.length > 0 && (
          <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {legoPhotos.map((l) => <PhotoFrame key={l.name} photo={photos[l.photo]!} sizes={THIRD} />)}
          </div>
        )}
      </article>
    </div>
  );
}
