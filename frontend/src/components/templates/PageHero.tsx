"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Surface } from "@/src/components/ui/Surface";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";
import { cn } from "@/lib/utils";

export interface PageHeroProps {
  eyebrow?: string;
  title: string;
  accentWord?: string;
  description: string;
  primaryCta?: {
    label: string;
    href: string;
    icon?: React.ElementType;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  trustNote?: string;
  className?: string;
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  accentWord,
  description,
  primaryCta,
  secondaryCta,
  trustNote,
  className = "",
  children,
}: PageHeroProps) {
  // If accentWord is present in title, format with Instrument Serif Italic
  let titleNode: React.ReactNode = title;
  if (accentWord && title.includes(accentWord)) {
    const parts = title.split(accentWord);
    titleNode = (
      <>
        {parts[0]}
        <span className="font-editorial italic font-normal text-violet-600 dark:text-violet-400">
          {accentWord}
        </span>
        {parts[1]}
      </>
    );
  }

  return (
    <section
      className={cn(
        "relative pt-12 pb-16 sm:pt-16 sm:pb-24 overflow-hidden text-center",
        className
      )}
    >
      {/* Calibrated 18% Black Trellis Architectural Pattern Overlay */}
      <HeroPatternOverlay opacity={0.18} />

      <Surface variant="dot-grid" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {eyebrow && (
          <div className="flex justify-center mb-4">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
        )}

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.1] max-w-4xl mx-auto">
          {titleNode}
        </h1>

        <p className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-lg text-ink-500 dark:text-ink-300 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>

        {(primaryCta || secondaryCta) && (
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            {primaryCta && (
              <Link
                href={primaryCta.href}
                className="btn-sheen inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 active:scale-[0.98] text-white font-semibold text-sm shadow-xs transition-all no-underline"
              >
                <span>{primaryCta.label}</span>
                {primaryCta.icon ? (
                  <primaryCta.icon className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </Link>
            )}

            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-border-light dark:border-border-dark text-ink-950 dark:text-white hover:bg-lavender-50 dark:hover:bg-ink-900 font-semibold text-sm transition-all no-underline"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        )}

        {trustNote && (
          <div className="mt-4 text-[11px] text-ink-400 font-medium">
            {trustNote}
          </div>
        )}

        {children && <div className="mt-10">{children}</div>}
      </Surface>
    </section>
  );
}

export default PageHero;

