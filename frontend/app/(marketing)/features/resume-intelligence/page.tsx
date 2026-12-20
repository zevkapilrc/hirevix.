"use client";

import React from "react";
import Link from "next/link";
import {
  FileText,
  ShieldCheck,
  Brain,
  Sliders,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Zap,
  Eye,
  FileCheck2,
} from "lucide-react";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

export default function ResumeIntelligenceFeaturePage() {
  const capabilities = [
    {
      icon: ShieldCheck,
      badge: "Parser Integrity",
      title: "28-Point Deterministic Scan",
      desc: "Simulates actual tokenizers from Workday, Greenhouse, Taleo, and Lever. Tests linear section flow, contact encodings, and table traps.",
    },
    {
      icon: Sparkles,
      badge: "Google XYZ Format",
      title: "STAR Bullet Rewrites",
      desc: "Transforms passive task descriptions into quantified accomplishments with verified metrics and active verb density.",
    },
    {
      icon: Eye,
      badge: "Recruiter Skim",
      title: "6-Second Eye-Tracking Simulation",
      desc: "Visualizes where human screeners focus during their initial scan. Catches bury-the-lede project bullet mistakes.",
    },
    {
      icon: FileCheck2,
      badge: "Evidence Backed",
      title: "Manuscript Margin Notes",
      desc: "Line-by-line editorial feedback anchored to exact phrases in your resume. Zero synthetic hallucinations or generic advice.",
    },
  ];

  return (
    <div className="space-y-8 max-w-6xl text-left">
      {/* ── Section Header ── */}
      <div className="relative isolate overflow-hidden bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] p-6 sm:p-8 shadow-xs">
        <HomeHeroBackdrop mode="mesh" />
        <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF]/90 border border-[#E6E1EC] mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#5F4A8B]" />
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#28252D]">
            CORE RESUME INTELLIGENCE ENGINE
          </span>
        </div>

        <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#28252D] tracking-tight leading-tight m-0">
          Deterministic ATS Parsing. <br className="hidden sm:inline" />
          <span className="text-[#5F4A8B]">Evidence-Grounded Improvements.</span>
        </h1>

        <p className="font-sans text-sm sm:text-base text-[#575163] mt-3 max-w-2xl leading-relaxed m-0">
          Most resume checkers provide opaque, arbitrary scores and generic complaints. Hirevix evaluates your document against 28 deterministic parser tests and pairs every diagnosis with an exact, cite-backed STAR rewrite.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/resume/analyze"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#392A59] text-white text-xs font-bold transition-all shadow-xs no-underline"
          >
            <span>Analyze Resume Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <Link
            href="/resume/create"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC] hover:border-[#000000]/40 text-xs font-semibold transition-all no-underline"
          >
            <FileText className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Open Resume Studio</span>
          </Link>
        </div>
        </div>
      </div>

      {/* ── 4 Capability Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {capabilities.map((cap) => {
          const Icon = cap.icon;
          return (
            <div
              key={cap.title}
              className="bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] hover:border-[#E6E1EC] p-6 shadow-2xs hover:shadow-xs transition-all space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center text-[#28252D]">
                  <Icon size={18} />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#536174] bg-[#F7F5F2] border border-[#E6E1EC] px-2 py-0.5 rounded-md">
                  {cap.badge}
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-base text-[#28252D] m-0">
                  {cap.title}
                </h3>
                <p className="font-sans text-xs text-[#536174] mt-1.5 leading-relaxed m-0">
                  {cap.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Benchmark Specs Strip ── */}
      <div className="bg-[#F7F5F2] rounded-2xl border border-[#E6E1EC] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase text-[#28252D] tracking-wider block">
            DETERMINISTIC ATS SPECIFICATIONS
          </span>
          <p className="text-xs text-[#536174] m-0">
            Workday v34, Taleo EE 21B, Greenhouse v2.4, and Lever API compatible. Zero hallucinations.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#18794E] shrink-0">
          <CheckCircle2 size={15} />
          <span>28 Tests Verified</span>
        </div>
      </div>
    </div>
  );
}
