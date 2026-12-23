"use client";

import { useEffect, useMemo } from "react";
import SceneLayer from "@/components/scene/SceneLayer";
import ScrollDriver from "@/components/transition/ScrollDriver";
import SplashLayer from "@/components/transition/SplashLayer";
import HudStage from "@/components/transition/HudStage";
import JarvisHUD from "@/components/layout/JarvisHUD";
import CommandPalette from "@/components/command/CommandPalette";
import CircuitCursor from "@/components/effects/CircuitCursor";
import EasterEggs from "@/components/command/EasterEggs";
import { ProfileProvider } from "@/lib/profile";
import { MoleculeField } from "@/lib/moleculeField";
import { arhanProfile } from "@/lib/arhanProfile";
import { useJarvisStore } from "@/lib/store";
import ReactorDrawing from "./ReactorDrawing";
import { IdPanel } from "./Panels";
import { ArhanLeft, ArhanRight } from "./Sidebars";
import { GalleryContext, type ArhanPhotos } from "./PhotoPanels";

// The main site's interface running on Arhan's profile: same boot, splash,
// dive, HUD, chat and palette (see app/page.tsx), with his reactor and panels.
export default function ArhanApp({ photos }: { photos: ArhanPhotos }) {
  const profile = useMemo(() => arhanProfile(photos.slots, photos.frc), [photos]);
  // The two pages share one store: start and leave with a neutral reactor.
  useEffect(() => {
    const reset = () => useJarvisStore.setState({ reactorMode: "online", projectFilter: null, showAbout: false, highlightSection: null, pendingMessage: null });
    reset();
    return reset;
  }, []);
  return (
    <ProfileProvider value={profile}>
      <GalleryContext.Provider value={photos}>
        <a href="#hud" className="skip-link">Skip to the HUD</a>
        <SceneLayer drawing={<ReactorDrawing />} />
        <CircuitCursor Field={MoleculeField} />
        <ScrollDriver />
        <SplashLayer />
        <CommandPalette />
        <EasterEggs />
        <div>
          <div id="transition-spacer" className="transition-spacer" aria-hidden />
          <HudStage><JarvisHUD Left={ArhanLeft} Right={ArhanRight} Id={IdPanel} /></HudStage>
        </div>
      </GalleryContext.Provider>
    </ProfileProvider>
  );
}
