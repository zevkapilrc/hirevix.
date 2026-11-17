"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  ShieldCheck,
  Target,
  Cpu,
  TrendingUp,
  FileSearch,
  ArrowRight,
  Layers,
  CheckCircle2,
} from "lucide-react";
import ScrollExpand from "@/src/components/ScrollExpand";

const CAPABILITIES = [
  { label: "ATS Intelligence", icon: Target, desc: "Algorithmic parsing & Taleo/Workday score audit" },
  { label: "Career Intelligence", icon: TrendingUp, desc: "Market salary & 5-year growth trajectory forecasting" },
  { label: "Skill Gap Analysis", icon: Layers, desc: "Identifies high-ROI technical skill gaps" },
  { label: "Job Matching", icon: FileSearch, desc: "Matches real enterprise roles tailored to your exact profile" },
  { label: "Interview Readiness", icon: Cpu, desc: "AI behavioral & system design mock simulations" },
  { label: "Personalized Growth", icon: Sparkles, desc: "Automated 12-month career progression roadmap" },
];

export default function ScrollExpandShowcase() {
  return (
    <section className="relative bg-[#0A0A0C] text-white py-24 sm:py-32 lg:py-40 overflow-x-hidden border-t border-b border-white/[0.08]">
      {/* Background subtle environmental glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[450px] bg-gradient-to-b from-[#7A1E3A]/20 via-[#AA3B5D]/10 to-transparent rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center space-y-4 max-w-3xl mx-auto"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-[0.14em] bg-[#7A1E3A]/20 border border-[#7A1E3A]/40 text-[#EBC3D2]">
            <Sparkles size={13} className="text-[#AA3B5D]" />
            <span>THE HIREVIX INTELLIGENCE ENGINE</span>
          </div>

          {/* Main Title */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-display leading-[1.1]">
            Your resume is{" "}
            <span className="bg-gradient-to-r from-white via-slate-200 to-[#EBC3D2] bg-clip-text text-transparent">
              only the beginning.
            </span>
          </h2>

          {/* Description */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Hirevix turns your resume into a complete career intelligence profile -
            revealing your strengths, identifying gaps, matching opportunities,
            and showing you exactly what to do next.
          </p>
        </motion.div>

        {/* ScrollExpand Interactive Experience Stage */}
        <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-white/[0.1] bg-[#121216]/80 shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
          <ScrollExpand
            src="/images/hirevix-intelligence-dashboard.webp"
            alt="Hirevix Resume Intelligence Dashboard"
            title="Your career, intelligently analyzed"
            scrollHint="Scroll to explore"
            useWindowScroll={true}
            mediaZoom={1.15}
            startWidth={48}
            startHeight={64}
            startRadius={24}
            endRadius={0}
            scrollDistance={1.2}
            holdDistance={0.35}
            overlayScrim={0.55}
          >
            <div className="max-w-3xl mx-auto space-y-5 px-4 sm:px-6 text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.14em] bg-[#7A1E3A]/80 border border-[#EBC3D2]/30 text-[#F7E7ED] backdrop-blur-md shadow-lg">
                <ShieldCheck size={14} className="text-[#EBC3D2]" />
                <span>Executive Career Operating System</span>
              </div>

              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white font-display leading-tight drop-shadow-md">
                Your resume is only the beginning.
              </h2>

              <p className="text-xs sm:text-sm md:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed drop-shadow">
                Hirevix transforms your resume into actionable career intelligence -
                from ATS optimization and skill analysis to job matching,
                interview preparation, and personalized growth.
              </p>

              {/* Supporting capability pills */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                {CAPABILITIES.map((cap) => (
                  <span
                    key={cap.label}
                    className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-medium bg-black/70 border border-white/15 text-slate-200 backdrop-blur-md shadow-sm"
                  >
                    {cap.label}
                  </span>
                ))}
              </div>
            </div>
          </ScrollExpand>
        </div>

        {/* Narrative Transition Into The Ecosystem */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="pt-8 sm:pt-12 border-t border-white/[0.08]"
        >
          <div className="text-center space-y-3 mb-8">
            <h3 className="text-xl sm:text-3xl font-bold tracking-tight text-white">
              One resume. A complete career intelligence system.
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
              Seamlessly connected modules designed to give candidates an unfair advantage at every stage.
            </p>
          </div>

          {/* 6 Core Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CAPABILITIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#141418] border border-white/[0.08] hover:border-[#7A1E3A]/50 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-xl bg-[#7A1E3A]/20 border border-[#7A1E3A]/30 flex items-center justify-center text-[#EBC3D2] group-hover:scale-105 transition-transform">
                      <Icon size={16} />
                    </div>
                    <span className="text-sm font-bold text-white group-hover:text-[#EBC3D2] transition-colors">
                      {item.label}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed pl-11">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Quick CTA button */}
          <div className="flex justify-center pt-8">
            <Link
              href="/resume-ai"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#7A1E3A] via-[#922447] to-[#AA3B5D] hover:opacity-95 shadow-lg shadow-[#7A1E3A]/25 transition-all no-underline group"
            >
              <span>Analyze Your Resume With Hirevix Engine</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

