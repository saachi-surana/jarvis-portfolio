import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

// Finds Arhan's photos in public/arhan at build time, so a slot with no file
// renders nothing at all. Server only. Filenames: docs/ARHAN_PHOTOS.md.
const ROOT = path.join(process.cwd(), "public", "arhan");
const EXT = /\.(jpe?g|png|webp|avif)$/i;

export interface Photo { src: string; width: number; height: number; alt: string }

async function load(folder: string, file: string, alt: string): Promise<Photo | null> {
  try {
    const m = await sharp(path.join(ROOT, folder, file)).metadata();
    if (!m.width || !m.height) return null;
    const turned = (m.orientation ?? 1) >= 5; // phone photos stored sideways
    return {
      src: `/arhan/${folder}/${encodeURIComponent(file)}`,
      width: turned ? m.height : m.width, height: turned ? m.width : m.height, alt,
    };
  } catch {
    return null; // unreadable file: treat as missing, never an empty frame
  }
}

const list = (folder: string) => {
  try { return fs.readdirSync(path.join(ROOT, folder)).filter((f) => EXT.test(f)).sort((a, b) => a.localeCompare(b, "en", { numeric: true })); }
  catch { return []; }
};

// One named slot, any extension: photo("builds/cello", "…").
export async function photo(slot: string, alt: string): Promise<Photo | null> {
  const [folder, name] = slot.split("/");
  const file = list(folder).find((f) => f.replace(EXT, "").toLowerCase() === name);
  return file ? load(folder, file, alt) : null;
}

// Every image in a folder, in filename order. "02-snowy-ridge.jpg" → "Snowy ridge".
export async function gallery(folder: string, fallbackAlt: string): Promise<Photo[]> {
  const found = await Promise.all(list(folder).map((f) => {
    const words = f.replace(EXT, "").replace(/^\d+[-_ ]*/, "").replace(/[-_]+/g, " ").trim();
    const camera = !words || /^(img|dsc|dscf|pxl|photo|image)?\s*[\d\s]*$/i.test(words);
    return load(folder, f, camera ? fallbackAlt : words[0].toUpperCase() + words.slice(1));
  }));
  return found.filter((p): p is Photo => p !== null);
}
