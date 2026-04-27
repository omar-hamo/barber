"use client";

import { useMemo, useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe, MessageCircle, Users } from "lucide-react";
import MagneticWrapper from "./MagneticWrapper";
import { useLenis } from "./LenisProvider";
import { useShopStatus } from "@/hooks/useShopStatus";
import { getPrefersReducedMotion } from "@/lib/prefersReducedMotion";
import { useLocale } from "@/contexts/LocaleContext";

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const socialLinks = [
  { icon: Globe,         label: "Website",   href: "#" },
  { icon: MessageCircle, label: "Chat",      href: "#" },
  { icon: Users,         label: "Community", href: "#" },
];


interface Props {
  onBookClick?: () => void;
}

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EXPO } },
};

function NavLink({
  label,
  id: sectionId,
  onClick,
}: {
  label: string;
  id: string;
  onClick: (e: React.MouseEvent) => void;
}) {
  return (
    <a href={`#${sectionId}`} onClick={onClick} className="group inline-block">
      <span
        className="text-muted text-[0.65rem] tracking-[0.35em] uppercase group-hover:text-warm-white transition-colors duration-300"
        style={{ fontFamily: "var(--font-inter)" }}
      >
        {label}
      </span>
      <span className="block h-px w-0 bg-gold group-hover:w-full transition-[width] duration-500 ease-out mt-1.5" />
    </a>
  );
}

function JoinClubButton({ label }: { label: string }) {
  const [hover, setHover] = useState(false);
  return (
    <motion.button
      type="submit"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="relative overflow-hidden border border-gold/45 px-7 py-3 w-full sm:w-auto"
      whileTap={{ scale: 0.98 }}
    >
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-gold"
        initial={{ y: "101%" }}
        animate={{ y: hover ? "0%" : "101%" }}
        transition={{ duration: 0.45, ease: EXPO }}
      />
      <span
        className={`relative z-10 text-[0.6rem] font-semibold tracking-[0.32em] uppercase block text-center ${
          hover ? "text-obsidian" : "text-gold"
        } transition-colors duration-200`}
        style={{ fontFamily: "var(--font-inter)" }}
      >
        {label}
      </span>
    </motion.button>
  );
}

export default function RevealFooter({ onBookClick }: Props) {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  const lenisRef = useLenis();
  const shop = useShopStatus();
  const reducedMotion = useMemo(() => getPrefersReducedMotion(), []);
  const { t } = useLocale();

  const EXPLORE = [
    { label: t("footer.exploreHome"),     id: "home"     },
    { label: t("footer.exploreServices"), id: "services" },
    { label: t("footer.explorePricing"),  id: "booking"  },
    { label: t("footer.exploreGallery"),  id: "gallery"  },
    { label: t("footer.exploreTeam"),     id: "team"     },
  ];

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (id === "home") {
      lenisRef?.current?.scrollTo(0, { duration: 1.4 });
    } else {
      lenisRef?.current?.scrollTo(`#${id}`, { duration: 1.5, offset: -72 });
    }
  };

  const onNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setJoined(true);
    setEmail("");
  };

  return (
    <footer
      id="footer"
      className="relative w-full max-w-none bg-[#050403] text-warm-white overflow-hidden"
    >
      {/* Ambient Light - Extended for full width */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[min(100vw,1400px)] h-[400px] bg-gold/5 rounded-full blur-[140px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/25 to-transparent" />
      </div>

      <div className="section-shell relative z-10 pt-16 md:pt-24">
        <div className="w-full min-w-0 ">
          {/* Top row - Full Width justify-between */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EXPO }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 w-full"
          >
            <div className="min-w-0 max-w-none">
              <span className="section-eyebrow mb-5 block">
                Blade &amp; Co.
              </span>
              <div
                className="text-warm-white"
                style={{
                  fontFamily: "var(--font-bebas)",
                  fontSize: "clamp(2.5rem, 7vw, 6rem)",
                  lineHeight: 0.9,
                  letterSpacing: "0.12em",
                }}
              >
                {t("footer.staySharp")}
                <br />
                {t("footer.lookExpensive")}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="text-left sm:text-right">
                <p
                  className="text-[0.55rem] tracking-[0.3em] uppercase text-gold/50 mb-2"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {t("footer.inquiries")}
                </p>
                <a
                  href="tel:+31531234567"
                  className="text-warm-white text-xl md:text-2xl tracking-tighter hover:text-gold transition-colors duration-300"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  +31 53 123 4567
                </a>
              </div>
              <MagneticWrapper>
                <button
                  type="button"
                  onClick={onBookClick}
                  className="group inline-flex items-center gap-4 bg-gold text-obsidian px-12 py-5 font-bold text-[0.7rem] tracking-[0.25em] uppercase hover:bg-gold-light transition-all duration-500 shadow-2xl shadow-gold/10"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {t("footer.bookAppointment")}
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>
              </MagneticWrapper>
            </div>
          </motion.div>

          <div className="mt-16 md:mt-20 h-px bg-white/5 w-full" />

          {/* Grid - Spread across the screen */}
          <motion.div
            variants={reducedMotion ? undefined : containerVariants}
            initial={reducedMotion ? undefined : "hidden"}
            whileInView={reducedMotion ? undefined : "show"}
            viewport={{ once: true, amount: 0.2 }}
            className="mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-x-24 w-full"
          >
            {/* Col 1: Brand Info */}
            <motion.div
              variants={reducedMotion ? undefined : itemVariants}
              className="flex flex-col gap-6"
            >
              <div
                className="text-warm-white"
                style={{
                  fontFamily: "var(--font-bebas)",
                  fontSize: "1.8rem",
                  letterSpacing: "0.2em",
                }}
              >
                BLADE &amp; CO.
              </div>
              <p
                className="text-muted/70 text-sm leading-relaxed w-full max-w-none"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {t("footer.brandDesc")}
              </p>
              <div className="flex items-center gap-3 mt-4">
                {socialLinks.map(({ icon: Icon, label, href }) => (
                  <MagneticWrapper key={label} strength={0.4}>
                    <a
                      href={href}
                      className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-muted hover:border-gold hover:text-gold transition-all duration-300 bg-white/2"
                    >
                      <Icon size={16} />
                    </a>
                  </MagneticWrapper>
                ))}
              </div>
            </motion.div>

            {/* Col 2: Location */}
            <motion.div
              variants={reducedMotion ? undefined : itemVariants}
              className="flex flex-col gap-5"
            >
              <h3
                className="text-[0.6rem] tracking-[0.4em] uppercase text-gold"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {t("footer.locationLabel")}
              </h3>
              <address
                className="not-italic text-muted/80 text-sm leading-loose"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                  H.J. van Heekplein 12
                  <br />
                  7511 JK Enschede, NL
                  <br />
                  {t("footer.country")}
              </address>
              {shop && (
                <div
                  className={`mt-2 flex items-center gap-3 text-[0.6rem] tracking-[0.2em] uppercase font-medium ${shop.isOpen ? "text-gold" : "text-muted/60"}`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${shop.isOpen ? "bg-gold animate-pulse" : "bg-muted/40"}`}
                  />
                  {shop.label} — {shop.detail}
                </div>
              )}
            </motion.div>

            {/* Col 3: Newsletter */}
            <motion.div
              variants={reducedMotion ? undefined : itemVariants}
              className="flex flex-col gap-5"
            >
              <h3
                className="text-[0.6rem] tracking-[0.4em] uppercase text-gold"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {t("footer.newsletter")}
              </h3>
              {joined ? (
                <p className="text-sm text-gold/80 italic">
                  {t("footer.newsletterSuccess")}
                </p>
              ) : (
                <form onSubmit={onNewsletter} className="flex flex-col gap-4">
                  <div className="border-b border-white/10 focus-within:border-gold transition-colors py-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t("footer.emailPlaceholder")}
                      className="w-full bg-transparent text-sm placeholder:text-muted/30 focus:outline-none"
                    />
                  </div>
                  <JoinClubButton label={t("footer.joinClub")} />
                </form>
              )}
            </motion.div>

            {/* Col 4: Navigation */}
            <motion.div
              variants={reducedMotion ? undefined : itemVariants}
              className="flex flex-col gap-5"
            >
              <h3
                className="text-[0.6rem] tracking-[0.4em] uppercase text-gold"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {t("footer.exploreLabel")}
              </h3>
              <nav className="flex flex-col gap-4">
                {EXPLORE.map((item) => (
                  <NavLink
                    key={item.id}
                    id={item.id}
                    label={item.label}
                    onClick={(e) => scrollToSection(e, item.id)}
                  />
                ))}
              </nav>
            </motion.div>
          </motion.div>

          {/* Footer Bottom - Full Width */}
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 w-full">
            <p
              className="text-warm-white/50 text-[0.55rem] tracking-[0.3em] uppercase"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              © {new Date().getFullYear()} Blade &amp; Co. {t("footer.copyright")}
            </p>
            <div className="flex gap-8">
              <a
                href="#"
                className="text-warm-white/50 text-[0.55rem] tracking-[0.3em] uppercase hover:text-gold transition-colors duration-300"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {t("footer.privacy")}
              </a>
              <a
                href="#"
                className="text-warm-white/50 text-[0.55rem] tracking-[0.3em] uppercase hover:text-gold transition-colors duration-300"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {t("footer.terms")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
