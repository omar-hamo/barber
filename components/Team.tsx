"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLocale } from "@/contexts/LocaleContext";

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const BARBER_STATIC = [
  {
    id: "marcus",
    name: "Marcus Reid",
    years: "8 Yrs",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=720&q=80&fit=crop&crop=face",
  },
  {
    id: "ethan",
    name: "Ethan Cole",
    years: "12 Yrs",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=720&q=80&fit=crop&crop=face",
  },
  {
    id: "lorenzo",
    name: "Lorenzo Vega",
    years: "6 Yrs",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=720&q=80&fit=crop&crop=face",
  },
  {
    id: "james",
    name: "James Park",
    years: "9 Yrs",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=720&q=80&fit=crop&crop=face",
  },
];

type Barber = (typeof BARBER_STATIC)[number] & { role: string; specialty: string };

function BarberCard({ barber, index }: { barber: Barber; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay: index * 0.1, ease: EXPO }}
      className="group relative w-[270px] md:w-[310px] shrink-0 select-none"
    >
      {/* Photo */}
      <div className="relative h-[370px] md:h-[410px] overflow-hidden">
        <Image
          src={barber.image}
          alt={barber.name}
          fill
          draggable={false}
          className="object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-all duration-700 pointer-events-none"
          sizes="320px"
        />
        <div className="absolute inset-0 bg-linear-to-t from-charcoal via-charcoal/10 to-transparent" />

        {/* Experience badge */}
        <div className="absolute top-5 left-5">
          <span
            className="bg-gold text-obsidian px-3 py-1 text-[0.94rem] tracking-[0.3em] uppercase font-semibold"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {barber.years}
          </span>
        </div>

        {/* Hover border trace */}
        <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/20 transition-colors duration-500 pointer-events-none" />
      </div>

      {/* Info */}
      <div className="card-surface border-t-0 group-hover:border-gold/20 px-6 py-5 transition-colors duration-500">
        <h3
          className="text-warm-white leading-tight mb-1"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "1.5rem",
            fontWeight: 500,
          }}
        >
          {barber.name}
        </h3>
        <p
          className="text-gold/75 text-[0.58rem] tracking-[0.3em] uppercase mb-2"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {barber.role}
        </p>
        <p
          className="text-muted text-xs leading-relaxed"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {barber.specialty}
        </p>
      </div>
    </motion.div>
  );
}

export default function Team() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragWidth, setDragWidth] = useState(0);
  const { t } = useLocale();

  const barbers: Barber[] = BARBER_STATIC.map((b) => ({
    ...b,
    role: t(`team.${b.id}Role`),
    specialty: t(`team.${b.id}Specialty`),
  }));

  useEffect(() => {
    const measure = () => {
      if (containerRef.current && trackRef.current) {
        const track = trackRef.current.scrollWidth;
        const container = containerRef.current.offsetWidth;
        setDragWidth(Math.max(0, track - container));
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <section
      id="team"
      className="relative w-full max-w-none pt-32 md:pt-20 bg-charcoal overflow-hidden"
    >
      <div className="section-line" />

      {/* Header */}
      <div className="section-shell mb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="w-full min-w-0">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EXPO }}
              className="section-eyebrow text-center"
            >
              {t("team.eyebrow")}
            </motion.span>
            <div className="">
              <motion.h2
                initial={{ y: "110%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.1, ease: EXPO }}
                className="section-title text-center"
              >
                {t("team.title")}
              </motion.h2>
            </div>
          </div>

          {/* <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-2 text-muted/50"
          >
            <GripHorizontal size={14} className="text-gold/40" />
            <span
              className="text-[0.58rem] tracking-[0.3em] uppercase"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Drag to explore
            </span>
          </motion.div> */}
        </div>
      </div>

      {/* Draggable carousel — padded via section-shell; track centers when it fits */}
      {/* أزلنا justify-center واستبدلناها بـ overflow-hidden */}
      <div
        ref={containerRef}
        className="w-full overflow-hidden justify-center  flex  cursor-grab active:cursor-grabbing "
      >
        {/* تأكد أن dragConstraints محسوبة بدقة في الـ useEffect الخاص بك */}
        {/* التعديل هنا: أضفنا px-10 أو px-20 لضمان وجود مساحة قبل أول كارد وبعد آخر كارد */}
        <motion.div
          ref={trackRef}
          drag="x"
          dragConstraints={{ left: -dragWidth, right: 0 }}
          dragElastic={0.06}
          dragTransition={{ bounceStiffness: 280, bounceDamping: 45 }}
          whileDrag={{ cursor: "grabbing" }}
          className="md:flex md:gap-5 w-max md:px-20"
        >
          {barbers.map((barber, i) => (
            <div key={barber.name} className="mb-20 md:mb-0">
              <BarberCard key={barber.name} barber={barber} index={i} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Progress hint — edge-to-edge line */}
      <div className="mt-10 w-full">
        <div className="h-px bg-white/8 w-full relative overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.5, ease: EXPO }}
            style={{ originX: 0 }}
            className="absolute inset-0 bg-linear-to-r from-gold/50 to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
