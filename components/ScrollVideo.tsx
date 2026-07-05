"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

export default function ScrollVideo({
  src,
  className,
  children,
  onMidpoint,
  onEnd,
  scaleParallax = true,
}: {
  src: string;
  className?: string;
  children?: React.ReactNode;
  onMidpoint?: () => void;
  onEnd?: () => void;
  scaleParallax?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [duration, setDuration] = useState(0);
  const midFired = useRef(false);
  const endFired = useRef(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], scaleParallax ? [1, 1.08] : [1, 1]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const setup = () => setDuration(video.duration || 0);
    video.addEventListener("loadedmetadata", setup);
    return () => video.removeEventListener("loadedmetadata", setup);
  }, []);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      const video = videoRef.current;
      if (!video || !duration) return;
      const clamped = Math.min(Math.max(v, 0), 1);
      video.currentTime = clamped * duration;

      if (clamped > 0.5 && !midFired.current) {
        midFired.current = true;
        onMidpoint?.();
      }
      if (clamped > 0.92 && !endFired.current) {
        endFired.current = true;
        onEnd?.();
      }
      if (clamped < 0.4) midFired.current = false;
      if (clamped < 0.85) endFired.current = false;
    });
    return () => unsub();
  }, [scrollYProgress, duration, onMidpoint, onEnd]);

  return (
    <div ref={containerRef} className={cn("relative h-[220vh]", className)}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.video
          ref={videoRef}
          src={src}
          muted
          playsInline
          preload="auto"
          style={{ scale }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/20 via-transparent to-ink/50" />
        {children}
      </div>
    </div>
  );
}
