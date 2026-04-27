"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import MagneticWrapper from "./MagneticWrapper";
import { getPrefersReducedMotion } from "@/lib/prefersReducedMotion";
import { useLocale } from "@/contexts/LocaleContext";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  onBookClick?: () => void;
}

export default function FinalContentSection({ onBookClick }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wordEls = useRef<(HTMLSpanElement | null)[]>([]);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const { t } = useLocale();

  const LINE1 = [t("final.line1Word0"), t("final.line1Word1"), t("final.line1Word2")];
  const LINE2 = [t("final.line2Word0"), t("final.line2Word1")];

  useEffect(() => {
    if (!sectionRef.current || !panelRef.current) return;

    const reduced = getPrefersReducedMotion();
    const allWords = wordEls.current.filter((el): el is HTMLSpanElement => !!el);

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(allWords, { yPercent: 0, opacity: 1 });
        gsap.set([eyebrowRef.current, ctaRef.current], { opacity: 1, y: 0 });
        return;
      }

      // ── Initial states
      gsap.set(allWords, { yPercent: 115 });
      gsap.set([eyebrowRef.current, ctaRef.current], { opacity: 0, y: 28 });

      // ── Enter: eyebrow fades in
      gsap.to(eyebrowRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      // ── Enter: word-by-word mask reveal
      gsap.to(allWords, {
        yPercent: 0,
        duration: 1.3,
        stagger: 0.07,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      // ── Enter: CTA row
      gsap.to(ctaRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.45,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      // ── Exit: panel fades as footer is revealed. Section must have real 200vh
      // height (see className) or ScrollTrigger can collapse → scrub stuck at opacity 0.
      gsap.set(panelRef.current, { opacity: 1, scale: 1, yPercent: 0, transformOrigin: "50% 50%" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.4,
          invalidateOnRefresh: true,
        },
      });

      // Hold at full opacity for the first ~55% of the scrub range, then fade out
      tl.to(panelRef.current, { opacity: 1, scale: 1, yPercent: 0, duration: 0.55 }).to(
        panelRef.current,
        { opacity: 0, scale: 0.94, yPercent: -7, ease: "power2.in", duration: 0.45 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onRefresh = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onRefresh);
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      window.removeEventListener("resize", onRefresh);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 w-full max-w-none shrink-0 h-[200vh] min-h-[200vh] bg-obsidian"
    >
      {/* Top hairline */}
      <div
        aria-hidden
        className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-gold/20 to-transparent"
      />

      {/* Sticky panel — pins at top while user scrolls through the section's extra height,
          giving the footer below time to reveal from behind */}
      <div
        ref={panelRef}
        className="sticky top-0 h-screen w-full min-h-0 flex flex-col justify-center overflow-x-clip overflow-y-hidden will-change-transform"
      >
        {/* Ambient radial glow */}
        <div
          aria-hidden
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(100vw,1100px)] h-[min(60vh,540px)] bg-gold/5 rounded-full blur-[120px] pointer-events-none"
        />

        <div className="section-shell relative z-10">
          {/* Eyebrow */}
          <p ref={eyebrowRef} className="section-eyebrow mb-8">
            {t("final.eyebrow")}
          </p>

          {/* Line 1: READY FOR A */}
          <div className="flex flex-wrap gap-x-[0.22em]">
            {LINE1.map((word, i) => (
              <span key={word} className="overflow-hidden inline-block">
                <span
                  ref={(el) => {
                    wordEls.current[i] = el;
                  }}
                  className="inline-block will-change-transform"
                  style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: "clamp(3.5rem, 14vw, 11rem)",
                    lineHeight: 0.9,
                  }}
                >
                  {word}
                </span>
              </span>
            ))}
          </div>

          {/* Line 2: FRESH LOOK? */}
          <div className="flex flex-wrap gap-x-[0.22em] -mt-1 md:-mt-3">
            {LINE2.map((word, i) => (
              <span key={word} className="overflow-hidden inline-block">
                <span
                  ref={(el) => {
                    wordEls.current[LINE1.length + i] = el;
                  }}
                  className="text-outline-gold inline-block will-change-transform"
                  style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: "clamp(3.5rem, 14vw, 11rem)",
                    lineHeight: 0.9,
                  }}
                >
                  {word}
                </span>
              </span>
            ))}
          </div>

          {/* CTA row */}
          <div ref={ctaRef} className="mt-10 md:mt-14 flex flex-wrap items-center gap-5">
            <MagneticWrapper>
              <button
                type="button"
                onClick={onBookClick}
                className="group inline-flex items-center gap-3 bg-gold text-obsidian px-10 py-4 font-semibold text-xs tracking-[0.24em] uppercase hover:bg-gold-light transition-colors duration-300"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {t("final.cta")}
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            </MagneticWrapper>
            <a
              href="tel:+31531234567"
              className="text-muted/80 text-sm tracking-wide hover:text-warm-white transition-colors duration-300"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              +31 53 123 4567
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
