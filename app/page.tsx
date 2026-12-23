import SceneLayer from "@/components/scene/SceneLayer";
import ScrollDriver from "@/components/transition/ScrollDriver";
import SplashLayer from "@/components/transition/SplashLayer";
import HudStage from "@/components/transition/HudStage";
import JarvisHUD from "@/components/layout/JarvisHUD";
import PersonJsonLd from "@/components/seo/PersonJsonLd";
import CommandPalette from "@/components/command/CommandPalette";
import CircuitCursor from "@/components/effects/CircuitCursor";
import EasterEggs from "@/components/command/EasterEggs";

// One route, one persistent canvas (SceneLayer, fixed behind everything) and
// one page-wide scroll. The first ~1.5 screens of scroll (#transition-spacer)
// drive the splash → HUD transition; after that the HUD scrolls normally.
// All HUD content is server-rendered HTML.
export default function Page() {
  return (
    <>
      <PersonJsonLd />
      <a href="#hud" className="skip-link">Skip to the portfolio HUD</a>
      <SceneLayer />
      <CircuitCursor />
      <ScrollDriver />
      <SplashLayer />
      <CommandPalette />
      <EasterEggs />
      <div>
        <div id="transition-spacer" className="transition-spacer" aria-hidden />
        <HudStage>
          <JarvisHUD />
        </HudStage>
      </div>
    </>
  );
}
