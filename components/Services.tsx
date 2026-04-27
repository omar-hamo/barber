"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Scissors, Zap, Droplets } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";

const SERVICE_STATIC = [
  { id: "haircut", icon: Scissors, price: "$45", duration: "45 min", tagKey: "popular" as const },
  { id: "beard",   icon: Zap,      price: "$30", duration: "30 min", tagKey: null },
  { id: "shave",   icon: Droplets, price: "$55", duration: "60 min", tagKey: "signature" as const },
];

type ServiceDef = (typeof SERVICE_STATIC)[number];
type Service = ServiceDef & { name: string; desc: string; tag: string | null };

function TiltCard({
  service,
  index,
  onBookClick,
  bookLabel,
}: {
  service: Service;
  index: number;
  onBookClick?: () => void;
  bookLabel: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [9, -9]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 220,
    damping: 22,
  });
  const glareX = useTransform(rawX, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(rawY, [-0.5, 0.5], ["0%", "100%"]);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setHovered(false);
  };

  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.9,
        delay: index * 0.14,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 900 }}
    >
      <motion.div
        ref={ref}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        onMouseMove={onMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onMouseLeave}
        className="relative h-full flex flex-col card-surface p-8 cursor-default overflow-hidden transition-shadow duration-500 hover:shadow-[0_8px_60px_-10px_rgba(201,168,76,0.18)]"
      >
        {/* Animated top border */}
        <motion.div
          animate={{ scaleX: hovered ? 1 : 0 }}
          initial={{ scaleX: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ originX: 0 }}
          className="absolute top-0 left-0 right-0 h-[1.5px] bg-linear-to-r from-gold via-gold-light to-gold/40"
        />

        {/* Dynamic glare highlight */}
        <motion.div
          style={{
            background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(201,168,76,0.10) 0%, transparent 60%)`,
            opacity: hovered ? 1 : 0,
          }}
          transition={{ opacity: { duration: 0.3 } }}
          className="absolute inset-0 pointer-events-none"
        />

        {/* Tag badge */}
        {service.tag && (
          <span
            className="absolute top-6 right-6 text-[0.55rem] tracking-[0.3em] uppercase text-gold border border-gold/30 px-2 py-1"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {service.tag}
          </span>
        )}

        {/* Icon box */}
        <div className="w-11 h-11 flex items-center justify-center border border-gold/25 mb-7 group-hover:border-gold/60 transition-colors duration-300">
          <Icon size={18} className="text-gold" />
        </div>

        {/* Content — flex-1 so price row + CTA align across row */}
        <div className="flex-1 flex flex-col min-h-0">
          <div className="space-y-4 flex-1">
            <div className="flex items-start justify-between gap-3 min-h-[4.5rem]">
              <h3
                className="text-warm-white leading-tight"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "1.6rem",
                  fontWeight: 500,
                }}
              >
                {service.name}
              </h3>
              <span
                className="text-gold shrink-0 mt-0.5"
                style={{
                  fontFamily: "var(--font-bebas)",
                  fontSize: "1.8rem",
                  lineHeight: 1,
                }}
              >
                {service.price}
              </span>
            </div>

            <p
              className="text-body leading-relaxed text-sm text-prose-body max-w-none"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {service.desc}
            </p>

            <div className="flex items-center gap-2 pt-1">
              <span className="h-px w-4 bg-gold/40" />
              <span
                className="text-gold/50 text-[0.6rem] tracking-[0.35em] uppercase"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {service.duration}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom CTA — reveals on hover */}
        <motion.button
          onClick={onBookClick}
          animate={{ y: hovered ? 0 : 14, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-auto pt-6 w-full border-t border-white/8 flex items-center justify-between"
        >
          <span
            className="text-gold text-[0.6rem] tracking-[0.35em] uppercase"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {bookLabel}
          </span>
          <span className="h-px flex-1 mx-4 bg-gold/20" />
          <span className="text-gold text-sm">→</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

export default function Services({
  onBookClick,
}: {
  onBookClick?: () => void;
}) {
  const { t } = useLocale();

  const services: Service[] = SERVICE_STATIC.map((s) => ({
    ...s,
    name: t(`services.${s.id}.name`),
    desc: t(`services.${s.id}.desc`),
    tag: s.tagKey === "popular" ? t("services.tagPopular")
       : s.tagKey === "signature" ? t("services.tagSignature")
       : null,
  }));

  return (
    <section
      id="services"
      className="relative w-full max-w-none py-32 md:py-10 bg-obsidian overflow-hidden"
    >
      {/* Subtle background radial */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gold/3 rounded-full blur-3xl pointer-events-none" />

      <div className="section-shell">
        {/* Section header */}
        <div className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="w-full">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="section-eyebrow text-center"
            >
              {t("services.eyebrow")}
            </motion.span>
            <div className="mt-2">
              <motion.h2
                initial={{ y: "110%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true }}
                transition={{
                  duration: 1,
                  delay: 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="section-title text-center"
              >
                {t("services.title")}
              </motion.h2>
            </div>
          </div>

          {/* <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="section-blurb"
          >
            Every service is an experience. Crafted with precision, performed
            with passion, and delivered with care.
          </motion.p> */}
        </div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 items-stretch">
          {services.map((svc, i) => (
            <TiltCard
              key={svc.id}
              service={svc}
              index={i}
              onBookClick={onBookClick}
              bookLabel={t("services.bookThisService")}
            />
          ))}
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/8 pt-10"
        >
          <p
            className="text-body text-sm text-prose-body w-full max-w-none"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {t("services.blurb")}
          </p>
          <a
            href="#"
            className="group inline-flex items-center gap-3 bg-gold text-obsidian px-8 py-4 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-gold-light transition-colors duration-300 shrink-0"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {t("services.viewFullMenu")}
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
