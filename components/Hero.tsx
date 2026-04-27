"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import MagneticWrapper from "./MagneticWrapper";
import { useLocale } from "@/contexts/LocaleContext";

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Character-by-character reveal with clip-from-below effect
function CharReveal({
  text,
  startDelay,
  active,
  className,
  instant,
}: {
  text: string;
  startDelay: number;
  active: boolean;
  className?: string;
  instant?: boolean;
}) {
  return (
    <span className={`inline-flex ${className ?? ""}`}>
      {text.split("").map((char, i) => (
        <span
          key={i}
          style={{ display: "inline-block", overflow: "hidden", lineHeight: 1 }}
        >
          <motion.span
            style={{ display: "inline-block", lineHeight: 1 }}
            initial={{ y: instant ? "0%" : "115%" }}
            animate={active || instant ? { y: "0%" } : { y: "115%" }}
            transition={{
              duration: instant ? 0 : 0.9,
              delay: instant ? 0 : startDelay + i * 0.038,
              ease: EXPO,
            }}
          >
            {char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface Props {
  onBookClick?: () => void;
}

export default function Hero({ onBookClick }: Props) {
  const [mounted, setMounted] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const { t, tArray } = useLocale();

  const headlineWords = tArray("hero.headlineWords"); // ["THE","ART","OF","PRECISION"]

  useEffect(() => {
    if (reduceMotion) {
      setMounted(true);
      return;
    }
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, [reduceMotion]);

  const fontSize = "clamp(5.5rem, 14.5vw, 14rem)";
  const fontStyle = {
    fontFamily: "var(--font-bebas)",
    fontSize,
    lineHeight: 1,
  };

  return (
    <section
      id="home"
      className="relative h-screen w-full max-w-none overflow-hidden grain"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1920&q=85&fit=crop"
          alt={t("hero.imageAlt")}
          fill
          priority
          className="object-cover scale-[1.04]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-obsidian/65" />
        <div className="absolute inset-0 bg-linear-to-t from-obsidian via-transparent to-obsidian/35" />
        <div className="absolute inset-0 bg-linear-to-r from-obsidian/45 via-transparent to-obsidian/10" />
      </div>

      {/* Vertical accent line */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={mounted ? { scaleY: 1 } : {}}
        transition={{ duration: 1.8, delay: 1.9, ease: EXPO }}
        style={{ originY: 0 }}
        className="absolute left-8 md:left-16 top-0 w-px h-full bg-linear-to-b from-transparent via-gold/35 to-transparent z-10 pointer-events-none"
      />

      {/* Main content */}
      <div className="relative z-10 h-full w-full max-w-none flex flex-col items-center justify-center px-6 md:px-16 lg:px-28 text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex items-center gap-4 mb-10"
        >
          <span className="h-px w-10 bg-gold/60" />
          <span
            className="text-gold text-[0.62rem] tracking-[0.45em] uppercase"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {t("hero.tagline")}
          </span>
          <span className="h-px w-10 bg-gold/60" />
        </motion.div>

        {/* ── Character-split display heading ─────────── */}
        <div className="space-y-1 md:space-y-2">
          {/* Line 1: words[0]  words[1] */}
          <div className="flex justify-center gap-5 md:gap-8" style={fontStyle}>
            <CharReveal
              text={headlineWords[0] ?? "THE"}
              startDelay={0.18}
              active={mounted}
              instant={!!reduceMotion}
            />
            <CharReveal
              text={headlineWords[1] ?? "ART"}
              startDelay={0.32}
              active={mounted}
              instant={!!reduceMotion}
            />
          </div>

          {/* Line 2: words[2]  words[3] (outline) */}
          <div className="flex justify-center gap-5 md:gap-8" style={fontStyle}>
            <CharReveal
              text={headlineWords[2] ?? "OF"}
              startDelay={0.5}
              active={mounted}
              instant={!!reduceMotion}
            />
            <CharReveal
              text={headlineWords[3] ?? "PRECISION"}
              startDelay={0.58}
              active={mounted}
              instant={!!reduceMotion}
              className="text-outline-gold"
            />
          </div>
        </div>

        {/* Tagline subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.05 }}
          className="mt-7 max-w-sm text-body text-base leading-relaxed text-prose-body"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {t("hero.subtitle")}
        </motion.p>

        {/* CTA — magnetic button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={mounted ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 1.25, ease: EXPO }}
          className="mt-12"
        >
          <MagneticWrapper strength={0.42}>
            <button
              ref={buttonRef}
              onClick={onBookClick}
              className="group relative inline-flex items-center gap-3 px-10 py-5 overflow-hidden"
              aria-label={t("hero.ctaAriaLabel")}
            >
              <span className="absolute inset-0 bg-gold" />
              <span className="absolute inset-0 bg-gold-light translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
              {/* Glow bloom */}
              <span className="absolute inset-0 -z-10 blur-2xl bg-gold/30 scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span
                className="relative text-obsidian font-semibold text-xs tracking-[0.22em] uppercase z-10"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {t("hero.cta")}
              </span>
              {reduceMotion ? (
                <span className="relative z-10 text-obsidian text-sm">→</span>
              ) : (
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative z-10 text-obsidian text-sm"
                >
                  →
                </motion.span>
              )}
            </button>
          </MagneticWrapper>
        </motion.div>

        {/* Secondary link */}
        <motion.a
          href="#services"
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ delay: 1.5, duration: 0.7 }}
          className="mt-6 group inline-flex items-center gap-2 text-muted/60 hover:text-warm-white transition-colors duration-300"
        >
          <span
            className="text-[0.6rem] tracking-[0.3em] uppercase"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {t("hero.exploreServices")}
          </span>
          <span className="h-px w-6 bg-current transition-all duration-300 group-hover:w-10" />
        </motion.a>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : {}}
        transition={{ delay: 2.1, duration: 1 }}
        className="absolute bottom-9 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span
          className="text-muted/50 text-[0.58rem] tracking-[0.38em] uppercase"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {t("hero.scroll")}
        </span>
        {reduceMotion ? (
          <ChevronDown size={13} className="text-gold/55" />
        ) : (
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={13} className="text-gold/55" />
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
