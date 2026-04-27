"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Scissors, Award, Clock } from "lucide-react";
import { getPrefersReducedMotion } from "@/lib/prefersReducedMotion";
import { useLocale } from "@/contexts/LocaleContext";

gsap.registerPlugin(ScrollTrigger);

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const STAT_ICONS = [Scissors, Award, Clock];
const STAT_VALUES = ["12+", "15K+", "10+"];

function FadeUp({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const { t } = useLocale();

  const stats = [
    { icon: STAT_ICONS[0], value: STAT_VALUES[0], label: t("about.statBarbers") },
    { icon: STAT_ICONS[1], value: STAT_VALUES[1], label: t("about.statClients") },
    { icon: STAT_ICONS[2], value: STAT_VALUES[2], label: t("about.statYears") },
  ];

  useEffect(() => {
    if (!sectionRef.current || !imageWrapRef.current) return;
    if (getPrefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.to(imageWrapRef.current, {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.8,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full max-w-none py-32 md:py-40 bg-charcoal overflow-hidden"
    >
      <div className="section-line" />

      <div className="section-shell grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        {/* ── Image Column ─────────────────────── */}
        <div className="relative h-[560px] lg:h-[680px]">
          <div className="absolute inset-0 overflow-hidden">
            <div
              ref={imageWrapRef}
              className="absolute inset-0 scale-[1.18] origin-center"
            >
              <Image
                src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=900&q=85&fit=crop"
                alt={t("about.imageAlt")}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-charcoal/40 to-transparent" />
            </div>
          </div>

          {/* Offset gold border accent */}
          <div className="absolute -bottom-5 -right-5 w-[85%] h-[85%] border border-gold/20 pointer-events-none" />

          {/* Floating year chip */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5, ease: EXPO }}
            className="absolute -right-6 bottom-20 bg-obsidian border border-gold/20 px-6 py-4 z-10 hidden lg:block"
          >
            <span
              className="block text-4xl text-gold leading-none"
              style={{ fontFamily: "var(--font-bebas)" }}
            >
              {t("about.since")}
            </span>
            <span
              className="block text-muted text-xs tracking-widest uppercase mt-1"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {t("about.decadeLabel")}
            </span>
          </motion.div>
        </div>

        {/* ── Text Column ──────────────────────── */}
        <div className="space-y-9">
          <FadeUp delay={0}>
            <span className="section-eyebrow  !mb-0">{t("about.eyebrow")}</span>
            <h2 className="mt-3 section-title section-title-tight">
              {t("about.headingLine1")}
              <br />
              <span className="text-outline-gold">{t("about.headingLine2")}</span>
            </h2>
          </FadeUp>

          <FadeUp delay={0.15}>
            <p
              className="text-body leading-relaxed max-w-md text-prose-body"
              style={{ fontFamily: "var(--font-inter)", fontSize: "0.95rem" }}
            >
              {t("about.body")}
            </p>
          </FadeUp>

          <FadeUp delay={0.25}>
            <p
              className="text-body/85 leading-relaxed max-w-md italic text-prose-body"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "1.15rem",
              }}
            >
              &ldquo;{t("about.quote")}&rdquo;
            </p>
          </FadeUp>

          {/* Stats row */}
          <FadeUp delay={0.35}>
            <div className="grid grid-cols-3 gap-5 pt-2">
              {stats.map(({ icon: Icon, value, label }) => (
                <div key={label} className="group space-y-2">
                  <Icon
                    size={18}
                    className="text-gold/70 group-hover:text-gold transition-colors duration-300"
                  />
                  <div
                    className="text-warm-white"
                    style={{
                      fontFamily: "var(--font-bebas)",
                      fontSize: "2.2rem",
                      lineHeight: 1,
                    }}
                  >
                    {value}
                  </div>
                  <div
                    className="text-muted text-[0.6rem] tracking-[0.3em] uppercase"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Animated underline */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.45, ease: EXPO }}
            style={{ originX: 0 }}
            className="h-px bg-linear-to-r from-gold via-gold/40 to-transparent"
          />

          <FadeUp delay={0.5}>
            <a
              href="#services"
              className="group inline-flex items-center gap-3 text-gold hover:text-gold-light transition-colors duration-300"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              <span className="text-xs tracking-[0.3em] uppercase">
                {t("about.exploreServices")}
              </span>
              <span className="h-px w-8 bg-current transition-all duration-300 group-hover:w-14" />
            </a>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
