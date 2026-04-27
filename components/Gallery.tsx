"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLocale } from "@/contexts/LocaleContext";

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const GALLERY_SRCS = [
  { src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=700&q=80&fit=crop", wide: false },
  { src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=700&q=80&fit=crop", wide: true  },
  { src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=700&q=80&fit=crop", wide: false },
  { src: "https://images.unsplash.com/photo-1560707303-4e980ce876ad?w=700&q=80&fit=crop",   wide: true  },
  { src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&q=80&fit=crop", wide: false },
  { src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=700&q=80&fit=crop", wide: true  },
];

type GalleryImage = { src: string; wide: boolean; alt: string };

function GalleryRow({
  items,
  duration,
  reverse = false,
  rowHeight = "h-64 md:h-72",
}: {
  items: GalleryImage[];
  duration: number;
  reverse?: boolean;
  rowHeight?: string;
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
        className="flex gap-5 w-max will-change-transform"
      >
        {items.map((img, i) => (
          <div
            key={i}
            className={`relative ${rowHeight} ${
              img.wide ? "w-80 md:w-96" : "w-52 md:w-60"
            } shrink-0 overflow-hidden group`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-all duration-700"
              sizes="450px"
            />
            <div className="absolute inset-0 bg-obsidian/25 group-hover:bg-obsidian/0 transition-colors duration-500" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Gallery() {
  const { t } = useLocale();

  const galleryImages: GalleryImage[] = GALLERY_SRCS.map((item, i) => ({
    ...item,
    alt: t(`gallery.alt${i}`),
  }));
  const ITEMS = [...galleryImages, ...galleryImages];

  return (
    <section
      id="gallery"
      className="relative w-full max-w-none py-32 md:py-20 bg-charcoal overflow-hidden"
    >
      <div className="section-line" />

      {/* Section header */}
      <div className="section-shell mb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="min-w-full">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EXPO }}
              className="section-eyebrow text-center"
            >
              {t("gallery.eyebrow")}
            </motion.span>
            <div>
              <motion.h2
                initial={{ y: "110%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.1, ease: EXPO }}
                className="section-title text-center"
              >
                {t("gallery.title")}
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
            Each style is a collaboration between barber and client — a
            reflection of individuality.
          </motion.p> */}
        </div>
      </div>

      {/* Two marquee rows — opposite directions */}
      <div className="space-y-3">
        <GalleryRow items={ITEMS} duration={30} />
        <GalleryRow
          items={ITEMS}
          duration={38}
          reverse
          rowHeight="h-56 md:h-64"
        />
      </div>

      <div className="absolute bottom-0 inset-x-0 h-px bg-linear-to-r from-transparent via-gold/25 to-transparent" />
    </section>
  );
}
