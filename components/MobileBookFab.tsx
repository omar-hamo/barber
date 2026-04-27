"use client";

import { Calendar } from "lucide-react";
import { useLenis } from "./LenisProvider";

/** Mobile-only persistent path to booking — desktop uses header + in-page CTAs. */
export default function MobileBookFab() {
  const lenisRef = useLenis();

  return (
    <button
      type="button"
      onClick={() =>
        lenisRef?.current?.scrollTo("#booking", {
          duration: 1.5,
          offset: -16,
        })
      }
      className="fixed bottom-5 right-5 z-[180] md:hidden flex items-center justify-center w-14 h-14 rounded-full bg-gold text-obsidian shadow-lg shadow-black/50 active:scale-95 transition-transform"
      aria-label="Book an appointment"
    >
      <Calendar className="w-5 h-5" strokeWidth={1.75} />
    </button>
  );
}
