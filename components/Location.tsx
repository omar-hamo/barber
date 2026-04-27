"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import MagneticWrapper from "./MagneticWrapper";
import { useShopStatus } from "@/hooks/useShopStatus";
import { useLocale } from "@/contexts/LocaleContext";

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Location() {
  const shopStatus = useShopStatus();
  const { t } = useLocale();

  const HOURS = [
    { day: t("location.hoursWeekdayLabel"),  time: "09:00 – 20:00", isClosed: false },
    { day: t("location.hoursSaturdayLabel"), time: "09:00 – 18:00", isClosed: false },
    { day: t("location.hoursSundayLabel"),   time: t("location.hoursClosed"), isClosed: true },
  ];

  return (
    <section
      id="contact"
      className="relative w-full max-w-none py-32 md:py-40 bg-charcoal overflow-hidden"
    >
      <div className="section-line" />

      <div className="section-shell">
        {/* Header */}
        <div className="mb-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EXPO }}
            className="section-eyebrow"
          >
            {t("location.eyebrow")}
          </motion.span>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "110%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.1, ease: EXPO }}
              className="section-title"
            >
              {t("location.title")}
            </motion.h2>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
          {/* Map — 3 cols */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EXPO }}
            className="lg:col-span-3 relative h-[380px] lg:h-[520px] overflow-hidden"
          >
            <iframe
              src="https://maps.google.com/maps?q=H.J.+van+Heekplein+12+Enschede+Netherlands&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter:
                  "invert(90%) hue-rotate(180deg) saturate(0.6) brightness(0.86)",
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={t("location.mapTitle")}
            />
            {/* Frame */}
            <div className="absolute inset-0 border border-gold/15 pointer-events-none" />
            {/* Floating label */}
            <div className="absolute top-4 left-4 bg-obsidian/90 backdrop-blur-sm border border-gold/20 px-4 py-2 flex items-center gap-2 pointer-events-none">
              <MapPin size={11} className="text-gold shrink-0" />
              <span
                className="text-warm-white text-xs"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {t("location.mapLabel")}
              </span>
            </div>
          </motion.div>

          {/* Info — 2 cols */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.15, ease: EXPO }}
            className="lg:col-span-2 flex flex-col justify-between gap-8"
          >
            {/* Live open/closed status */}
            {shopStatus && (
              <div className="flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  {shopStatus.isOpen && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-55" />
                  )}
                  <span
                    className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                      shopStatus.isOpen ? "bg-emerald-400" : "bg-red-400/70"
                    }`}
                  />
                </span>
                <div>
                  <span
                    className={`text-sm font-medium ${
                      shopStatus.isOpen ? "text-emerald-400" : "text-red-400/80"
                    }`}
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {shopStatus.label}
                  </span>
                  <span
                    className="text-muted/50 text-xs ml-2"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    · {shopStatus.detail}
                  </span>
                </div>
              </div>
            )}

            {/* Address + Phone */}
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <MapPin size={14} className="text-gold mt-0.5 shrink-0" />
                <address
                  className="not-italic text-warm-white/80 text-sm leading-relaxed"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  H.J. van Heekplein 12
                  <br />
                  7511 JK Enschede
                  <br />
                  {t("location.country")}
                </address>
              </div>
              <div className="flex items-center gap-4">
                <Phone size={14} className="text-gold shrink-0" />
                <a
                  href="tel:+31531234567"
                  className="text-warm-white/80 text-sm hover:text-gold transition-colors duration-200"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  +31 53 123 4567
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={13} className="text-gold/60" />
                <h4
                  className="text-gold text-[0.58rem] tracking-[0.42em] uppercase"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {t("location.openingHours")}
                </h4>
              </div>
              {HOURS.map(({ day, time, isClosed }) => (
                <div
                  key={day}
                  className="flex items-center justify-between py-2.5 border-b border-white/5"
                >
                  <span
                    className="text-muted text-xs"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {day}
                  </span>
                  <span
                    className={`text-xs ${
                      isClosed ? "text-muted/35" : "text-warm-white/80"
                    }`}
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {time}
                  </span>
                </div>
              ))}
            </div>

            {/* Directions CTA */}
            <MagneticWrapper>
              <a
                href="https://maps.google.com/maps?q=H.J.+van+Heekplein+12+Enschede+Netherlands"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 border border-gold/20 text-warm-white/80 px-7 py-3.5 text-xs tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition-all duration-300"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {t("location.getDirections")}
                <ArrowUpRight
                  size={12}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </MagneticWrapper>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
