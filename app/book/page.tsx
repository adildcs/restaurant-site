"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import RevealText from "@/components/RevealText";

export default function BookPage() {
  return (
    <main className="bg-cream">
      <section className="relative h-screen w-full overflow-hidden">
        <Image src="/images/book.png" alt="A table set at Pink Verranda" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-ink/40" />

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <RevealText
            lines={[
              "Reserve your perfect table.",
              "Enjoy handcrafted food.",
              "Create unforgettable memories.",
            ]}
            className="mb-14"
            lineClassName="text-3xl md:text-5xl text-cream"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-cream text-ink px-10 py-4 font-body text-sm tracking-widest2 uppercase hover:bg-gold hover:text-cream transition-colors duration-500"
            >
              Dine In
              <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              title="Order online link coming soon"
              className="group inline-flex items-center gap-3 rounded-full border border-cream/60 text-cream px-10 py-4 font-body text-sm tracking-widest2 uppercase hover:bg-cream hover:text-ink transition-colors duration-500"
            >
              Order Online
              <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
