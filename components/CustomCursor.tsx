"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorVariant = "default" | "hover" | "image";

export default function CustomCursor() {
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [visible, setVisible] = useState(false);
  const [allowCustom, setAllowCustom] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAllowCustom(!q.matches);
    sync();
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, []);

  const mX = useMotionValue(-200);
  const mY = useMotionValue(-200);

  // Dot — snaps to cursor precisely
  const dotX = useSpring(mX, { stiffness: 1800, damping: 80, mass: 0.25 });
  const dotY = useSpring(mY, { stiffness: 1800, damping: 80, mass: 0.25 });

  // Ring — lags behind for premium feel
  const ringX = useSpring(mX, { stiffness: 140, damping: 16, mass: 1.1 });
  const ringY = useSpring(mY, { stiffness: 140, damping: 16, mass: 1.1 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if ("ontouchstart" in window) return;
    if (!allowCustom) return;

    const onMove = (e: MouseEvent) => {
      mX.set(e.clientX);
      mY.set(e.clientY);
      setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as Element;
      if (
        el.closest(
          "button, a, [role='button'], input, select, textarea, label"
        )
      ) {
        setVariant("hover");
      } else if (el.closest("img")) {
        setVariant("image");
      } else {
        setVariant("default");
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", () =>
      setVisible(false)
    );
    document.documentElement.addEventListener("mouseenter", () =>
      setVisible(true)
    );

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
    };
  }, [mX, mY, allowCustom]);

  if (!allowCustom) return null;

  const ringSize =
    variant === "hover" ? 58 : variant === "image" ? 72 : 30;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-9999 pointer-events-none hidden lg:block"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s ease" }}
    >
      {/* Precise dot */}
      <motion.span
        style={{ left: dotX, top: dotY }}
        animate={{
          width: variant === "hover" ? 0 : 7,
          height: variant === "hover" ? 0 : 7,
          backgroundColor:
            variant === "image" ? "#c9a84c" : "#f0ebe2",
        }}
        transition={{ duration: 0.15 }}
        className="absolute rounded-full -translate-x-1/2 -translate-y-1/2"
      />

      {/* Lagged ring */}
      <motion.span
        style={{ left: ringX, top: ringY }}
        animate={{
          width: ringSize,
          height: ringSize,
          borderColor:
            variant === "hover"
              ? "rgba(201,168,76,0.9)"
              : variant === "image"
              ? "rgba(240,235,226,0.35)"
              : "rgba(201,168,76,0.45)",
        }}
        transition={{ type: "spring", stiffness: 280, damping: 28 }}
        className="absolute rounded-full border -translate-x-1/2 -translate-y-1/2"
      />
    </div>
  );
}
