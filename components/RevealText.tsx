"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function RevealText({
  lines,
  className,
  lineClassName,
  delay = 0,
}: {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
}) {
  return (
    <div className={className}>
      {lines.map((line, i) => (
        <div key={i} className="reveal-mask">
          <motion.p
            initial={{ y: "110%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{
              duration: 1,
              delay: delay + i * 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={cn("font-display", lineClassName)}
          >
            {line}
          </motion.p>
        </div>
      ))}
    </div>
  );
}
