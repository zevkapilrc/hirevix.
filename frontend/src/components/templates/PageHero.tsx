"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/src/components/ui/Eyebrow";
import { Surface } from "@/src/components/ui/Surface";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { StarBorder } from "@/src/components/ui/StarBorder";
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
  // If accentWord is present in title, highlight in Forest Green using Manrope
  let titleNode: React.ReactNode = title;
  if (accentWord && title.includes(accentWord)) {
    const parts = title.split(accentWord);
    titleNode = (
      <>
        {parts[0]}
        <span className="text-[#5F4A8B]">
          {accentWord}
        </span>
        {parts[1]}
      </>
    );
  }

  return (
    <section
      className={cn(
        "relative pt-8 pb-10 sm:pt-10 sm:pb-12 overflow-hidden text-center",
        className
      )}
    >
      {/* Interactive Hirevix Mist & Deep Emerald Grainient Backdrop */}
      <HomeHeroBackdrop mode="mesh" />

      <Surface variant="dot-grid" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {eyebrow && (
          <div className="flex justify-center mb-4">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
        )}

        <h1
          data-typography-role="hero"
          className="type-hero font-hero text-2xl sm:text-4xl lg:text-[42px] text-ink-950 tracking-tight leading-[1.12] max-w-4xl mx-auto"
        >
          {titleNode}
        </h1>

        <p className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-lg text-ink-500 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>

        {(primaryCta || secondaryCta) && (
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            {primaryCta && (
              <StarBorder
                as={Link}
                href={primaryCta.href}
                data-typography-role="button"
                theme="dark"
                backgroundColor="#5F4A8B"
                textColor="#FFFFFF"
                borderColor="rgba(255, 255, 255, 0.22)"
                color="#A7F3D0"
                trailColor="#E6C280"
                radius={12}
                thickness={1.25}
                glow={0.6}
                duration={4.2}
                className="type-button inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl hover:bg-[#49376F] active:scale-[0.98] text-white font-semibold text-sm shadow-xs transition-all no-underline"
              >
                <span>{primaryCta.label}</span>
                {primaryCta.icon ? (
                  <primaryCta.icon className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </StarBorder>
            )}

            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                data-typography-role="button"
                className="type-button inline-flex items-center justify-center px-6 py-3 rounded-xl border border-border-light text-ink-950 hover:bg-lavender-50 font-semibold text-sm transition-all no-underline"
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

