"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

export interface SlideItem {
  id: number;
  img: string;
}

export function CarouselSlider({
  slides,
  className,
}: {
  slides: SlideItem[];
  className?: string;
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const t = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 3200);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <div className={cn("relative w-full max-w-xs overflow-hidden rounded-xl border border-white/10 bg-neutral-950 p-2", className)}>
      <div className="relative h-44 w-full overflow-hidden rounded-lg bg-black">
        <AnimatePresence mode="wait">
          <motion.img
            key={slides[active]?.id || active}
            src={slides[active]?.img}
            alt="Carousel slide"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="h-full w-full object-cover"
          />
        </AnimatePresence>

        {/* Telemetry overlay pill */}
        <div className="absolute bottom-2 left-2 flex items-center gap-1.5 rounded bg-black/70 px-2 py-0.5 backdrop-blur-md border border-white/10">
          <span className="h-1.5 w-1.5 rounded-full bg-[#8A1F38] animate-pulse" />
          <span className="font-mono text-[9px] uppercase tracking-wider text-white/80">
            SLIDE {active + 1}/{slides.length}
          </span>
        </div>
      </div>

      {/* Slide dots */}
      <div className="mt-2 flex items-center justify-center gap-1.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={cn(
              "h-1 rounded-full transition-all",
              i === active ? "w-5 bg-[#8A1F38]" : "w-1.5 bg-white/20 hover:bg-white/40"
            )}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
