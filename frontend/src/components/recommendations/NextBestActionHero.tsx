"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Flame,
  CheckCircle2,
  Compass,
  FileText,
  MessagesSquare,
  GraduationCap
} from "lucide-react";
import { RecommendationItemDTO } from "../../types/recommendation";

interface NextBestActionHeroProps {
  action: RecommendationItemDTO | null;
  onComplete?: (id: number) => void;
  className?: string;
}

export function NextBestActionHero({
  action,
  onComplete,
  className = "",
}: NextBestActionHeroProps) {
  if (!action) return null;

  return (
    <div
      data-testid="nba-hero-container"
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#17143F] via-[#241F55] to-[#17143F] text-white p-6 sm:p-8 shadow-xl border border-white/10 select-none ${className}`}
    >
      {/* Decorative ambient background glows */}
      <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#6941F5]/30 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full bg-[#10B981]/20 blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-2.5">
          {/* Badge row */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#6941F5] text-white text-xs font-bold uppercase tracking-wider shadow-xs">
              <Flame className="w-3.5 h-3.5 text-amber-300" />
              <span>Next Best Action</span>
            </span>

            {action.subtitle && (
              <span className="text-xs font-medium text-white/70">
                {action.subtitle}
              </span>
            )}
          </div>

          {/* Action Title */}
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white leading-tight">
            {action.title}
          </h2>

          {/* Description */}
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-normal">
            {action.description}
          </p>

          {/* Grounded Explanation Citation */}
          {action.explanation && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-xs text-xs text-white/90 border border-white/10 mt-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>{action.explanation}</span>
            </div>
          )}
        </div>

        {/* Action Button CTA */}
        <div className="flex flex-col sm:flex-row md:flex-col items-stretch md:items-end gap-2.5 shrink-0">
          <Link
            href={action.action_url}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-[#17143F] hover:bg-[#F0ECFF] hover:text-[#6941F5] font-extrabold text-xs sm:text-sm transition-all shadow-lg hover:shadow-xl group cursor-pointer"
          >
            <span>{action.action_label}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>

          {onComplete && (
            <button
              type="button"
              onClick={() => onComplete(action.id)}
              className="inline-flex items-center justify-center gap-1.5 text-xs text-white/70 hover:text-white transition-colors cursor-pointer border-none bg-transparent py-1"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
              <span>Mark as completed</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
