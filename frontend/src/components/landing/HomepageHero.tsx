"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Compass,
  FileCheck2,
  Lock,
  Layers,
  Zap,
} from "lucide-react";
import { HeroMesh } from "@/src/components/backgrounds/HeroMesh";
import { GlassChip } from "@/src/components/ui/GlassChip";
import { QuickScanCard } from "@/src/components/landing/QuickScanCard";

export default function HomepageHero() {
  const quickScanRef = useRef<HTMLDivElement>(null);

  const handleScrollToScan = () => {
    quickScanRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <HeroMesh variant="hero" gradientAngle="135deg" showBottomTransition={true} className="min-h-[calc(100vh-68px)] flex items-center justify-center py-16 sm:py-20 lg:py-24">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* ── LEFT COLUMN (6 Cols): Editorial Headline + CTAs + Trust ── */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* Brand Eyebrow Tag: Soft Wine Tint Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-wine-50 text-wine-700 border border-wine-100 dark:bg-wine-950/40 dark:text-wine-300 dark:border-wine-900/30 mb-6 shadow-soft">
              <span className="w-2 h-2 rounded-full bg-wine-600" />
              <span className="text-xs font-mono tracking-wider uppercase font-medium">
                AI Career Operating System
              </span>
            </div>

            {/* Display Headline: Apple Typography */}
            <h1 className="text-4xl sm:text-5xl lg:text-[64px] text-[var(--text)] font-semibold leading-[1.05] tracking-[-0.035em] mb-6">
              Your AI Career Operating System.
            </h1>

            {/* Subtext: Apple 17px body */}
            <p className="text-base sm:text-[18px] leading-[1.5] text-[var(--text-2)] mb-8 max-w-[540px]">
              Build a stronger resume, diagnose ATS bottlenecks with deterministic 28-point precision, discover calibrated roles, and excel in interviews.
            </p>

            {/* CTAs: Pill Buttons per Apple spec */}
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
              <button
                type="button"
                onClick={handleScrollToScan}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-wine-600 hover:bg-wine-700 active:bg-wine-800 text-white text-sm font-medium tracking-tight transition-all duration-200 shadow-soft hover:shadow-hover active:scale-[0.98] cursor-pointer border border-transparent"
              >
                <span>Analyze your resume</span>
                <ArrowRight className="w-4 h-4 text-white stroke-[1.5]" />
              </button>

              <Link href="/resume/builder" className="no-underline">
                <button
                  type="button"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-wine-50 text-wine-700 hover:bg-wine-100 dark:bg-wine-950/40 dark:text-wine-300 dark:hover:bg-wine-900/40 border border-wine-100 dark:border-wine-900/30 text-sm font-medium tracking-tight transition-all duration-200 active:scale-[0.98] cursor-pointer"
                >
                  Build from scratch
                </button>
              </Link>
            </div>

            {/* Trust Row: Strict True Claims Only */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 text-xs text-[var(--text-2)]">
                <ShieldCheck className="w-4 h-4 text-status-success stroke-[1.5] shrink-0" />
                <span>Deterministic 28-point mathematical audit &bull; Zero invented metrics</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[var(--text-2)]">
                <Lock className="w-4 h-4 text-wine-600 stroke-[1.5] shrink-0" />
                <span>Client-evaluated &bull; AES-256 encrypted &bull; Candidate data isolation</span>
              </div>
            </div>

            {/* Micro Benchmark Pills */}
            <div className="mt-8 pt-6 border-t border-[var(--hairline)] w-full flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-medium text-[var(--text-2)] bg-[var(--surface)] px-3 py-1.5 rounded-full border border-[var(--hairline)] shadow-soft">
                Workday &bull; Greenhouse Calibrated
              </span>
              <span className="font-mono text-[11px] font-medium text-[var(--text-2)] bg-[var(--surface)] px-3 py-1.5 rounded-full border border-[var(--hairline)] shadow-soft">
                Google XYZ Metric Density
              </span>
              <span className="font-mono text-[11px] font-medium text-[var(--text-2)] bg-[var(--surface)] px-3 py-1.5 rounded-full border border-[var(--hairline)] shadow-soft">
                15+ ATS Templates
              </span>
            </div>
          </div>

          {/* ── RIGHT COLUMN (6 Cols): Signature Interactive QuickScanCard Stage ── */}
          <div ref={quickScanRef} className="lg:col-span-6 relative flex items-center justify-center">
            
            {/* Floating GlassChip 1 (Top Left Overlap) */}
            <div className="hidden sm:block absolute -top-5 -left-5 z-20 pointer-events-none">
              <GlassChip
                icon={<ShieldCheck className="w-4 h-4 text-[#3F6B50]" />}
                label="28-point ATS check"
                floatDelayIndex={1}
              />
            </div>

            {/* Floating GlassChip 2 (Top Right Overlap) */}
            <div className="hidden sm:block absolute -top-4 -right-4 z-20 pointer-events-none">
              <GlassChip
                icon={<Sparkles className="w-4 h-4 text-[#F59E0B]" />}
                label="Evidence-verified bullets"
                floatDelayIndex={2}
              />
            </div>

            {/* Floating GlassChip 3 (Bottom Left Overlap) */}
            <div className="hidden sm:block absolute -bottom-5 -left-4 z-20 pointer-events-none">
              <GlassChip
                icon={<Compass className="w-4 h-4 text-[#17143F]" />}
                label="Career Radar"
                floatDelayIndex={3}
              />
            </div>

            {/* ── 6-State Signature QuickScanCard ── */}
            <div className="w-full max-w-[500px] relative z-10">
              <QuickScanCard />
            </div>

          </div>

        </div>
      </div>
    </HeroMesh>
  );
}
