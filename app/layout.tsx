import type { Metadata, Viewport } from "next";
import { Space_Mono, Rajdhani, Orbitron } from "next/font/google";
import "./globals.css";
import ScanLine from "@/components/effects/ScanLine";
import { SITE_URL } from "@/lib/site";
import { THEME_SCRIPT } from "@/lib/themeScript";

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

const rajdhani = Rajdhani({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-rajdhani",
  display: "swap",
});

const orbitron = Orbitron({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Saachi Surana",
  description:
    "JARVIS Portfolio Interface — Saachi Surana, CS & Data Science @ University of Washington",
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Saachi Surana",
    description: "building things that feel alive",
    url: "https://saachi.dev",
    siteName: "Saachi Surana",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saachi Surana",
    description: "building things that feel alive",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning // the inline script may add data-theme
      className={`${spaceMono.variable} ${rajdhani.variable} ${orbitron.variable}`}
    >
      <body className="bg-black">
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        {/* Open at the splash on every load — disable scroll restoration only.
            Runs once at parse time; does NOT listen for or cancel scrolling. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(history.scrollRestoration){history.scrollRestoration='manual';}window.scrollTo(0,0);",
          }}
        />
        <ScanLine />
        {children}
      </body>
    </html>
  );
}
