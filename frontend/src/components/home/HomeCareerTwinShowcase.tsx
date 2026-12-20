"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BrainCircuit, Check } from "lucide-react";
import { ScrollReveal, SpatialPerspectiveFrame } from "@/src/components/effects";

export function HomeCareerTwinShowcase() {
  return (
    <section className="py-16 sm:py-20 bg-[#5F4A8B] border-b border-[#49376F] text-[#F7F5F2] text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Concept Explanation */}
          <ScrollReveal className="lg:col-span-5 flex flex-col justify-center space-y-5">
            <h2 className="font-display font-bold tracking-[-0.02em] text-[28px] sm:text-[40px] leading-[1.12] text-[#FFFFFF] m-0">
              Your Career Twin &amp; Skill Passport
            </h2>

            <p className="text-base text-[#E6E1EC]/90 leading-[1.55] m-0">
              Your Career Twin models verified engineering competencies and maps the shortest path toward Senior and Staff levels.
            </p>

            <ul className="space-y-3 pt-1 text-sm text-[#F7F5F2]/95 list-none p-0 m-0">
              {[
                { text: "Verifiable skill receipts backed by project proofs", tone: "border-[#FEF8D4]/40 bg-[#FEF8D4]/15 text-[#FEF8D4]" },
                { text: "Continuous gap calculation against benchmark requisitions", tone: "border-white/25 bg-white/10 text-[#E8DFF0]" },
                { text: "Zero unverified claims or unearned endorsements", tone: "border-[#FEF8D4]/40 bg-[#FEF8D4]/15 text-[#FEF8D4]" },
              ].map((pt) => (
                <li key={pt.text} className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${pt.tone}`}>
                    <Check className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </span>
                  <span>{pt.text}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/career/twin"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[12px] bg-[#FEF8D4] hover:bg-[#FFFFFF] text-[#49376F] text-sm font-semibold shadow-level-1 transition-colors no-underline"
              >
                <span>Explore Career Twin</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="/career/skill-passport"
                className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-[12px] bg-white/10 hover:bg-white/20 border border-[#FEF8D4]/35 text-sm font-semibold text-[#FEF8D4] transition-colors no-underline"
              >
                <span>Skill Passport</span>
              </Link>
            </div>
          </ScrollReveal>

          {/* Right: Editorial Career Horizon Backdrop + Interactive Spatial Topology */}
          <ScrollReveal delay={0.06} className="lg:col-span-7 flex flex-col">
            <SpatialPerspectiveFrame maxTilt={3} perspective={1200} className="h-full">
              <div className="h-full w-full p-6 sm:p-8 rounded-[20px] bg-[#F7F5F2] border border-[#CFC7DC] text-[#28252D] shadow-lg relative overflow-hidden flex flex-col justify-between">
              <div className="flex items-center justify-between pb-4 border-b border-[#E6E1EC] text-xs mb-6">
                <div className="flex items-center gap-2">
                  <BrainCircuit className="w-4 h-4 text-[#5F4A8B]" strokeWidth={1.6} />
                  <span className="font-semibold text-[#28252D]">Career Twin Topology</span>
                </div>
                <span className="text-[11px] font-mono text-[#5F4A8B] font-semibold">
                  Sample Profile Telemetry
                </span>
              </div>

              <div className="relative h-64 sm:h-72 w-full flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
                  <line x1="50%" y1="50%" x2="20%" y2="24%" stroke="#287A55" strokeWidth="1.5" strokeOpacity="0.65" />
                  <line x1="50%" y1="50%" x2="24%" y2="76%" stroke="#287A55" strokeWidth="1.5" strokeOpacity="0.65" />
                  <line x1="50%" y1="50%" x2="50%" y2="14%" stroke="#5F4A8B" strokeWidth="1.5" strokeOpacity="0.7" />
                  <line x1="50%" y1="50%" x2="80%" y2="24%" stroke="#7966A0" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.85" />
                  <line x1="50%" y1="50%" x2="78%" y2="76%" stroke="#7966A0" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.85" />
                </svg>

                {/* Central Node */}
                <Link
                  href="/career/twin"
                  className="relative z-10 w-24 h-24 rounded-full bg-[#FFFFFF] text-[#28252D] border-2 border-[#5F4A8B] flex flex-col items-center justify-center shadow-sm text-center p-2 hover:scale-105 transition-transform no-underline"
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#7E778B]">
                    Current
                  </span>
                  <span className="text-xs font-bold text-[#28252D] leading-tight mt-0.5">
                    Systems II
                  </span>
                  <span className="text-[9px] font-mono text-[#287A55] font-semibold">
                    Level 4
                  </span>
                </Link>

                {/* Verified Left Nodes */}
                <div className="absolute top-[14%] left-[4%] sm:left-[10%] px-3 py-1.5 rounded-[10px] bg-[#ECF5F0] border border-[#CBE3D6] text-xs font-medium text-[#287A55] shadow-2xs">
                  Distributed Cache · Verified
                </div>
                <div className="absolute bottom-[14%] left-[4%] sm:left-[10%] px-3 py-1.5 rounded-[10px] bg-[#ECF5F0] border border-[#CBE3D6] text-xs font-medium text-[#287A55] shadow-2xs">
                  API Reliability · Verified
                </div>
                <div className="hidden sm:block absolute top-[4%] left-1/2 -translate-x-1/2 px-3 py-1 rounded-[10px] bg-[#E8DFF0] border border-[#E6E1EC] text-xs font-medium text-[#5F4A8B] shadow-2xs">
                  TypeScript Runtime
                </div>

                {/* Target Gap Right Nodes */}
                <div className="absolute top-[14%] right-[4%] sm:right-[10%] px-3 py-1.5 rounded-[10px] bg-[#FBF4E8] border border-[#E8D5B7] text-xs font-medium text-[#B77928] shadow-2xs">
                  Staff Architecture · Gap
                </div>
                <div className="absolute bottom-[14%] right-[4%] sm:right-[10%] px-3 py-1.5 rounded-[10px] bg-[#FBF4E8] border border-[#E8D5B7] text-xs font-medium text-[#B77928] shadow-2xs">
                  OpenTelemetry · Mission
                </div>
              </div>
              </div>
            </SpatialPerspectiveFrame>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default HomeCareerTwinShowcase;
