"use client";

import { useState, useEffect, useLayoutEffect, useRef, useId } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import MagneticWrapper from "./MagneticWrapper";
import { useLenis } from "./LenisProvider";
import { useLocale } from "@/contexts/LocaleContext";

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];


// ─── Morphing hamburger ───────────────────────────────────────────

function HamburgerIcon({ isOpen }: { isOpen: boolean }) {
  const BAR = "absolute left-0 right-0 h-px bg-warm-white";
  return (
    <div aria-hidden="true" className="relative w-5 h-[14px]">
      <motion.span
        className={BAR}
        style={{ top: 0 }}
        animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.32, ease: EXPO }}
      />
      <motion.span
        className={BAR}
        style={{ top: 7 }}
        animate={
          isOpen
            ? { opacity: 0, scaleX: 0.2 }
            : { opacity: 1, scaleX: 1 }
        }
        transition={{ duration: 0.18, delay: isOpen ? 0 : 0.14 }}
      />
      <motion.span
        className={BAR}
        style={{ bottom: 0 }}
        animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.32, ease: EXPO }}
      />
    </div>
  );
}

// ─── Staggered character-hover text ──────────────────────────────

function SplitHoverText({
  text,
  isActive,
}: {
  text: string;
  isActive: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const chars = text.split("");

  return (
    <span
      className="inline-flex"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
        {chars.map((char, i) => (
        <motion.span
          key={i}
          className={`inline-block ${
            isActive || hovered ? "text-gold" : "text-body"
          }`}
          animate={{
            y: hovered && !isActive ? [-2, 0] : 0,
          }}
          transition={{
            y: {
              duration: 0.22,
              delay: hovered ? i * 0.025 : 0,
              ease: EXPO,
            },
          }}
        >
          {char === " " ? "\u00a0" : char}
        </motion.span>
      ))}
    </span>
  );
}

// ─── Main Header ──────────────────────────────────────────────────

export default function Header() {
  const [scrolled,       setScrolled]      = useState(false);
  const [hidden,         setHidden]         = useState(false);
  const [menuOpen,       setMenuOpen]       = useState(false);
  const [activeSection,  setActiveSection]  = useState<string>("home");
  const lastScrollY = useRef(0);
  const rafPending  = useRef(false);
  const lenisRef    = useLenis();
  const dotId       = useId();
  const reduceMotion = useReducedMotion();
  const { t } = useLocale();

  const NAV_LINKS = [
    { label: t("nav.home"),     href: "#home",     section: "home"     },
    { label: t("nav.services"), href: "#services", section: "services" },
    { label: t("nav.pricing"),  href: "#booking",  section: "booking"  },
    { label: t("nav.contact"),  href: "#contact",  section: "contact"  },
  ];

  // Sync with real scroll before any "scroll" listener runs (restored scroll / Lenis)
  // so the first delta isn't huge and we don't yank the bar off-screen.
  useLayoutEffect(() => {
    const y = window.scrollY;
    lastScrollY.current = y;
    setScrolled(y >= 80);
  }, []);

  // ── Hide on scroll-down / reveal on scroll-up ──────────────────
  useEffect(() => {
    const onScroll = () => {
      if (rafPending.current) return;
      rafPending.current = true;
      requestAnimationFrame(() => {
        const curr = window.scrollY;
        const delta = curr - lastScrollY.current;

        if (curr < 80) {
          setScrolled(false);
          setHidden(false);
        } else {
          setScrolled(true);
          if (delta >  8) setHidden(true);   // scrolling down
          if (delta < -5) setHidden(false);  // scrolling up
        }
        lastScrollY.current = curr;
        rafPending.current   = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Active-section tracking (scroll position based) ────────────
  useEffect(() => {
    const SECTIONS = ["home", "services", "booking", "contact"];

    const update = () => {
      const y = window.scrollY + window.innerHeight * 0.28;
      let current = "home";
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  // ── Lock body scroll when mobile menu is open ──────────────────
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // ── Lenis scroll helpers ───────────────────────────────────────
  const scrollTo = (href: string, e?: React.MouseEvent) => {
    e?.preventDefault();
    setMenuOpen(false);
    if (href === "#home") {
      lenisRef?.current?.scrollTo(0, { duration: 1.5 });
    } else {
      lenisRef?.current?.scrollTo(href, { duration: 1.6, offset: -72 });
    }
  };

  const scrollToBooking = (e?: React.MouseEvent) => {
    e?.preventDefault();
    setMenuOpen(false);
    lenisRef?.current?.scrollTo("#booking", { duration: 1.8, offset: -20 });
  };

  return (
    <>
      {/* ──────────────────────────────────────────── HEADER ─── */}
      <motion.header
        role="banner"
        initial={{ y: -10, opacity: 1 }}
        animate={{
          y:
            !reduceMotion && hidden && !menuOpen ? "-115%" : "0%",
          opacity: 1,
        }}
        transition={{
          y: { duration: 0.4, ease: [0.4, 0, 0.2, 1] as const },
        }}
        className={`fixed top-0 inset-x-0 z-200 pointer-events-auto transition-[background,border-color,box-shadow] duration-500 ${
          scrolled
            ? "bg-obsidian/85 backdrop-blur-xl border-b border-white/6 shadow-[0_4px_40px_rgba(0,0,0,0.55)]"
            : "bg-obsidian/45 backdrop-blur-md"
        }`}
      >
        <div className="w-full max-w-none px-6 md:px-16 lg:px-28">
          <div className="h-[68px] flex items-center justify-between gap-8">

            {/* ── Logo ──────────────────────────────────────── */}
            <motion.a
              href="/"
              onClick={(e) => scrollTo("#home", e)}
              className="shrink-0 group select-none"
            >
              <span
                style={{ fontFamily: "var(--font-bebas)", letterSpacing: "0.18em" }}
                className="text-warm-white group-hover:text-gold transition-colors duration-300"
              >
                BLADE
              </span>
              <span
                style={{ fontFamily: "var(--font-bebas)", letterSpacing: "0.18em" }}
                className="text-gold mx-1"
              >
                &amp;
              </span>
              <span
                style={{ fontFamily: "var(--font-bebas)", letterSpacing: "0.18em" }}
                className="text-warm-white group-hover:text-gold transition-colors duration-300"
              >
                CO.
              </span>
            </motion.a>

            {/* ── Desktop nav ───────────────────────────────── */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7"
            >
              {NAV_LINKS.map(({ label, href, section }, i) => {
                const isActive = activeSection === section;
                return (
                  <div
                    key={label}
                    className="relative"
                  >
                    <a
                      href={href}
                      onClick={(e) => scrollTo(href, e)}
                      aria-current={isActive ? "page" : undefined}
                      className="flex flex-col items-center gap-1.5 py-1"
                    >
                      <span
                        className="text-[0.58rem] tracking-[0.32em] uppercase"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        <SplitHoverText text={label} isActive={isActive} />
                      </span>

                      {/* Animated gold dot — slides via layoutId */}
                      {isActive && (
                        <motion.span
                          layoutId={dotId}
                          className="w-1 h-1 rounded-full bg-gold"
                          transition={{ duration: 0.4, ease: EXPO }}
                        />
                      )}
                    </a>
                  </div>
                );
              })}
            </nav>

            {/* ── Right: Book CTA + hamburger ───────────────── */}
            <div className="flex items-center gap-4">

              {/* Desktop CTA */}
              <div className="hidden md:block">
                <MagneticWrapper strength={0.35}>
                  <button
                    onClick={scrollToBooking}
                    className="group relative inline-flex items-center gap-2 bg-gold text-obsidian px-6 py-2.5 text-[0.58rem] font-bold tracking-[0.28em] uppercase overflow-hidden hover:bg-gold-light transition-colors duration-300"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {/* Perpetual shimmer sweep */}
                    <motion.span
                      aria-hidden="true"
                      animate={{ x: ["-115%", "235%"] }}
                      transition={{
                        duration: 1.35,
                        repeat: Infinity,
                        repeatDelay: 2.5,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent -skew-x-12 pointer-events-none"
                    />
                    <span className="relative z-10">{t("nav.bookAppointment")}</span>
                  </button>
                </MagneticWrapper>
              </div>

              {/* Mobile: compact Book link */}
              <button
                onClick={scrollToBooking}
                className="md:hidden text-gold text-[0.56rem] tracking-[0.3em] uppercase"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {t("nav.bookShort")}
              </button>

              {/* Hamburger button */}
              <button
                onClick={() => setMenuOpen((o) => !o)}
                aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-sm hover:bg-white/5 transition-colors duration-200"
              >
                <HamburgerIcon isOpen={menuOpen} />
              </button>
            </div>
          </div>
        </div>

        {/* ── Glassmorphism progress shimmer line at very bottom ─ */}
        <motion.div
          animate={{ scaleX: scrolled ? 1 : 0, opacity: scrolled ? 1 : 0 }}
          style={{ originX: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-gold/30 to-transparent pointer-events-none"
        />
      </motion.header>

      {/* ─────────────────────────── MOBILE MENU OVERLAY ─── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.56, ease: EXPO }}
            className="fixed inset-0 z-40 bg-obsidian flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Radial ambient glow */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 700px 500px at 50% 55%, rgba(201,168,76,0.06), transparent)",
              }}
            />

            {/* Decorative label */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="absolute top-[88px] left-6 text-muted/30 text-[0.52rem] tracking-[0.5em] uppercase"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {t("nav.navigation")}
            </motion.p>

            {/* Nav links — staggered slide-up */}
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col items-center relative z-10"
            >
              {NAV_LINKS.map(({ label, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  onClick={(e) => scrollTo(href, e)}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 30, opacity: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.04 + i * 0.085,
                    ease: EXPO,
                  }}
                  className="group relative px-10 py-2 block text-warm-white/70 hover:text-warm-white transition-colors duration-300"
                  style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: "clamp(2.8rem, 12vw, 4.8rem)",
                    letterSpacing: "0.07em",
                    lineHeight: 1.1,
                  }}
                >
                  {/* Stagger each word character on hover */}
                  <span className="relative inline-block">
                    {label}
                    {/* Underline trace */}
                    <motion.span
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.35, ease: EXPO }}
                      style={{ originX: 0 }}
                      className="absolute bottom-0.5 left-0 right-0 h-px bg-gold pointer-events-none"
                    />
                  </span>

                  {/* Gold accent on far right */}
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-gold"
                  />
                </motion.a>
              ))}
            </nav>

            {/* Book Appointment CTA */}
            <motion.button
              onClick={scrollToBooking}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.55, delay: 0.38, ease: EXPO }}
              className="relative z-10 mt-8 bg-gold text-obsidian px-12 py-4 font-bold tracking-[0.28em] uppercase hover:bg-gold-light transition-colors duration-300"
              style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem" }}
            >
              {t("nav.bookAppointment")}
            </motion.button>

            {/* Footer tag line */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="absolute bottom-8 text-muted/25 text-[0.52rem] tracking-[0.45em] uppercase"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {t("nav.tagline")}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
