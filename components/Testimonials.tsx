"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const testimonials = [
  {
    name: "Alexander M.",
    rating: 5,
    text: "Best haircut I've had in years. Marcus took his time understanding exactly what I wanted and delivered perfection.",
    service: "Signature Haircut",
  },
  {
    name: "James K.",
    rating: 5,
    text: "The hot towel shave was an absolute luxury experience. I felt like royalty. Will definitely be back every month.",
    service: "Hot Towel Shave",
  },
  {
    name: "Oliver R.",
    rating: 5,
    text: "Clean lines, sharp fade, impeccable detail. Ethan is an absolute artist. The atmosphere here is unreal.",
    service: "Fade & Taper",
  },
  {
    name: "Sebastian T.",
    rating: 5,
    text: "Lorenzo completely transformed my beard. I came in unsure and left with a style I've never had before.",
    service: "Beard Sculpting",
  },
  {
    name: "Noah H.",
    rating: 5,
    text: "Premium service from start to finish. The attention to detail at Blade & Co. is genuinely unmatched.",
    service: "The Full Works",
  },
  {
    name: "Liam V.",
    rating: 5,
    text: "Walked in for a trim, walked out feeling like a completely new person. The power of real craft.",
    service: "Signature Haircut",
  },
  {
    name: "David B.",
    rating: 5,
    text: "The ambiance alone is worth the visit. Add in a flawless cut and you have the perfect barbershop experience.",
    service: "Classic Cut",
  },
  {
    name: "Thomas L.",
    rating: 5,
    text: "I've visited many barbers but Blade & Co. is on another level entirely. Consistent perfection every time.",
    service: "Haircut + Beard",
  },
];

// Duplicated arrays for seamless infinite loop
const ROW_A = [...testimonials, ...testimonials];
const ROW_B = [...testimonials].reverse().concat([...testimonials].reverse());

function TestimonialCard({ item }: { item: (typeof testimonials)[number] }) {
  return (
    <div className="w-[340px] md:w-[380px] shrink-0 card-surface px-6 py-6 space-y-4 transition-colors duration-500 hover:border-gold/25">
      <div className="flex gap-1">
        {Array.from({ length: item.rating }).map((_, i) => (
          <Star key={i} size={11} className="text-gold fill-gold" />
        ))}
      </div>
      <p
        className="text-warm-white/90 leading-relaxed text-prose-body max-w-prose"
        style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.05rem" }}
      >
        &ldquo;{item.text}&rdquo;
      </p>
      <div className="flex items-center justify-between pt-1 border-t border-white/8">
        <span
          className="text-warm-white text-sm font-medium"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {item.name}
        </span>
        <span
          className="text-gold/50 text-[0.54rem] tracking-[0.3em] uppercase"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {item.service}
        </span>
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  duration,
  reverse = false,
}: {
  items: typeof ROW_A;
  duration: number;
  reverse?: boolean;
}) {
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
      <motion.div
        animate={{ x: reverse ? ["0%", "50%"] : ["0%", "-50%"] }}
        transition={{
          duration,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        }}
        className="flex gap-6 w-max will-change-transform"
      >
        {items.map((item, i) => (
          <TestimonialCard key={`${item.name}-${i}`} item={item} />
        ))}
      </motion.div>
    </div>
  );
}

export default function Testimonials() {
  const { t } = useLocale();
  return (
    <section className="relative w-full max-w-none py-32 md:py-20 bg-obsidian overflow-hidden">
      <div />

      {/* Ambient radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_70%,rgba(201,168,76,0.05),transparent_65%)] pointer-events-none" />

      {/* Header */}
      <div className="section-shell mb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="w-full">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EXPO }}
              className="section-eyebrow text-center"
            >
              {t("testimonials.eyebrow")}
            </motion.span>
            <div>
              <motion.h2
                initial={{ y: "110%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.1, ease: EXPO }}
                className="section-title text-center"
              >
                {t("testimonials.title")}
              </motion.h2>
            </div>
          </div>

          {/* <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-3"
          >
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className="text-gold fill-gold" />
              ))}
            </div>
            <span
              className="text-muted text-xs"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              4.9 / 5 &mdash; 500+ verified reviews
            </span>
          </motion.div> */}
        </div>
      </div>

      {/* Two-row marquee */}
      <div className="space-y-3">
        <MarqueeRow items={ROW_A} duration={45} />
        <MarqueeRow items={ROW_B} duration={55} reverse />
      </div>
    </section>
  );
}
