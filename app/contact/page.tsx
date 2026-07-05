"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Phone, Instagram, Clock, ArrowUpRight } from "lucide-react";

const mapsUrl = "https://maps.app.goo.gl/LhLM6MkTnCTyCdnb8";
const phone = "0831 350 1044";
const instagram = "https://www.instagram.com/pinkverranda";

export default function ContactPage() {
  return (
    <main className="bg-cream">
      {/* Hero */}
      <section className="relative h-[70vh] w-full overflow-hidden">
        <Image src="/images/contact.png" alt="Pink Verranda, Tilakwadi" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-ink/40 flex items-end">
          <div className="p-6 md:p-16">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="eyebrow text-cream/80"
            >
              Find Us
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl md:text-7xl text-cream mt-3"
            >
              Visit Pink Verranda
            </motion.h1>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="max-w-5xl mx-auto px-6 py-20 grid gap-10 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          <div className="flex gap-4">
            <MapPin className="text-clay shrink-0 mt-1" size={20} />
            <div>
              <h3 className="font-display text-xl text-ink">Address</h3>
              <p className="text-ink/60 text-sm mt-1">
                140, Champa Building, Mangalwar Peth, Tilakwadi,
                <br />
                Belagavi, Karnataka 590006, India
              </p>
              <p className="text-ink/40 text-xs mt-1">Near Bank of Maharashtra</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Phone className="text-clay shrink-0 mt-1" size={20} />
            <div>
              <h3 className="font-display text-xl text-ink">Phone</h3>
              <p className="text-ink/60 text-sm mt-1">{phone}</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Clock className="text-clay shrink-0 mt-1" size={20} />
            <div>
              <h3 className="font-display text-xl text-ink">Hours</h3>
              <p className="text-ink/60 text-sm mt-1">Monday – Sunday, 11:30 AM – 11:00 PM</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Instagram className="text-clay shrink-0 mt-1" size={20} />
            <div>
              <h3 className="font-display text-xl text-ink">Instagram</h3>
              <p className="text-ink/60 text-sm mt-1">@pinkverranda</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4"
        >
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-2xl border border-ink/10 bg-sand/50 hover:bg-sand transition-colors px-6 py-5"
          >
            <span className="font-body text-ink">Get Directions</span>
            <ArrowUpRight className="text-ink/40 group-hover:text-ink transition-colors" size={18} />
          </a>
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="group flex items-center justify-between rounded-2xl border border-ink/10 bg-sand/50 hover:bg-sand transition-colors px-6 py-5"
          >
            <span className="font-body text-ink">Call Now</span>
            <ArrowUpRight className="text-ink/40 group-hover:text-ink transition-colors" size={18} />
          </a>
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-2xl border border-ink/10 bg-sand/50 hover:bg-sand transition-colors px-6 py-5"
          >
            <span className="font-body text-ink">Follow on Instagram</span>
            <ArrowUpRight className="text-ink/40 group-hover:text-ink transition-colors" size={18} />
          </a>

          <div className="rounded-2xl overflow-hidden border border-ink/10 mt-2 h-64">
            <iframe
              title="Pink Verranda Map"
              src="https://www.google.com/maps?q=Pink+Verranda+Tilakwadi+Belagavi&output=embed"
              className="w-full h-full grayscale-[20%]"
              loading="lazy"
            />
          </div>
        </motion.div>
      </section>
    </main>
  );
}
