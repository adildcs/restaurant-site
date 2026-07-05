"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ScrollVideo from "@/components/ScrollVideo";
import RevealText from "@/components/RevealText";

const highlights = [
  "Handcrafted, globe-spanning vegetarian cuisine",
  "A 200-year-old bungalow reborn in Art Deco elegance",
  "Built for long lunches and unforgettable gatherings",
];

const navCards = [
  { href: "/gallery", title: "Gallery", desc: "Step inside the bungalow" },
  { href: "/menu", title: "Menu", desc: "A multi-continental story" },
  { href: "/contact", title: "Contact", desc: "Find us in Tilakwadi" },
];

export default function Home() {
  const [showHighlights, setShowHighlights] = useState(false);
  const [showCards, setShowCards] = useState(false);

  return (
    <main className="bg-cream">
      {/* HERO */}
      <ScrollVideo src="/videos/hero.mp4" scaleParallax>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="eyebrow text-cream/80 mb-6"
          >
            Tilakwadi &middot; Belagavi
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl md:text-7xl text-cream leading-[1.05]"
          >
            Pink Verranda
          </motion.h1>
        </div>
      </ScrollVideo>

      {/* HERO CLOSING TEXT */}
      <section className="relative py-32 md:py-48 px-6 bg-cream">
        <div className="max-w-3xl mx-auto text-center">
          <RevealText
            lines={[
              "Every cup tells a story.",
              "Every meal creates memories.",
              "Welcome to Pink Verranda.",
            ]}
            className="space-y-1"
            lineClassName="text-3xl md:text-5xl text-ink"
          />
        </div>
      </section>

      {/* DETAIL VIDEO SECTION */}
      <ScrollVideo
        src="/videos/detail.mp4"
        onMidpoint={() => setShowHighlights(true)}
        onEnd={() => setShowCards(true)}
      >
        <div className="absolute inset-0 flex items-end md:items-center justify-center px-6 pb-24 md:pb-0">
          <AnimatePresence>
            {showHighlights && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-4 md:grid-cols-3 max-w-4xl"
              >
                {highlights.map((h, i) => (
                  <motion.div
                    key={h}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 * i, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-2xl bg-cream/10 backdrop-blur-md border border-cream/20 px-6 py-5 text-cream text-sm md:text-base font-body"
                  >
                    {h}
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ScrollVideo>

      {/* NAV CARDS */}
      <section className="py-24 md:py-32 px-6 bg-cream">
        <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-3">
          {navCards.map((c, i) => (
            <motion.div
              key={c.href}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ delay: i * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={c.href}
                className="group block rounded-3xl border border-ink/10 bg-sand/50 hover:bg-sand transition-colors duration-500 p-8 h-56 flex flex-col justify-between"
              >
                <span className="eyebrow text-clay">{c.desc}</span>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-3xl text-ink">{c.title}</h3>
                  <ArrowUpRight className="text-ink/40 group-hover:text-ink group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* RESERVATION VIDEO SECTION */}
      <ScrollVideo src="/videos/reservation.mp4" scaleParallax={false}>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <RevealText
            lines={["Celebrate moments.", "Share conversations.", "Experience Pink Verranda."]}
            className="mb-10"
            lineClassName="text-3xl md:text-5xl text-cream"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              href="/book"
              className="inline-flex items-center gap-3 rounded-full bg-cream text-ink px-10 py-4 font-body text-sm tracking-widest2 uppercase hover:bg-gold hover:text-cream transition-colors duration-500"
            >
              Reserve Now
              <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        </div>
      </ScrollVideo>
    </main>
  );
}
