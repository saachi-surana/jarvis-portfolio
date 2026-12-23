// Checks Arhan's photos and gets them ready for the web.
//   npx tsx scripts/arhan-photos.ts         report only
//   npx tsx scripts/arhan-photos.ts --fix   also shrink to 2400px and remove
//                                           metadata (GPS location, camera info)
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { BUILDS, LEGOS } from "../lib/arhan";

const ROOT = "public/arhan";
const MAX = 2400;
const fix = process.argv.includes("--fix");
const slots = ["profile/arhan", ...BUILDS.flatMap((b) => b.photos), ...LEGOS.map((l) => l.photo)];

async function main() {
  const seen = new Set<string>();
  let problems = 0;
  for (const folder of ["profile", "builds", "legos", "frc", "photography"]) {
    for (const f of fs.readdirSync(path.join(ROOT, folder)).filter((x) => !x.startsWith("."))) {
      const file = path.join(ROOT, folder, f);
      const slot = `${folder}/${f.replace(/\.[^.]+$/, "").toLowerCase()}`;
      const issues: string[] = [];
      if (/\.(heic|heif|tiff?|raw|dng)$/i.test(f)) issues.push("not a web format: export it as JPG");
      else {
        const m = await sharp(file).metadata();
        const long = Math.max(m.width ?? 0, m.height ?? 0);
        if (long < 1200) issues.push(`small (${m.width}x${m.height}): may look soft`);
        if ((m.exif || long > MAX) && fix) {
          const out = await sharp(file).rotate().resize(MAX, MAX, { fit: "inside", withoutEnlargement: true }).toBuffer();
          fs.writeFileSync(file, out);
          issues.push("cleaned: metadata removed, max 2400px");
        } else {
          if (m.exif) issues.push("has hidden metadata, maybe the GPS location: run with --fix");
          if (long > MAX) issues.push(`large (${m.width}x${m.height}): run with --fix`);
        }
      }
      if (["profile", "builds", "legos"].includes(folder) && !slots.includes(slot)) issues.push("name not recognized, so it won't show");
      seen.add(slot);
      if (issues.length) problems++;
      console.log(`${issues.length ? "!" : "ok"}  ${file}${issues.length ? "  " + issues.join("; ") : ""}`);
    }
  }
  console.log("\nStill hidden (no file yet):");
  for (const s of slots.filter((x) => !seen.has(x))) console.log(`   ${ROOT}/${s}.jpg`);
  console.log(problems ? `\n${problems} file(s) to look at` : "\nNo problems found");
}
main();
