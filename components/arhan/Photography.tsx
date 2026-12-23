import Image from "next/image";
import type { Photo } from "@/lib/arhanPhotos";

export default function Photography({ photos }: { photos: Photo[] }) {
  return (
    <div className="a-photos">
      {photos.map((p) => (
        <Image key={p.src} src={p.src} alt={p.alt} width={p.width} height={p.height}
          sizes="(min-width: 1280px) 26vw, (min-width: 640px) 46vw, 92vw"
          className="block w-full h-auto border border-[#740505]" />
      ))}
    </div>
  );
}
