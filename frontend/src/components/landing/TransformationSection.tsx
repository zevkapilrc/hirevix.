"use client";

import React from "react";
import { motion } from "framer-motion";
import { X, CheckCircle2, ArrowRight, AlertTriangle } from "lucide-react";
import Link from "next/link";

const BEFORE = {
  score: 48,
  bullets: [
    "Worked on backend services and helped with database queries.",
    "Assisted team with quarterly features and customer reporting.",
    "Used Python, SQL, and AWS for cloud infrastructure.",
  ],
  issues: [
    "Zero quantified business metrics",
    "Vague passive action verbs",
    "Generic - fails ATS keyword matching",
  ],
};

const AFTER = {
  score: 96,
  bullets: [
    "Architected async event pipeline using Kafka & Redis, reducing p99 latency by 88% across 12M daily transactions.",
    "Led query refactoring across 3 PostgreSQL shards, cutting CPU by 45% and saving ₹5.4L in annual cloud costs.",
    "Engineered CI/CD canary release on AWS ECS, slashing deployment failures from 8% to 0.1%.",
  ],
  improvements: [
    "STAR methodology with quantified metrics",
    "28-point ATS compliance verified",
    "64% callback rate with top employers",
  ],
};

export default function TransformationSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#F9FAFB] relative">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 flex flex-col gap-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto flex flex-col gap-4"
        >
          <h2 className="font-serif text-[28px] sm:text-[40px] font-normal tracking-tight text-[#28252D] leading-tight">
            See the{" "}
            <span className="italic text-[#28252D]">difference</span>
          </h2>
          <p className="text-sm sm:text-base text-[#7E778B] leading-relaxed">
            The exact transformation between a resume that gets filtered out and one that converts recruiter screens into offers.
          </p>
        </motion.div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="p-7 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#FECACA]/60 flex flex-col gap-5"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#FEE2E2]">
              <div className="flex items-center gap-2">
                <AlertTriangle size={15} className="text-[#DC2626]" />
                <span className="text-xs font-bold text-[#DC2626] uppercase tracking-wider">
                  Before Hirevix.
                </span>
              </div>
              <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA]">
                ATS: {BEFORE.score}%
              </span>
            </div>

            <div className="space-y-2.5">
              {BEFORE.bullets.map((b, i) => (
                <div
                  key={i}
                  className="p-3.5 bg-[#FEF2F2]/50 rounded-lg border border-[#FECACA]/40 text-xs text-[#7E778B] italic leading-relaxed"
                >
                  &ldquo;{b}&rdquo;
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-2">
              {BEFORE.issues.map((iss, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-[#DC2626]">
                  <X size={13} className="shrink-0" />
                  <span>{iss}</span>
                </div>
              ))}
            </div>

            <div className="mt-auto p-3 bg-[#FEF2F2] rounded-lg text-xs text-[#DC2626] text-center font-medium border border-[#FECACA]/30">
              88% of applications silently dropped by ATS filters.
            </div>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-7 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#5F4A8B]/15 flex flex-col gap-5 relative overflow-hidden"
          >
            {/* Subtle glow */}
            <div className="absolute top-0 right-0 w-[300px] h-[200px] bg-[#5F4A8B]/[0.03] rounded-full blur-[80px] pointer-events-none" />

            <div className="flex items-center justify-between pb-4 border-b border-[#F4F7FC] relative z-10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#3F6B4A]" />
                <span className="text-xs font-bold text-[#28252D] uppercase tracking-wider">
                  With Hirevix. AI
                </span>
              </div>
              <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#F4F7FC] text-[#28252D] border border-[#5F4A8B]/20">
                ATS: {AFTER.score}% ✓
              </span>
            </div>

            <div className="space-y-2.5 relative z-10">
              {AFTER.bullets.map((b, i) => (
                <div
                  key={i}
                  className="p-3.5 bg-[#F9FAFB] rounded-lg border border-[#E6E1EC] text-xs text-[#28252D] font-medium leading-relaxed"
                >
                  &ldquo;{b}&rdquo;
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-2 relative z-10">
              {AFTER.improvements.map((imp, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-[#28252D]">
                  <CheckCircle2 size={13} className="text-[#3F6B4A] shrink-0" />
                  <span>{imp}</span>
                </div>
              ))}
            </div>

            <div className="mt-auto p-3 bg-[#EDF5F0] rounded-lg text-xs text-[#3F6B4A] text-center font-semibold border border-[#D2E4D8] relative z-10">
              ✓ 3.4× callback increase within 14 days
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="text-center"
        >
          <Link
            href="/resume-ai"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-sm font-semibold transition-all duration-300 no-underline shadow-md shadow-[#5F4A8B]/10/20 hover:shadow-lg hover:shadow-[#5F4A8B]/10/25"
          >
            <span>Transform Your Resume</span>
            <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
