"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Zap,
  Target,
  FileCheck,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";

interface RoleExample {
  id: string;
  roleName: string;
  category: string;
  before: {
    bullet: string;
    flaws: string[];
    score: number;
    verdict: string;
  };
  after: {
    bullet: string;
    actionVerb: string;
    metric: string;
    outcome: string;
    score: number;
    verdict: string;
  };
}

const ROLE_EXAMPLES: RoleExample[] = [
  {
    id: "swe",
    roleName: "Software Engineering",
    category: "Cloud Infrastructure",
    before: {
      bullet: "Worked on payment gateway, fixed bugs, and helped developers deploy code faster.",
      flaws: ["Vague passive verb ('Worked on')", "Zero measurable metrics", "No business impact specified"],
      score: 41,
      verdict: "Filtered out by 82% of tech recruiters",
    },
    after: {
      bullet:
        "Architected idempotent payment retry pipeline across Stripe & Adyen, recovering $1.4M in failed checkouts and slashing checkout drop-off by 28% for 450K monthly users.",
      actionVerb: "Architected",
      metric: "$1.4M recovered • 28% drop-off reduction",
      outcome: "Zero payment loss across 450K monthly active users",
      score: 98,
      verdict: "Top 1% Candidate • Verified Google & Stripe standards",
    },
  },
  {
    id: "pm",
    roleName: "Product Management",
    category: "SaaS & Growth",
    before: {
      bullet: "Managed product roadmap for collaborative workspace tools and worked on user retention.",
      flaws: ["No growth percentage", "Generic responsibility statement", "Missing framework or customer scale"],
      score: 44,
      verdict: "Dismissed as mid-level execution",
    },
    after: {
      bullet:
        "Spearheaded enterprise self-serve onboarding redesign, compressing trial-to-paid conversion from 42 days to 14 days and driving $3.8M in net new ARR (+34% YoY).",
      actionVerb: "Spearheaded",
      metric: "$3.8M net ARR • 42 to 14 days cycle",
      outcome: "34% YoY expansion in enterprise net revenue retention",
      score: 97,
      verdict: "Executive Level • High Recruiter Callback",
    },
  },
  {
    id: "finance",
    roleName: "Finance & Analytics",
    category: "Corporate FP&A",
    before: {
      bullet: "Responsible for monthly financial reporting and helped audit team check balance sheet numbers.",
      flaws: ["Passive duty description", "No portfolio size", "Zero audit risk mitigation mentioned"],
      score: 46,
      verdict: "Fails automated Big 4 ATS filters",
    },
    after: {
      bullet:
        "Directed statutory audit reconciliation across 14 legal entities, recovering $3.2M in unapplied vendor credits and accelerating quarterly close cycle by 4.5 days under IFRS.",
      actionVerb: "Directed",
      metric: "$3.2M recovered • 4.5 days faster close",
      outcome: "100% unqualified audit sign-off across 14 entities",
      score: 99,
      verdict: "Top Tier • Deloitte & Goldman Sachs standard",
    },
  },
  {
    id: "marketing",
    roleName: "Marketing & Growth",
    category: "Demand Generation",
    before: {
      bullet: "Handled paid advertising campaigns on LinkedIn and wrote weekly marketing newsletters.",
      flaws: ["Lacks CAC and ROAS metrics", "No audience scale", "Sounds like task executor rather than strategist"],
      score: 39,
      verdict: "Low visibility on recruiter screens",
    },
    after: {
      bullet:
        "Engineered multi-touch demand generation engine across LinkedIn & Google Ads, lowering customer acquisition cost (CAC) by 38% while scaling qualified pipeline to $9.2M.",
      actionVerb: "Engineered",
      metric: "-38% CAC • $9.2M pipeline generated",
      outcome: "Expanded qualified pipeline with 4.2x ROAS",
      score: 96,
      verdict: "Growth Specialist • High Callout Rating",
    },
  },
];

export default function InteractiveBulletOptimizer() {
  const [selectedRoleIndex, setSelectedRoleIndex] = useState(0);
  const [isOptimized, setIsOptimized] = useState(true);

  const activeExample = ROLE_EXAMPLES[selectedRoleIndex];

  return (
    <section className="py-20 sm:py-28 bg-[#FAFBFD] border-b border-[#E6E1EC] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-gradient-to-r from-rose-500/5 via-amber-500/5 to-emerald-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FEF8D4] border border-[#E6E1EC]/35 text-amber-950 text-xs font-bold font-mono uppercase tracking-wider shadow-xs">
            <Sparkles size={13} className="text-amber-600" />
            <span>The Grounded XYZ Impact Engine</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-[#28252D]">
            Turn weak task descriptions into{" "}
            <span className="text-[#28252D] italic font-serif">interview-winning bullets.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#7E778B] leading-relaxed">
            Recruiters don&apos;t want a list of your daily chores. They look for Google&apos;s proven XYZ formula: 
            <strong className="text-[#28252D] font-semibold"> Accomplished [X], as measured by [Y], by doing [Z]</strong>.
          </p>
        </div>

        {/* Role Selection Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {ROLE_EXAMPLES.map((role, idx) => {
            const isSelected = idx === selectedRoleIndex;
            const roleColor =
              idx === 0
                ? "#5F4A8B" // SWE: Royal Blue
                : idx === 1
                ? "#5F4A8B" // PM: Violet
                : idx === 2
                ? "#10B981" // Finance: Emerald
                : "#D97706"; // Marketing: Amber

            return (
              <button
                key={role.id}
                onClick={() => {
                  setSelectedRoleIndex(idx);
                  setIsOptimized(true);
                }}
                className={`px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap border ${
                  isSelected
                    ? "text-white shadow-md"
                    : "bg-[#FFFFFF] text-[#7E778B] hover:text-[#28252D] border-[#E6E1EC] hover:bg-[#FFFFFF]"
                }`}
                style={isSelected ? { backgroundColor: roleColor, borderColor: roleColor } : {}}
              >
                {role.roleName}
              </button>
            );
          })}
        </div>

        {/* Interactive Before vs After Comparison Card Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: The Unoptimized Ordinary Draft */}
          <motion.div
            key={`before-${activeExample.id}-${isOptimized}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#F3F4F6]">
                <div className="flex items-center gap-2 text-xs font-bold font-mono text-[#B74747] uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  <span>Before: Generic Task Bullet</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#FDF0F0] text-[#B74747] text-xs font-mono font-bold border border-[#F2D2D2]/50">
                  ATS Score: {activeExample.before.score}%
                </span>
              </div>

              {/* The Weak Bullet Text */}
              <div className="p-4 rounded-xl bg-[#FFF5F5] border border-rose-100 text-sm sm:text-base text-[#991B1B] font-serif italic leading-relaxed">
                &ldquo;{activeExample.before.bullet}&rdquo;
              </div>

              {/* Identified Red Flags */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider block">
                  Why Recruiters Reject This:
                </span>
                <ul className="space-y-1.5">
                  {activeExample.before.flaws.map((flaw, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-[#B74747] font-medium">
                      <AlertTriangle size={13} className="text-rose-500 shrink-0" />
                      <span>{flaw}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Verdict Box */}
            <div className="p-3 rounded-xl bg-[#F9FAFB] border border-[#E6E1EC] text-xs text-[#7E778B]">
              <span className="font-bold text-[#374151]">Outcome: </span>
              {activeExample.before.verdict}
            </div>
          </motion.div>

          {/* Center Column: Interactive Transform Trigger & Micro-Indicator */}
          <div className="lg:col-span-2 flex flex-col items-center justify-center gap-3 py-4 lg:py-0">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOptimized(!isOptimized)}
              className="px-5 py-3 rounded-2xl bg-[#5F4A8B] hover:bg-[#49376F] active:bg-[#28252D] text-white text-xs font-bold transition-all shadow-md inline-flex items-center gap-2 cursor-pointer group"
            >
              <Sparkles size={15} className="text-[#B39A72] group-hover:rotate-12 transition-transform" />
              <span>{isOptimized ? "Reset Comparison" : "Re-Optimize Bullet"}</span>
            </motion.button>
            <span className="text-[11px] text-[#7E778B] font-mono text-center">
              Click to toggle XYZ transformation
            </span>
          </div>

          {/* Right Column: The Calibrated Hirevix. Impact Bullet */}
          <motion.div
            key={`after-${activeExample.id}-${isOptimized}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-5 rounded-2xl bg-[#FFFFFF] border-2 border-emerald-500/40 p-6 sm:p-7 shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden"
          >
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />

            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#F3F4F6]">
                <div className="flex items-center gap-2 text-xs font-bold font-mono text-[#287A55] uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span>After: Hirevix. XYZ Impact Bullet</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#ECF5F0] text-[#287A55] text-xs font-mono font-bold border border-[#CBE3D6]">
                  ATS Score: {activeExample.after.score}%
                </span>
              </div>

              {/* The Enhanced Bullet */}
              <div className="p-4 rounded-xl bg-[#F0FDF4] border border-[#CBE3D6] text-sm sm:text-base text-[#065F46] font-sans font-medium leading-relaxed">
                &ldquo;{activeExample.after.bullet}&rdquo;
              </div>

              {/* Verified Breakthrough Tags */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-[#7E778B] uppercase tracking-wider block">
                  Calibrated Breakdown:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-sky-50/80 border border-[#E6E1EC]">
                    <span className="text-[10px] font-bold text-sky-800 block uppercase font-mono">
                      Power Action Verb
                    </span>
                    <span className="font-bold text-sky-950">{activeExample.after.actionVerb}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-amber-50/80 border border-[#E6E1EC]/35">
                    <span className="text-[10px] font-bold text-[#5F4A8B] block uppercase font-mono">
                      Quantified Impact [Y]
                    </span>
                    <span className="font-bold text-amber-950">{activeExample.after.metric}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-emerald-50/80 border border-[#CBE3D6]">
                    <span className="text-[10px] font-bold text-[#287A55] block uppercase font-mono">
                      Strategic Result [Z]
                    </span>
                    <span className="font-semibold text-emerald-950 truncate block" title={activeExample.after.outcome}>
                      {activeExample.after.outcome}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recruiter Verdict Box */}
            <div className="p-3.5 rounded-xl bg-[#F0FDF4] border border-[#CBE3D6] text-xs text-[#287A55] flex items-center justify-between">
              <div className="flex items-center gap-2 font-medium">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                <span>{activeExample.after.verdict}</span>
              </div>
              <Link
                href="/resume-ai"
                className="text-[11px] font-bold text-[#287A55] hover:text-[#287A55] inline-flex items-center gap-1"
              >
                <span>Try Free</span>
                <ArrowRight size={11} />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Interactive Try Your Own Bullet CTA */}
        <div className="text-center pt-2">
          <Link
            href="/resume-ai"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FFFFFF] hover:bg-[#F7F5F2] border border-[#E6E1EC] text-sm font-semibold text-[#28252D] shadow-xs hover:border-[#E6E1EC] transition-all"
          >
            <FileCheck size={16} className="text-[#28252D]" />
            <span>Optimize your own resume bullets with Hirevix. AI for free →</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
