"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CareerIntelligenceDiscoveryCardProps {
  title: string;
  subtitle?: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  icon: LucideIcon;
  badge?: string;
  variant?: "card" | "banner" | "compact" | "inline";
  metadata?: { label: string; value: string | number }[];
  impactLabel?: string;
  onCtaClick?: () => void;
  className?: string;
}

export function CareerIntelligenceDiscoveryCard({
  title,
  subtitle,
  description,
  ctaLabel,
  ctaHref,
  icon: Icon,
  badge,
  variant = "card",
  metadata,
  impactLabel,
  onCtaClick,
  className,
}: CareerIntelligenceDiscoveryCardProps) {
  if (variant === "compact") {
    return (
      <div
        className={cn(
          "p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#E6E1EC] transition-all flex flex-col justify-between text-left group",
          className
        )}
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] flex items-center justify-center shrink-0 text-[#28252D]">
              <Icon className="w-4 h-4" />
            </div>
            {badge && (
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#EBF1FA] text-[#28252D]">
                {badge}
              </span>
            )}
          </div>
          <h4 className="text-sm font-bold text-[#28252D] group-hover:text-[#5F4A8B] transition-colors">
            {title}
          </h4>
          {subtitle && (
            <p className="text-[11.5px] font-medium text-[#575163] mt-0.5">
              {subtitle}
            </p>
          )}
          <p className="text-xs text-[#758196] leading-relaxed mt-1.5">
            {description}
          </p>
        </div>

        <div className="pt-3 mt-3 border-t border-[#F7F5F2] flex items-center justify-between">
          {impactLabel ? (
            <span className="text-[10px] font-mono text-[#1F8A5B] bg-[#E8F6EF] px-1.5 py-0.5 rounded">
              {impactLabel}
            </span>
          ) : <span />}
          <Link
            href={ctaHref}
            onClick={onCtaClick}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#28252D] hover:text-[#28252D] no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000000] rounded px-1"
          >
            <span>{ctaLabel}</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    );
  }

  if (variant === "banner") {
    return (
      <aside
        aria-label={title}
        className={cn(
          "w-full p-4 sm:p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left border-l-4 border-l-[#000000]",
          className
        )}
      >
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] flex items-center justify-center shrink-0 text-[#28252D] mt-0.5">
            <Icon className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-0.5">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#28252D]">
                {title}
              </span>
              {badge && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#EBF1FA] text-[#28252D] font-medium">
                  {badge}
                </span>
              )}
              {impactLabel && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#E8F6EF] text-[#1F8A5B] font-semibold">
                  {impactLabel}
                </span>
              )}
            </div>
            {subtitle && (
              <p className="text-xs font-semibold text-[#28252D] leading-snug">
                {subtitle}
              </p>
            )}
            <p className="text-xs text-[#575163] leading-relaxed max-w-2xl mt-0.5">
              {description}
            </p>

            {metadata && metadata.length > 0 && (
              <div className="flex items-center gap-3 mt-2 flex-wrap">
                {metadata.map((m, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 text-[11px] text-[#758196] bg-[#FFFFFF] px-2 py-0.5 rounded border border-[#E6E1EC]"
                  >
                    <span className="font-medium text-[#28252D]">{m.label}:</span>
                    <span className="font-mono text-[#28252D]">{m.value}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="shrink-0 self-start sm:self-center">
          <Link
            href={ctaHref}
            onClick={onCtaClick}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold transition-all no-underline shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000000]"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </aside>
    );
  }

  // Default: Standard Card
  return (
    <div
      className={cn(
        "p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#E6E1EC] transition-all flex flex-col justify-between text-left group",
        className
      )}
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] flex items-center justify-center shrink-0 text-[#28252D]">
            <Icon className="w-5 h-5" />
          </div>
          {badge && (
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#EBF1FA] text-[#28252D]">
              {badge}
            </span>
          )}
        </div>

        <h3 className="text-base font-bold text-[#28252D] group-hover:text-[#5F4A8B] transition-colors leading-snug">
          {title}
        </h3>
        {subtitle && (
          <p className="text-xs font-medium text-[#575163] mt-1">
            {subtitle}
          </p>
        )}
        <p className="text-xs text-[#758196] leading-relaxed mt-2">
          {description}
        </p>

        {metadata && metadata.length > 0 && (
          <div className="mt-3 flex items-center gap-2 flex-wrap">
            {metadata.map((m, idx) => (
              <span
                key={idx}
                className="text-[10.5px] font-mono text-[#575163] bg-[#FFFFFF] px-2 py-0.5 rounded border border-[#E6E1EC]"
              >
                {m.label}: <strong className="text-[#28252D]">{m.value}</strong>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="pt-4 mt-4 border-t border-[#F7F5F2] flex items-center justify-between">
        {impactLabel ? (
          <span className="text-[10px] font-mono text-[#1F8A5B] bg-[#E8F6EF] px-2 py-0.5 rounded font-semibold">
            {impactLabel}
          </span>
        ) : <span />}
        <Link
          href={ctaHref}
          onClick={onCtaClick}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#28252D] group-hover:text-[#28252D] no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000000] rounded px-1 py-0.5"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}

export default CareerIntelligenceDiscoveryCard;
