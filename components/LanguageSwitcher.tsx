"use client";

import { motion } from "framer-motion";
import { useLocale, type Locale } from "@/contexts/LocaleContext";

const LOCALES: Locale[] = ["en", "nl"];
const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <div
      className="fixed bottom-6 right-6 z-[300] flex items-center bg-obsidian/90 backdrop-blur-md border border-gold/20 overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
      style={{ fontFamily: "var(--font-inter)" }}
      role="group"
      aria-label="Language selector"
    >
      {LOCALES.map((l, i) => {
        const isActive = locale === l;
        return (
          <button
            key={l}
            onClick={() => setLocale(l)}
            aria-pressed={isActive}
            aria-label={`Switch to ${l.toUpperCase()}`}
            className={`relative px-4 py-2.5 text-[0.55rem] tracking-[0.38em] uppercase transition-colors duration-300 ${
              isActive ? "text-gold" : "text-muted/50 hover:text-muted"
            } ${i > 0 ? "border-l border-gold/15" : ""}`}
          >
            {isActive && (
              <motion.span
                layoutId="lang-active-bg"
                className="absolute inset-0 bg-gold/10"
                transition={{ duration: 0.35, ease: EXPO }}
              />
            )}
            <span className="relative z-10">{l.toUpperCase()}</span>
          </button>
        );
      })}
    </div>
  );
}
