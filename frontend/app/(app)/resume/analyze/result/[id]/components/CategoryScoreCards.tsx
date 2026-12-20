"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { ScoreIndicator } from "@/src/components/visualizations";

interface CategoryScore {
  id: string;
  label: string;
  score: number;
  weight: number;
  status: "good" | "warning" | "critical";
  reason: string;
}

interface CategoryScoreCardsProps {
  categories: CategoryScore[];
  onCategoryClick: (categoryId: string) => void;
}

export function CategoryScoreCards({ categories, onCategoryClick }: CategoryScoreCardsProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-4" aria-label="Category Scores">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:flex sm:overflow-x-auto gap-3 pb-2 scrollbar-hide sm:snap-x sm:snap-mandatory">
          {categories.map((cat, i) => (
            <motion.button
              key={cat.id}
              onClick={() => onCategoryClick(cat.id)}
              className="group relative sm:flex-shrink-0 sm:w-[200px] sm:snap-start p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/45 hover:shadow-sm transition-all cursor-pointer text-left"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.35 }}
              title={`${cat.label}: ${cat.weight}% weight`}
            >
              <div className="flex items-start justify-between mb-2.5">
                <ScoreIndicator score={cat.score} maxScore={100} size={48} variant="ring" />
                <span className="type-tech-label font-mono text-[10px] text-[#7E778B] inline-flex items-center gap-0.5 mt-1">
                  {cat.weight}%
                  <ChevronRight
                    size={13}
                    className="text-[#7E778B] group-hover:text-[#5F4A8B] group-hover:translate-x-0.5 transition-all"
                  />
                </span>
              </div>
              <h3 className="font-heading text-[13px] font-semibold text-[#28252D] m-0 mb-1">
                {cat.label}
              </h3>
              <p className="font-sans text-[11px] font-normal text-[#7E778B] leading-snug m-0 line-clamp-2">
                {cat.reason}
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
