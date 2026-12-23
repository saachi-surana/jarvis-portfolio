import { ogImage, OG_SIZE } from "@/lib/ogImage";

export const alt = "Saachi Surana";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OG() {
  return ogImage({ label: "// CS & DATA SCIENCE @ UW", title: "SAACHI SURANA", text: "building things that feel alive" });
}
