"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Scissors, Calendar, Clock, MessageSquare } from "lucide-react";
import { useLenis } from "./LenisProvider";
import { useLocale } from "@/contexts/LocaleContext";

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const TIMES = [
  "09:00","09:30","10:00","10:30","11:00","11:30",
  "12:00","14:00","14:30","15:00","15:30",
  "16:00","16:30","17:00","17:30","18:00","18:30","19:00",
];

function Field({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label
        className="flex items-center gap-2 text-[0.58rem] tracking-[0.35em] uppercase text-muted"
        style={{ fontFamily: "var(--font-inter)" }}
      >
        <Icon size={11} className="text-gold/60" />
        {label}
      </label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full bg-charcoal border border-white/[0.08] px-4 py-3.5 text-warm-white text-sm placeholder:text-muted/35 focus:outline-none focus:border-gold/40 transition-colors duration-200";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: Props) {
  const lenisRef = useLenis();
  const { t } = useLocale();

  const SERVICES = [
    t("modal.haircutOption"),
    t("modal.beardOption"),
    t("modal.shaveOption"),
    t("modal.fullOption"),
    t("modal.worksOption"),
  ];

  // Stop/start Lenis scroll when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      lenisRef?.current?.stop();
    } else {
      lenisRef?.current?.start();
    }
    return () => {
      lenisRef?.current?.start();
    };
  }, [isOpen, lenisRef]);

  // Keyboard close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const today = new Date().toISOString().split("T")[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="absolute inset-0 bg-obsidian/85 backdrop-blur-lg"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.94 }}
            transition={{ duration: 0.55, ease: EXPO }}
            className="relative z-10 w-full max-w-lg bg-charcoal-light border border-gold/10 max-h-[92vh] overflow-y-auto shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
          >
            {/* Decorative top line */}
            <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-gold to-transparent" />

            {/* Header */}
            <div className="sticky top-0 bg-charcoal-light z-10 flex items-start justify-between px-8 pt-7 pb-6 border-b border-white/[0.06]">
              <div>
                <p
                  className="text-gold text-[0.57rem] tracking-[0.45em] uppercase mb-1.5"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {t("modal.eyebrow")}
                </p>
                <h2
                  className="text-warm-white"
                  style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: "2.5rem",
                    lineHeight: 1,
                    letterSpacing: "0.04em",
                  }}
                >
                  {t("modal.title")}
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label={t("modal.closeLabel")}
                className="w-9 h-9 border border-white/10 flex items-center justify-center text-muted hover:border-gold hover:text-gold transition-all duration-300 shrink-0 mt-1"
              >
                <X size={13} />
              </button>
            </div>

            {/* Form */}
            <form
              className="px-8 py-7 space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                onClose();
              }}
            >
              <Field label={t("modal.fieldName")} icon={User}>
                <input
                  type="text"
                  placeholder={t("modal.placeholderName")}
                  required
                  className={inputCls}
                  style={{ fontFamily: "var(--font-inter)" }}
                />
              </Field>

              <Field label={t("modal.fieldService")} icon={Scissors}>
                <select
                  required
                  defaultValue=""
                  className={`${inputCls} appearance-none cursor-pointer`}
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  <option value="" disabled className="bg-charcoal">
                    {t("modal.placeholderService")}
                  </option>
                  {SERVICES.map((s) => (
                    <option key={s} value={s} className="bg-charcoal">
                      {s}
                    </option>
                  ))}
                </select>
              </Field>

              <div className="grid grid-cols-2 gap-4">
                <Field label={t("modal.fieldDate")} icon={Calendar}>
                  <input
                    type="date"
                    min={today}
                    required
                    className={inputCls}
                    style={{
                      fontFamily: "var(--font-inter)",
                      colorScheme: "dark",
                    }}
                  />
                </Field>
                <Field label={t("modal.fieldTime")} icon={Clock}>
                  <select
                    required
                    defaultValue=""
                    className={`${inputCls} appearance-none cursor-pointer`}
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    <option value="" disabled className="bg-charcoal">
                      {t("modal.placeholderTime")}
                    </option>
                    {TIMES.map((t) => (
                      <option key={t} value={t} className="bg-charcoal">
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label={t("modal.fieldRequests")} icon={MessageSquare}>
                <textarea
                  placeholder={t("modal.placeholderNotes")}
                  rows={3}
                  className={`${inputCls} resize-none`}
                  style={{ fontFamily: "var(--font-inter)" }}
                />
              </Field>

              <div className="pt-2 space-y-4">
                <button
                  type="submit"
                  className="w-full bg-gold text-obsidian py-4 text-xs font-semibold tracking-[0.25em] uppercase hover:bg-gold-light transition-colors duration-300"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {t("modal.confirm")}
                </button>
                <p
                  className="text-muted/40 text-[0.57rem] text-center tracking-[0.2em] uppercase"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {t("modal.confirmNote")}
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
