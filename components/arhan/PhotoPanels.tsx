"use client";

import { createContext, useContext } from "react";
import Image from "next/image";
import Panel from "@/components/ui/Panel";
import type { Photo } from "@/lib/arhanPhotos";

export interface ArhanPhotos { slots: Record<string, Photo | null>; frc: Photo[]; profile: Photo | null; gallery: Photo[] }
export const GalleryContext = createContext<ArhanPhotos | null>(null);

// Shown only once there are photos in public/arhan.
function PhotoPanel({ label, photos }: { label: string; photos: Photo[] }) {
  if (!photos.length) return null;
  return (
    <Panel label={label} sectionId="photography">
      <div className={photos.length > 1 ? "a-photos" : ""}>
        {photos.map((p) => (
          <Image key={p.src} src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 1280px) 20vw, (min-width: 768px) 30vw, 92vw"
            className="block w-full h-auto border border-[rgba(184,15,46,0.35)]" />
        ))}
      </div>
    </Panel>
  );
}

export function Portrait() {
  const p = useContext(GalleryContext)?.profile;
  return <PhotoPanel label="// OPERATOR_PHOTO" photos={p ? [p] : []} />;
}
export const Gallery = () => <PhotoPanel label="// PHOTOGRAPHY" photos={useContext(GalleryContext)?.gallery ?? []} />;
