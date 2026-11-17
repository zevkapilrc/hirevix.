"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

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

function getCategoryColor(score: number): { ring: string; bg: string; text: string; border: string } {
  if (score >= 80) {
    return { ring: "#10B981", bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" };
  }
  if (score >= 60) {
    return { ring: "#0D9488", bg: "bg-teal-50", text: "text-teal-700", border: "border-teal-200" };
  }
  if (score >= 40) {
    return { ring: "#F59E0B", bg: "bg-amber-50", text: "text-amber-800", border: "border-amber-200" };
  }
  return { ring: "#DC2626", bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200" };
}

function MiniScoreRing({ score, color, size = 48 }: { score: number; color: string; size?: number }) {
  const strokeWidth = 5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative shrink-0">
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke="#FAF8FF" strokeWidth={strokeWidth} fill="transparent"
        />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={circumference} strokeDashoffset={offset}
          strokeLinecap="round" fill="transparent"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-bold font-mono" style={{ color }}>{score}</span>
      </div>
    </div>
  );
}

export function CategoryScoreCards({ categories, onCategoryClick }: CategoryScoreCardsProps) {
  return (
    <section className="py-4" aria-label="Category Scores">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory">
          {categories.map((cat, i) => {
            const config = getCategoryColor(cat.score);
            return (
              <motion.button
                key={cat.id}
                onClick={() => onCategoryClick(cat.id)}
                className="group relative flex-shrink-0 w-[190px] snap-start p-4 rounded-xl bg-white border border-[#FAF8FF] hover:border-[#6941F5]/30 hover:shadow-md transition-all cursor-pointer text-left"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                title={`${cat.label}: ${cat.weight}% of score`}
              >
                <div className="flex items-start justify-between mb-2.5">
                  <MiniScoreRing score={cat.score} color={config.ring} />
                  <ChevronRight
                    size={14}
                    className="text-[#6B6585] group-hover:text-[#6941F5] group-hover:translate-x-0.5 transition-all mt-1"
                  />
                </div>
                <h3 className="text-sm font-bold text-[#120D2B] m-0 mb-1">{cat.label}</h3>
                <p className="text-[11px] text-[#6B6585] leading-snug m-0 line-clamp-2">
                  {cat.reason}
                </p>

                {/* Weight tooltip on hover */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-[#120D2B] text-white text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-md">
                  {cat.label}: {cat.weight}% of score
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
