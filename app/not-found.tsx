import Link from "next/link";

// Themed 404: left-aligned HUD readout, same panel language as the site.
export const metadata = { title: "Signal lost | Saachi Surana" };

export default function NotFound() {
  return (
    <main id="main" className="min-h-[100svh] bg-black flex items-center px-6 sm:px-16">
      <div className="panel relative max-w-xl p-8">
        <p className="font-mono text-[0.7rem] tracking-[0.2em] text-[#00b8cc] uppercase">// ERROR_404</p>
        <h1 className="font-display text-[clamp(1.8rem,6vw,3rem)] tracking-[0.08em] text-white mt-3">
          SIGNAL LOST
        </h1>
        <p className="font-ui text-[1.05rem] text-[#cbd5e1] mt-4 leading-relaxed">
          This page doesn&apos;t exist. The portfolio lives on the home page.
        </p>
        <Link
          href="/"
          className="inline-block mt-6 font-mono text-[0.75rem] tracking-[0.18em] uppercase text-[#00e5ff] border border-[rgba(0,229,255,0.4)] px-4 py-3 hover:bg-[rgba(0,229,255,0.08)]"
        >
          // RETURN TO HUD
        </Link>
      </div>
    </main>
  );
}
