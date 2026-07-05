"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";

const images = [
  { src: "/images/gallery/gallery-1.png", alt: "The dining room, warmly lit" },
  { src: "/images/gallery/gallery-2.png", alt: "Archways into the inner chambers" },
  { src: "/images/gallery/gallery-3.png", alt: "Black dumplings, tableside" },
  { src: "/images/gallery/gallery-4.png", alt: "Crisp sushi roll, plated" },
  { src: "/images/gallery/gallery-5.png", alt: "Fresh pizza at the table" },
  { src: "/images/gallery/gallery-6.png", alt: "A quiet corner of the bungalow" },
  { src: "/images/food1.png", alt: "Signature plate, close up" },
  { src: "/images/food2.png", alt: "Sushi detail" },
  { src: "/images/food3.png", alt: "Pizza, fresh from the tiles" },
];

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <main className="bg-cream min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto mb-16 text-center">
        <span className="eyebrow text-clay">A Visual Journey</span>
        <h1 className="font-display text-4xl md:text-6xl text-ink mt-4">Gallery</h1>
        <p className="text-ink/60 max-w-xl mx-auto mt-4">
          A 200-year-old heritage bungalow, restored in Art Deco elegance — captured room by room, plate by plate.
        </p>
      </div>

      <div className="max-w-6xl mx-auto columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {images.map((img, i) => (
          <BlurFade key={img.src} inView inViewMargin="-80px" delay={0.05 * (i % 3)}>
            <button
              onClick={() => setActive(i)}
              className="block w-full break-inside-avoid overflow-hidden rounded-2xl group"
            >
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={900}
                  height={700}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </div>
            </button>
          </BlurFade>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-ink/95 flex items-center justify-center p-6"
            onClick={() => setActive(null)}
          >
            <button
              className="absolute top-6 right-6 text-cream/70 hover:text-cream"
              onClick={() => setActive(null)}
              aria-label="Close"
            >
              <X size={28} />
            </button>
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-4xl w-full"
            >
              <Image
                src={images[active].src}
                alt={images[active].alt}
                width={1400}
                height={1000}
                className="w-full h-auto rounded-xl"
              />
              <p className="text-cream/60 text-center mt-4 font-body text-sm">
                {images[active].alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
