"use client";

import { useJarvisStore } from "@/lib/store";

// Opens the operator profile pop-up from the OPERATOR_ID card. It used to sit
// on the reactor, where it covered the core the whole way down the page. Not
// on phones: the pop-up opens in the reactor column, which is far below there.
export default function ProfileButton() {
  const open = useJarvisStore((s) => s.setShowAbout);
  return (
    <button
      type="button"
      onClick={() => open(true)}
      className="hidden md:block absolute top-0 right-0 px-4 pt-4 pb-3 leading-[1.4] font-mono text-[0.8rem] tracking-[0.15em] uppercase text-[#c2a5ac] hover:text-[#e3264a] transition-colors duration-150"
    >
      View profile <span aria-hidden>→</span>
    </button>
  );
}
