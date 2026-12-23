import type { Metadata, Viewport } from "next";
import { ARHAN } from "@/lib/arhan";
import "./arhan.css";

// Arhan's page has its own title, description, icon and share preview; nothing
// is inherited from Saachi's metadata except the domain.
const description = `${ARHAN.school}, ${ARHAN.classOf}. ${ARHAN.tagline}`;

export const metadata: Metadata = {
  title: ARHAN.name,
  description,
  alternates: { canonical: ARHAN.path },
  icons: { icon: "/arhan-icon.svg", shortcut: "/arhan-icon.svg", apple: "/arhan-icon.svg" },
  openGraph: { title: ARHAN.name, description, url: ARHAN.path, siteName: ARHAN.name, type: "profile" },
  twitter: { card: "summary_large_image", title: ARHAN.name, description },
};

export const viewport: Viewport = {
  width: "device-width", initialScale: 1, themeColor: "#740505", viewportFit: "cover",
};

export default function ArhanLayout({ children }: { children: React.ReactNode }) {
  return <div className="arhan">{children}</div>;
}
