import Image from "next/image";
import type { Photo } from "@/lib/arhanPhotos";

// A photo cropped to a fixed shape. Callers only render it when a file exists.
export default function PhotoFrame({ photo, sizes, ratio = "4 / 3", priority = false }: {
  photo: Photo; sizes: string; ratio?: string; priority?: boolean;
}) {
  return (
    <div className="relative overflow-hidden border border-[#740505] bg-black" style={{ aspectRatio: ratio }}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
