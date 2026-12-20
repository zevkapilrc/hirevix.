"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Search,
  BookOpen,
  Cpu,
  Compass,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  Unlink,
  CheckCircle2,
  Layers,
} from "lucide-react";

const FRAGMENTED_TOOLS = [
  {
    category: "Resume Builders",
    issue: "Static Formatting Without Intelligence",
    impact: "Produces generic templates that fail ATS parsers and fail to highlight real engineering evidence.",
    icon: FileText,
  },
  {
    category: "ATS Checkers",
    issue: "Arbitrary Scores With Zero Context",
    impact: "Provides random percentages without explaining algorithmic criteria or actionable rewrite suggestions.",
    icon: AlertTriangle,
  },
  {
    category: "Job Boards",
    issue: "Endless Listings Without Fit Analysis",
    impact: "Forces candidates to manually filter 1,000s of roles without knowing why they match or what they lack.",
    icon: Search,
  },
  {
    category: "Learning Platforms",
    issue: "Generic Courses Disconnected From Gaps",
    impact: "Presents 40-hour playlists that don't target the specific 2-3 missing skills needed for your target role.",
    icon: BookOpen,
  },
  {
    category: "Interview Tools",
    issue: "Flashcards Disconnected From Resume",
    impact: "Asks generic trivia questions instead of evaluating claims on your actual projects and experience.",
    icon: Cpu,
  },
  {
    category: "Career Advice",
    issue: "Opinion-Based, Outdated Roadmaps",
    impact: "Relies on generic rules of thumb rather than real-time compensation data and verified industry hiring patterns.",
    icon: Compass,
  },
];

export default function ProblemSection() {
  return (
    <section className="py-24 sm:py-32 bg-[#FFFFFF] text-[#28252D] relative overflow-hidden border-b border-[#E6E1EC]">
      {/* Soft warm ambient background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-rose-100/40 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FDF0F0] border border-[#F2D2D2]/50 text-[#28252D] text-xs font-mono font-bold uppercase tracking-wider">
            <Unlink size={13} />
            <span>THE INDUSTRY PROBLEM</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#28252D] font-display leading-[1.15]">
            Career decisions are fragmented.
          </h2>

          <p className="text-base sm:text-lg text-[#7E778B] font-normal leading-relaxed">
            Candidates are forced to juggle 6 isolated tools that never talk to each other. None of them understand the same person as one continuous, evolving career profile.
          </p>
        </div>

        {/* The 6 Fragmented Tools Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {FRAGMENTED_TOOLS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs hover:border-[#E6E1EC] hover:shadow-md transition-all space-y-4 relative group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#FDF0F0] text-[#28252D] flex items-center justify-center border border-rose-100">
                    <Icon size={18} />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#7E778B] uppercase tracking-wider">
                    DISCONNECTED #{idx + 1}
                  </span>
                </div>

                <div>
                  <div className="text-xs font-mono font-bold text-[#7E778B] uppercase tracking-wider">
                    {item.category}
                  </div>
                  <h3 className="text-base font-bold text-[#28252D] mt-1 group-hover:text-[#5F4A8B] transition-colors">
                    {item.issue}
                  </h3>
                </div>

                <p className="text-xs text-[#7E778B] leading-relaxed font-normal">
                  {item.impact}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Transition Bridge: The Disconnected vs Connected Insight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF] to-slate-50 border border-[#F2D2D2]/50 shadow-lg flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="space-y-3 text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#287A55] font-bold uppercase tracking-wider">
              <CheckCircle2 size={14} />
              <span>THE Hirevix. DIFFERENCE</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#28252D] tracking-tight">
              Hirevix. connects the entire journey.
            </h3>
            <p className="text-sm text-[#7E778B] leading-relaxed font-normal">
              Instead of six disconnected databases, your verified resume evidence, target goals, learning roadmaps, and interview practice live in one unified Career Intelligence layer.
            </p>
          </div>

          <div className="flex-shrink-0">
            <a
              href="#career-system"
              className="no-underline px-7 py-3.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-white bg-[#5F4A8B] hover:bg-[#49376F] shadow-md transition-all flex items-center gap-2"
            >
              <span>See The System</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
