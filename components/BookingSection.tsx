"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scissors,
  Zap,
  Droplets,
  Award,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

// ─── Static Data (no translated strings) ─────────────────────────

const SERVICES_STATIC = [
  { id: "haircut", price: 45, duration: "45 min", icon: Scissors },
  { id: "beard",   price: 30, duration: "30 min", icon: Zap      },
  { id: "shave",   price: 55, duration: "60 min", icon: Droplets },
  { id: "full",    price: 90, duration: "90 min", icon: Award    },
];

const BARBERS_STATIC = [
  { id: "marcus",  name: "Marcus Reid",  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=480&q=80&fit=crop&crop=face" },
  { id: "ethan",   name: "Ethan Cole",   image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=480&q=80&fit=crop&crop=face" },
  { id: "lorenzo", name: "Lorenzo Vega", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=480&q=80&fit=crop&crop=face" },
  { id: "james",   name: "James Park",   image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=480&q=80&fit=crop&crop=face" },
];

const TIME_SLOTS = [
  "09:00","09:30","10:00","10:30","11:00","11:30",
  "12:00","12:30","13:00","13:30","14:00","14:30",
  "15:00","15:30","16:00","16:30","17:00","17:30",
  "18:00","18:30","19:00",
];

// ─── Types ────────────────────────────────────────────────────────

type BookingData = {
  service: string | null;
  barber: string | null;
  date: Date | null;
  time: string | null;
  name: string;
  phone: string;
};

type StepErrors = Partial<Record<keyof BookingData, string>>;

// ─── Step Variants ────────────────────────────────────────────────

const stepVariants = {
  enter: (dir: number) => ({
    x: dir * 72,
    opacity: 0,
    scale: 0.97,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: EXPO },
  },
  exit: (dir: number) => ({
    x: dir * -52,
    opacity: 0,
    scale: 0.97,
    transition: {
      duration: 0.28,
      ease: [0.4, 0, 1, 1] as [number, number, number, number],
    },
  }),
};

// ─── Reusable ─────────────────────────────────────────────────────

function StepTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="text-warm-white leading-tight tracking-wide"
      style={{
        fontFamily: "var(--font-bebas)",
        fontSize: "clamp(1.9rem, 3.6vw, 2.75rem)",
        letterSpacing: "0.04em",
      }}
    >
      {children}
    </h3>
  );
}

function ErrorMsg({ msg }: { msg: string }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-red-400/75 text-[0.58rem] mt-3 tracking-wide"
      style={{ fontFamily: "var(--font-inter)" }}
    >
      ↑ {msg}
    </motion.p>
  );
}

// ─── Step 1: Service ──────────────────────────────────────────────

function ServiceStep({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (id: string) => void;
}) {
  const { t } = useLocale();
  const SERVICES = SERVICES_STATIC.map((s) => ({
    ...s,
    name: t(`booking.${s.id}Name`),
    desc: t(`booking.${s.id}Desc`),
  }));
  return (
    <div>
      <StepTitle>{t("booking.step1Title")}</StepTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
        {SERVICES.map((svc) => {
          const Icon = svc.icon;
          const active = selected === svc.id;
          return (
            <motion.button
              key={svc.id}
              onClick={() => onSelect(svc.id)}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              className={`relative text-left p-5 border transition-all duration-300 overflow-hidden ${
                active
                  ? "border-gold bg-gold/6"
                  : "border-white/7 bg-charcoal hover:border-gold/30"
              }`}
            >
              {/* Top accent line */}
              <motion.div
                animate={{ scaleX: active ? 1 : 0 }}
                initial={{ scaleX: 0 }}
                transition={{ duration: 0.35, ease: EXPO }}
                style={{ originX: 0 }}
                className="absolute top-0 left-0 right-0 h-[1.5px] bg-linear-to-r from-gold to-gold-light"
              />

              {/* Check mark */}
              <AnimatePresence>
                {active && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute top-3.5 right-3.5 w-5 h-5 rounded-full bg-gold flex items-center justify-center"
                  >
                    <Check
                      size={10}
                      className="text-obsidian"
                      strokeWidth={3}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex items-start gap-4">
                <div
                  className={`w-10 h-10 flex items-center justify-center border shrink-0 transition-all duration-300 ${
                    active
                      ? "border-gold bg-gold/10"
                      : "border-white/10 bg-transparent"
                  }`}
                >
                  <Icon
                    size={16}
                    className={active ? "text-gold" : "text-muted"}
                  />
                </div>
                <div className="min-w-0 pr-6">
                  <h4
                    className={`text-sm font-medium leading-tight transition-colors duration-300 ${
                      active ? "text-warm-white" : "text-warm-white/75"
                    }`}
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {svc.name}
                  </h4>
                  <p
                    className="text-muted text-xs mt-0.5"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {svc.desc}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <span
                      className={`transition-colors duration-300 ${
                        active ? "text-gold" : "text-muted"
                      }`}
                      style={{
                        fontFamily: "var(--font-bebas)",
                        fontSize: "1.2rem",
                        lineHeight: 1,
                      }}
                    >
                      ${svc.price}
                    </span>
                    <span
                      className="text-muted/50 text-[0.52rem] tracking-[0.3em] uppercase"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      {svc.duration}
                    </span>
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Step 2: Barber ───────────────────────────────────────────────

function BarberStep({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (id: string) => void;
}) {
  const { t } = useLocale();
  const BARBERS = BARBERS_STATIC.map((b) => ({
    ...b,
    role: t(`booking.${b.id}Role`),
  }));
  return (
    <div>
      <StepTitle>{t("booking.step2Title")}</StepTitle>
      <p
        className="text-muted text-xs mt-1 mb-5"
        style={{ fontFamily: "var(--font-inter)" }}
      >
        {t("booking.step2Subtitle")}
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {BARBERS.map((barber) => {
          const active = selected === barber.id;
          return (
            <motion.button
              key={barber.id}
              onClick={() => onSelect(barber.id)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="relative text-center"
            >
              {/* Photo with glow border */}
              <div
                className={`relative h-36 overflow-hidden transition-all duration-400 ${
                  active
                    ? "ring-2 ring-gold ring-offset-1 ring-offset-charcoal-light"
                    : "ring-1 ring-white/6"
                }`}
              >
                <Image
                  src={barber.image}
                  alt={barber.name}
                  fill
                  className={`object-cover transition-all duration-500 ${
                    active
                      ? "grayscale-0 scale-105"
                      : "grayscale hover:grayscale-0"
                  }`}
                  sizes="140px"
                />
                {/* Gold tint overlay when selected */}
                <AnimatePresence>
                  {active && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-gold/10 pointer-events-none"
                    />
                  )}
                </AnimatePresence>

                {/* Checkmark badge */}
                <AnimatePresence>
                  {active && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute top-2 right-2 w-5 h-5 rounded-full bg-gold flex items-center justify-center shadow-lg"
                    >
                      <Check
                        size={10}
                        className="text-obsidian"
                        strokeWidth={3}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-2">
                <p
                  className={`text-xs font-medium leading-tight transition-colors duration-300 ${
                    active ? "text-gold" : "text-warm-white/75"
                  }`}
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {barber.name.split(" ")[0]}
                </p>
                <p
                  className="text-muted/55 text-[0.52rem] tracking-widest uppercase mt-0.5"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {barber.role}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Calendar ────────────────────────────────────────────────────

function Calendar({
  value,
  onChange,
  monthLocale,
  dayHeaders,
}: {
  value: Date | null;
  onChange: (d: Date) => void;
  monthLocale: string;
  dayHeaders: string[];
}) {
  const [viewDate, setViewDate] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const daysInMonth = new Date(
    viewDate.getFullYear(),
    viewDate.getMonth() + 1,
    0,
  ).getDate();

  // Week starts Monday. Sunday (0) → 6, others → dow - 1
  const startOffset = useMemo(() => {
    const dow = new Date(
      viewDate.getFullYear(),
      viewDate.getMonth(),
      1,
    ).getDay();
    return dow === 0 ? 6 : dow - 1;
  }, [viewDate]);

  const cells = useMemo<(Date | null)[]>(() => {
    const result: (Date | null)[] = Array(startOffset).fill(null);
    for (let d = 1; d <= daysInMonth; d++) {
      result.push(new Date(viewDate.getFullYear(), viewDate.getMonth(), d));
    }
    return result;
  }, [viewDate, startOffset, daysInMonth]);

  const isPrevDisabled =
    viewDate.getFullYear() === today.getFullYear() &&
    viewDate.getMonth() === today.getMonth();

  const monthLabel = viewDate.toLocaleString(monthLocale, {
    month: "long",
    year: "numeric",
  });

  const DAY_HEADS = dayHeaders.length === 7 ? dayHeaders : ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

  return (
    <div>
      {/* Month navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() =>
            setViewDate(
              new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1),
            )
          }
          disabled={isPrevDisabled}
          className="w-7 h-7 flex items-center justify-center text-muted hover:text-warm-white disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={14} />
        </button>
        <span
          className="text-warm-white text-sm"
          style={{ fontFamily: "var(--font-inter)", fontWeight: 500 }}
        >
          {monthLabel}
        </span>
        <button
          onClick={() =>
            setViewDate(
              new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1),
            )
          }
          className="w-7 h-7 flex items-center justify-center text-muted hover:text-warm-white transition-colors"
        >
          <ChevronRight size={14} />
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-1">
        {DAY_HEADS.map((d, i) => (
          <div
            key={d}
            className={`text-center py-1 text-[0.55rem] tracking-widest uppercase ${
              i === 6 ? "text-muted/25" : "text-muted/50"
            }`}
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-y-0.5">
        {cells.map((d, i) => {
          if (!d) return <div key={`gap-${i}`} />;
          const isSunday = d.getDay() === 0;
          const isPast = d < today;
          const disabled = isPast || isSunday;
          const selected = value?.toDateString() === d.toDateString();
          const isToday = d.toDateString() === today.toDateString();

          return (
            <div key={i} className="flex items-center justify-center">
              <button
                disabled={disabled}
                onClick={() => onChange(d)}
                className={`w-8 h-8 text-xs font-medium flex items-center justify-center rounded-full transition-all duration-200 ${
                  selected
                    ? "bg-gold text-obsidian font-semibold"
                    : isToday && !disabled
                      ? "ring-1 ring-gold/60 text-gold hover:bg-gold/15"
                      : disabled
                        ? "text-muted/18 cursor-not-allowed"
                        : "text-warm-white/70 hover:bg-white/7 hover:text-warm-white"
                }`}
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {d.getDate()}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Step 3: Schedule ─────────────────────────────────────────────

function ScheduleStep({
  date,
  time,
  onDateChange,
  onTimeChange,
}: {
  date: Date | null;
  time: string | null;
  onDateChange: (d: Date) => void;
  onTimeChange: (t: string) => void;
}) {
  const { t, locale } = useLocale();
  const dateLocale  = locale === "nl" ? "nl-NL" : "en-GB";
  const monthLocale = locale === "nl" ? "nl-NL" : "en-US";
  const dayHeaders  = [
    t("booking.dayMo"), t("booking.dayTu"), t("booking.dayWe"),
    t("booking.dayTh"), t("booking.dayFr"), t("booking.daySa"), t("booking.daySu"),
  ];

  const now = new Date();
  const todayStr = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  ).toDateString();
  const isToday = date?.toDateString() === todayStr;
  const nowMins = now.getHours() * 60 + now.getMinutes();

  const isSlotDisabled = (slot: string) => {
    if (!isToday) return false;
    const [h, m] = slot.split(":").map(Number);
    return h * 60 + m <= nowMins + 30;
  };

  return (
    <div>
      <StepTitle>{t("booking.step3Title")}</StepTitle>

      {/* Calendar */}
      <div className="mt-5 bg-charcoal border border-white/6 p-4 rounded-none">
        <Calendar value={date} onChange={onDateChange} monthLocale={monthLocale} dayHeaders={dayHeaders} />
      </div>

      {/* Time slots — appear after date is selected */}
      <AnimatePresence>
        {date && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.4, ease: EXPO }}
            className="mt-4"
          >
            <p
              className="text-muted/60 text-[0.58rem] tracking-[0.35em] uppercase mb-2.5"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {t("booking.availableTimes")} —{" "}
              {date.toLocaleDateString(dateLocale, {
                weekday: "short",
                day: "numeric",
                month: "short",
              })}
            </p>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
              {TIME_SLOTS.map((slot) => {
                const disabled = isSlotDisabled(slot);
                const active = time === slot;
                return (
                  <button
                    key={slot}
                    disabled={disabled}
                    onClick={() => onTimeChange(slot)}
                    className={`py-2 text-[0.62rem] font-medium tracking-wide transition-all duration-200 ${
                      active
                        ? "bg-gold text-obsidian"
                        : disabled
                          ? "text-muted/18 border border-white/3 cursor-not-allowed"
                          : "border border-white/8 text-warm-white/65 hover:border-gold/45 hover:text-warm-white"
                    }`}
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Floating Label Input ─────────────────────────────────────────

function FloatingInput({
  label,
  value,
  onChange,
  type = "text",
  error,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  error?: string;
}) {
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;

  return (
    <div>
      <div className="relative bg-transparent border-b border-white/12 focus-within:border-gold transition-colors duration-300 pb-0">
        <motion.label
          animate={{
            y: floated ? 0 : 16,
            scale: floated ? 0.8 : 1,
            color: floated ? (focused ? "#c9a84c" : "#6b635c") : "#6b635c",
          }}
          initial={{ y: 16, scale: 1 }}
          transition={{ duration: 0.22, ease: EXPO }}
          className="absolute top-1 left-0 text-[0.6rem] tracking-[0.3em] uppercase pointer-events-none"
          style={{ fontFamily: "var(--font-inter)", originX: 0, originY: 0 }}
        >
          {label}
        </motion.label>

        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent pt-7 pb-2 text-warm-white text-sm focus:outline-none"
          style={{ fontFamily: "var(--font-inter)" }}
        />

        {/* Gold underline sweep */}
        <motion.div
          animate={{ scaleX: focused ? 1 : 0 }}
          initial={{ scaleX: 0 }}
          transition={{ duration: 0.28, ease: EXPO }}
          style={{ originX: 0 }}
          className="absolute bottom-0 left-0 right-0 h-px bg-gold"
        />
      </div>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -3 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-400/70 text-[0.57rem] mt-1.5 tracking-wide"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}

// ─── Step 4: Details ──────────────────────────────────────────────

function DetailsStep({
  name,
  phone,
  onNameChange,
  onPhoneChange,
  errors,
}: {
  name: string;
  phone: string;
  onNameChange: (v: string) => void;
  onPhoneChange: (v: string) => void;
  errors: { name?: string; phone?: string };
}) {
  const { t } = useLocale();
  return (
    <div>
      <StepTitle>{t("booking.step4Title")}</StepTitle>
      <p
        className="text-muted text-xs mt-1.5 mb-9"
        style={{ fontFamily: "var(--font-inter)" }}
      >
        {t("booking.step4Subtitle")}
      </p>
      <div className="space-y-7">
        <FloatingInput
          label={t("booking.fieldName")}
          value={name}
          onChange={onNameChange}
          error={errors.name}
        />
        <FloatingInput
          label={t("booking.fieldPhone")}
          value={phone}
          onChange={onPhoneChange}
          type="tel"
          error={errors.phone}
        />
      </div>
    </div>
  );
}

// ─── Animated SVG Checkmark ───────────────────────────────────────

function AnimatedCheckmark() {
  return (
    <svg viewBox="0 0 52 52" fill="none" className="w-full h-full">
      <motion.circle
        cx="26"
        cy="26"
        r="24"
        stroke="#c9a84c"
        strokeWidth="1"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
      />
      <motion.path
        d="M15.5 26.5 l7.5 7.5 l14 -16"
        stroke="#c9a84c"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.65, ease: "easeOut" }}
      />
    </svg>
  );
}

// ─── Confetti ─────────────────────────────────────────────────────

type Particle = {
  id: number;
  x: number;
  rotation: number;
  scale: number;
  color: string;
  delay: number;
  duration: number;
  isRect: boolean;
  w: number;
  h: number;
};

function Confetti() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const COLORS = ["#c9a84c", "#e2ba65", "#f0ebe2", "#d4a843", "#ffffff88"];
    setParticles(
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        x: 8 + Math.random() * 84,
        rotation: Math.random() * 360,
        scale: 0.5 + Math.random() * 1.1,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        delay: Math.random() * 0.5,
        duration: 1.0 + Math.random() * 1.0,
        isRect: Math.random() > 0.35,
        w: 4 + Math.floor(Math.random() * 6),
        h: 6 + Math.floor(Math.random() * 12),
      })),
    );
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden z-0"
    >
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute top-0"
          style={{
            left: `${p.x}%`,
            backgroundColor: p.color,
            width: p.isRect ? p.w : p.w,
            height: p.isRect ? p.h : p.w,
            borderRadius: p.isRect ? 1 : "50%",
          }}
          initial={{ y: -20, rotate: p.rotation, scale: p.scale, opacity: 1 }}
          animate={{
            y: 520,
            rotate: p.rotation + (Math.random() > 0.5 ? 320 : -320),
            opacity: [1, 1, 0.6, 0],
          }}
          transition={{ duration: p.duration, delay: p.delay, ease: "linear" }}
        />
      ))}
    </div>
  );
}

// ─── Success State ────────────────────────────────────────────────

function SuccessState({
  booking,
  onReset,
}: {
  booking: BookingData;
  onReset: () => void;
}) {
  const { t, locale } = useLocale();
  const SERVICES = SERVICES_STATIC.map((s) => ({ ...s, name: t(`booking.${s.id}Name`) }));
  const BARBERS  = BARBERS_STATIC.map((b) => ({ ...b }));
  const dateLocale = locale === "nl" ? "nl-NL" : "en-GB";

  const svc = SERVICES.find((s) => s.id === booking.service);
  const barber = BARBERS.find((b) => b.id === booking.barber);
  const dateStr = booking.date?.toLocaleDateString(dateLocale, {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const summary = [
    { label: t("booking.summaryService"), value: svc?.name },
    { label: t("booking.summaryBarber"),  value: barber?.name },
    { label: t("booking.summaryDate"),    value: dateStr },
    { label: t("booking.summaryTime"),    value: booking.time },
    { label: t("booking.summaryName"),    value: booking.name },
  ];

  return (
    <div className="relative py-6 text-center overflow-hidden">
      <Confetti />

      {/* Checkmark */}
      <div className="relative z-10 w-[72px] h-[72px] mx-auto mb-7">
        <AnimatedCheckmark />
      </div>

      {/* Headline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.95, ease: EXPO }}
        className="relative z-10"
      >
        <h3
          className="text-warm-white"
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "clamp(2rem, 5vw, 2.8rem)",
            letterSpacing: "0.08em",
            lineHeight: 1,
          }}
        >
          {t("booking.successHeadline")}
        </h3>
        <p
          className="text-muted text-sm mt-2"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {t("booking.successBody")}
        </p>
      </motion.div>

      {/* Booking summary card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.1, ease: EXPO }}
        className="relative z-10 mt-7 text-left border border-gold/15 bg-gold/4 p-5 space-y-3"
      >
        {summary.map(
          ({ label, value }) =>
            value && (
              <div
                key={label}
                className="flex items-center justify-between border-b border-white/4 pb-2 last:border-0 last:pb-0"
              >
                <span
                  className="text-muted text-[0.57rem] tracking-[0.3em] uppercase"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {label}
                </span>
                <span
                  className="text-warm-white text-xs"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {value}
                </span>
              </div>
            ),
        )}
      </motion.div>

      {/* Reset */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={onReset}
        className="relative z-10 mt-7 text-muted/45 text-[0.58rem] tracking-[0.3em] uppercase hover:text-gold transition-colors duration-300"
        style={{ fontFamily: "var(--font-inter)" }}
      >
        {t("booking.bookAnother")}
      </motion.button>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────

export default function BookingSection() {
  const { t } = useLocale();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<StepErrors>({});
  const [booking, setBooking] = useState<BookingData>({
    service: null,
    barber: null,
    date: null,
    time: null,
    name: "",
    phone: "",
  });

  const updateField = <K extends keyof BookingData>(
    key: K,
    value: BookingData[K],
  ) => {
    setBooking((b) => ({ ...b, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const e: StepErrors = {};
    if (step === 1 && !booking.service)
      e.service = t("booking.errService");
    if (step === 2 && !booking.barber)
      e.barber = t("booking.errBarber");
    if (step === 3) {
      if (!booking.date) e.date = t("booking.errDate");
      else if (!booking.time) e.time = t("booking.errTime");
    }
    if (step === 4) {
      if (booking.name.trim().length < 2)
        e.name = t("booking.errName");
      if (booking.phone.trim().length < 7)
        e.phone = t("booking.errPhone");
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // Selected service/barber sidebar preview (computed with translations)
  const SERVICES = SERVICES_STATIC.map((s) => ({ ...s, name: t(`booking.${s.id}Name`), desc: t(`booking.${s.id}Desc`) }));
  const BARBERS  = BARBERS_STATIC.map((b) => ({ ...b, role: t(`booking.${b.id}Role`) }));
  const STEP_LABELS = [t("booking.step1Label"), t("booking.step2Label"), t("booking.step3Label"), t("booking.step4Label")];

  const next = () => {
    if (!validate()) return;
    setDirection(1);
    if (step < 4) setStep((s) => s + 1);
    else setSuccess(true);
  };

  const prev = () => {
    setDirection(-1);
    setStep((s) => Math.max(1, s - 1));
  };

  const reset = () => {
    setStep(1);
    setSuccess(false);
    setDirection(1);
    setErrors({});
    setBooking({
      service: null,
      barber: null,
      date: null,
      time: null,
      name: "",
      phone: "",
    });
  };

  const selectedSvc = SERVICES.find((s) => s.id === booking.service);
  const selectedBarber = BARBERS.find((b) => b.id === booking.barber);

  return (
    <section
      id="booking"
      className="relative w-full max-w-none py-32 md:py-40 bg-obsidian overflow-hidden"
    >
      <div className="section-line" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_900px_600px_at_50%_50%,rgba(201,168,76,0.04),transparent)] pointer-events-none" />

      <div className="section-shell">
        {/* Section header */}
        <div className="mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="min-w-full">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EXPO }}
              className="section-eyebrow text-center"
            >
              {t("booking.eyebrow")}
            </motion.span>
            <div className="">
              <motion.h2
                initial={{ y: "110%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.1, ease: EXPO }}
                className="section-title text-center"
              >
                {t("booking.title")}
              </motion.h2>
            </div>
          </div>
          {/* <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="section-blurb"
          >
            Four steps to your next premium cut. Fast, precise, and completely
            tailored to you.
          </motion.p> */}
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20 items-start">
          {/* ── Left: Info panel (desktop only) ──────── */}
          <motion.aside
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EXPO }}
            className="hidden lg:flex lg:col-span-2 flex-col gap-6 sticky top-28"
          >
            {/* Testimonial quote */}
            <div className="card-surface p-6">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    viewBox="0 0 12 12"
                    className="w-3 h-3 fill-gold"
                  >
                    <polygon points="6,1 7.5,4.5 11,5 8.5,7.5 9,11 6,9 3,11 3.5,7.5 1,5 4.5,4.5" />
                  </svg>
                ))}
              </div>
              <p
                className="text-warm-white/75 leading-relaxed italic"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "1.05rem",
                }}
              >
                &ldquo;{t("booking.quote")}&rdquo;
              </p>
              <p
                className="text-muted/60 text-[0.58rem] tracking-widest uppercase mt-3"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                — Thomas L.
              </p>
            </div>

            {/* Dynamic selection preview */}
            <AnimatePresence>
              {selectedSvc && (
                <motion.div
                  key="svc-preview"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.4, ease: EXPO }}
                  className="border border-gold/15 bg-gold/3 p-5"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-9 h-9 border border-gold/30 flex items-center justify-center shrink-0">
                      <selectedSvc.icon size={14} className="text-gold" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-warm-white text-sm font-medium truncate"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {selectedSvc.name}
                      </p>
                      <p
                        className="text-muted/60 text-xs"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {selectedSvc.duration}
                      </p>
                    </div>
                    <span
                      className="text-gold shrink-0"
                      style={{
                        fontFamily: "var(--font-bebas)",
                        fontSize: "1.5rem",
                        lineHeight: 1,
                      }}
                    >
                      ${selectedSvc.price}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {selectedBarber && (
                <motion.div
                  key="barber-preview"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.4, ease: EXPO }}
                  className="flex items-center gap-4 card-surface p-4"
                >
                  <div className="relative w-11 h-11 overflow-hidden shrink-0">
                    <Image
                      src={selectedBarber.image}
                      alt={selectedBarber.name}
                      fill
                      className="object-cover"
                      sizes="44px"
                    />
                  </div>
                  <div>
                    <p
                      className="text-warm-white text-sm"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      {selectedBarber.name}
                    </p>
                    <p
                      className="text-gold/65 text-[0.58rem] tracking-widest uppercase"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      {selectedBarber.role}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.aside>

          {/* ── Right: Booking card ───────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease: EXPO }}
            className="lg:col-span-3 card-surface overflow-hidden"
          >
            {/* Gold accent top stripe */}
            <div className="h-[1.5px] bg-linear-to-r from-gold/30 via-gold to-gold/30" />

            {!success ? (
              <>
                {/* ── Progress header ───────────────────── */}
                <div className="px-7 pt-7 pb-5 border-b border-white/8">
                  {/* Step indicators */}
                  <div className="flex items-center justify-between mb-4">
                    {STEP_LABELS.map((label, i) => {
                      const state =
                        i + 1 < step
                          ? "done"
                          : i + 1 === step
                            ? "active"
                            : "idle";
                      return (
                        <div
                          key={label}
                          className="flex flex-col items-center gap-1.5"
                        >
                          <motion.div
                            animate={{
                              backgroundColor:
                                state === "done" ? "#c9a84c" : "rgba(0,0,0,0)",
                              borderColor:
                                state === "idle"
                                  ? "rgba(255,255,255,0.1)"
                                  : "#c9a84c",
                              scale: state === "active" ? 1.1 : 1,
                            }}
                            transition={{ duration: 0.3 }}
                            className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-[0.52rem] font-bold"
                            style={{
                              fontFamily: "var(--font-inter)",
                              color:
                                state === "done"
                                  ? "#090807"
                                  : state === "active"
                                    ? "#c9a84c"
                                    : "rgba(107,99,92,0.5)",
                            }}
                          >
                            {state === "done" ? (
                              <Check size={10} strokeWidth={3} />
                            ) : (
                              i + 1
                            )}
                          </motion.div>
                          <span
                            className={`hidden sm:block text-[0.5rem] tracking-[0.25em] uppercase transition-colors duration-300 ${
                              state !== "idle" ? "text-gold" : "text-muted/25"
                            }`}
                            style={{ fontFamily: "var(--font-inter)" }}
                          >
                            {label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Animated progress bar */}
                  <div className="h-px bg-white/6 relative overflow-hidden">
                    <motion.div
                      className="absolute inset-y-0 left-0 bg-linear-to-r from-gold/60 via-gold to-gold-light"
                      animate={{ width: `${((step - 1) / 3) * 100}%` }}
                      transition={{ duration: 0.65, ease: EXPO }}
                    />
                  </div>
                </div>

                {/* ── Step content ──────────────────────── */}
                <div className="px-7 py-7 min-h-[340px]">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={step}
                      custom={direction}
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                    >
                      {step === 1 && (
                        <>
                          <ServiceStep
                            selected={booking.service}
                            onSelect={(v) => updateField("service", v)}
                          />
                          {errors.service && <ErrorMsg msg={errors.service} />}
                        </>
                      )}

                      {step === 2 && (
                        <>
                          <BarberStep
                            selected={booking.barber}
                            onSelect={(v) => updateField("barber", v)}
                          />
                          {errors.barber && <ErrorMsg msg={errors.barber} />}
                        </>
                      )}

                      {step === 3 && (
                        <>
                          <ScheduleStep
                            date={booking.date}
                            time={booking.time}
                            onDateChange={(v) => updateField("date", v)}
                            onTimeChange={(v) => updateField("time", v)}
                          />
                          {(errors.date || errors.time) && (
                            <ErrorMsg msg={errors.date ?? errors.time ?? ""} />
                          )}
                        </>
                      )}

                      {step === 4 && (
                        <DetailsStep
                          name={booking.name}
                          phone={booking.phone}
                          onNameChange={(v) => updateField("name", v)}
                          onPhoneChange={(v) => updateField("phone", v)}
                          errors={{
                            name: errors.name,
                            phone: errors.phone,
                          }}
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* ── Navigation ────────────────────────── */}
                <div className="px-7 pb-7 flex items-center justify-between border-t border-white/8 pt-5">
                  {step > 1 ? (
                    <button
                      onClick={prev}
                      className="flex items-center gap-1.5 text-muted hover:text-warm-white transition-colors duration-300"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      <ChevronLeft size={14} />
                      <span className="text-[0.6rem] tracking-[0.22em] uppercase">
                        {t("booking.back")}
                      </span>
                    </button>
                  ) : (
                    <div />
                  )}

                  <motion.button
                    onClick={next}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="group relative inline-flex items-center gap-2.5 bg-gold text-obsidian px-9 py-3.5 text-xs font-bold tracking-[0.22em] uppercase overflow-hidden hover:bg-gold-light transition-colors duration-300"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    <span>{step === 4 ? t("booking.confirmBooking") : t("booking.continue")}</span>
                    <ChevronRight
                      size={13}
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </motion.button>
                </div>
              </>
            ) : (
              <div className="p-7">
                <SuccessState booking={booking} onReset={reset} />
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
