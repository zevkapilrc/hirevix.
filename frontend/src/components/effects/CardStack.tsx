"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CardStackItem {
  id: string;
  content: React.ReactNode;
}

export interface CardStackProps {
  items: CardStackItem[];
  className?: string;
}

/**
 * CardStack — Interactive stacked card switcher for featured quotes/previews.
 * Keyboard and button accessible, honors prefers-reduced-motion.
 */
export function CardStack({ items, className }: CardStackProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  if (!items.length) return null;

  const prev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIndex((i) => (i + 1) % items.length);

  return (
    <div className={cn("relative w-full", className)}>
      <div className="relative min-h-[220px]">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((item, idx) => {
            const offset = (idx - activeIndex + items.length) % items.length;
            if (offset > 2) return null;

            const isFront = offset === 0;
            return (
              <motion.div
                key={item.id}
                style={{
                  zIndex: items.length - offset,
                  transformOrigin: "top center",
                }}
                initial={
                  reduceMotion
                    ? false
                    : { scale: 0.94, y: 16, opacity: 0 }
                }
                animate={{
                  scale: 1 - offset * 0.04,
                  y: offset * 12,
                  opacity: isFront ? 1 : 0.72 - offset * 0.18,
                }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { x: -28, opacity: 0, scale: 0.96 }
                }
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "rounded-[16px] bg-surface border border-line shadow-level-2",
                  isFront ? "relative" : "absolute inset-x-0 top-0 pointer-events-none select-none"
                )}
              >
                {item.content}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View card ${idx + 1}`}
              className={cn(
                "h-2 rounded-full transition-all duration-200 cursor-pointer border-none",
                idx === activeIndex ? "w-6 bg-forest-900" : "w-2 bg-line hover:bg-forest-400"
              )}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="w-11 h-11 rounded-[12px] bg-surface border border-line hover:border-primary-300 text-ink-950 flex items-center justify-center shadow-level-1 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="w-11 h-11 rounded-[12px] bg-surface border border-line hover:border-primary-300 text-ink-950 flex items-center justify-center shadow-level-1 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default CardStack;
