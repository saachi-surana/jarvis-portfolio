import { ARHAN } from "@/lib/arhan";
import type { Photo } from "@/lib/arhanPhotos";
import CuriosityDials from "./CuriosityDials";
import PhotoFrame from "./PhotoFrame";

// Section 1. Without a profile photo the dials take the space instead.
export default function IdCard({ photo }: { photo: Photo | null }) {
  const [first, last] = ARHAN.name.split(" ");
  return (
    <header className="a-panel a-solid p-5 sm:p-8 lg:p-10">
      <p className="a-label">// ID_CARD</p>
      <div className={`mt-5 grid gap-7 lg:gap-12 lg:items-end ${photo ? "sm:grid-cols-[minmax(0,1fr)_minmax(180px,30%)]" : "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"}`}>
        <div className="min-w-0">
          <h1 className="font-ui font-semibold uppercase text-white leading-[0.84] tracking-[0.01em] text-[clamp(4rem,12vw,10rem)]">
            {first}<br />{last}
          </h1>
          <p className="mt-6 font-ui font-semibold text-white text-[1.35rem] sm:text-[1.6rem] leading-tight">
            {ARHAN.school}<br />{ARHAN.classOf}
          </p>
        </div>
        {photo ? (
          <div className="max-w-[320px] sm:max-w-none"><PhotoFrame photo={photo} ratio="4 / 5" sizes="(min-width: 640px) 30vw, 320px" priority /></div>
        ) : <CuriosityDials />}
      </div>
      <p className="mt-7 font-ui font-medium text-[#f3dada] text-[1.35rem] sm:text-[1.75rem] leading-[1.3] max-w-[34ch]">{ARHAN.tagline}</p>
      {photo && <div className="mt-7 max-w-[420px]"><CuriosityDials /></div>}
    </header>
  );
}
