import { ARHAN } from "@/lib/arhan";
import { ARHAN_PHOTO_SLOTS } from "@/lib/arhanBuilds";
import { gallery, photo } from "@/lib/arhanPhotos";
import ArhanApp from "@/components/arhan/ArhanApp";

// Static page. Photos are looked up at build time, so adding a file and
// redeploying is all it takes for a hidden slot to appear.
export default async function ArhanPage() {
  const [slots, profile, frc, shots] = await Promise.all([
    Promise.all(ARHAN_PHOTO_SLOTS.map(async ([s, alt]) => [s, await photo(s, alt)] as const)),
    photo("profile/arhan", ARHAN.name),
    gallery("frc", "Team 1899 Saints Robotics"),
    gallery("photography", `Photo by ${ARHAN.name}`),
  ]);
  return <ArhanApp photos={{ slots: Object.fromEntries(slots), profile, frc, gallery: shots }} />;
}
