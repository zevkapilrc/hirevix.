"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FileUp,
  Sparkles,
  Download,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Layers,
  Zap,
} from "lucide-react";

const STEPS = [
  {
    stepNumber: "01",
    title: "Choose a Template or Upload Existing PDF",
    description:
      "Select from 12+ recruiter-vetted templates designed specifically for Workday & Greenhouse, or upload your current resume for an instant 28-point gap analysis.",
    icon: FileUp,
    badge: "2-Minute Setup",
    features: [
      "12+ ATS-Certified Templates",
      "Instant PDF/Docx Parser",
      "Zero Character Encoding Scrambling",
    ],
  },
  {
    stepNumber: "02",
    title: "AI Precision Crafting & Bullet Optimization",
    description:
      "Our calibrated AI enhances your achievements using Google's XYZ formula. Turn passive daily tasks into verified impact metrics without false hallucinations.",
    icon: Sparkles,
    badge: "XYZ Impact Formula",
    features: [
      "Quantifiable Metrics Generation",
      "Action Verb Diversification",
      "Strict Anti-Hallucination Guardrails",
    ],
  },
  {
    stepNumber: "03",
    title: "Export & Apply with 3.4x More Callbacks",
    description:
      "Download a pristine, high-resolution PDF guaranteed to parse flawlessly. Track applications and prep for interviews with tailored company insights.",
    icon: Download,
    badge: "100% ATS Guaranteed",
    features: [
      "Pristine Single & Multi-Page PDF",
      "Full Typography Alignment Guarantee",
      "Tailored Job Match Scoring",
    ],
  },
];

export default function WorkflowStepsSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#FAFBFD] border-b border-[#E6E1EC] relative">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] text-xs font-bold font-mono uppercase tracking-wider shadow-xs">
            <Zap size={13} className="text-amber-500" />
            <span>Effortless 3-Step Process</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#28252D] font-display">
            From blank page to interview offer{" "}
            <span className="text-[#28252D]">in three simple steps.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
            Stop struggling with broken Word formatting and generic ChatGPT hallucinations. Build a recruiter-ready executive resume in minutes.
          </p>
        </div>

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.stepNumber}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="relative rounded-3xl bg-[#FFFFFF] border border-[#E6E1EC] p-8 shadow-sm hover:shadow-xl hover:border-[#5F4A8B]/40 transition-colors duration-300 flex flex-col justify-between space-y-8 group"
              >
                <div className="space-y-6">
                  {/* Top Step Number & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-[#FAFBFD] border border-[#E6E1EC] group-hover:bg-[#F4F7FC] group-hover:border-[#5F4A8B]/30 transition-colors flex items-center justify-center text-[#28252D]">
                      <Icon size={26} className="group-hover:scale-110 transition-transform" />
                    </div>
                    <span className="text-4xl font-black font-mono text-[#E5E7EB] group-hover:text-[#5F4A8B]/30 transition-colors">
                      {step.stepNumber}
                    </span>
                  </div>

                  {/* Step Title & Copy */}
                  <div className="space-y-3">
                    <span className="inline-block px-2.5 py-0.5 rounded bg-[#F3F4F6] text-[#4B5563] text-[11px] font-bold font-mono">
                      {step.badge}
                    </span>
                    <h3 className="text-xl font-extrabold text-[#28252D] leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Checklist Features */}
                <div className="pt-6 border-t border-[#F3F4F6] space-y-2.5">
                  {step.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-medium text-[#374151]">
                      <CheckCircle2 size={14} className="text-[#10B981] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Action Callout */}
        <div className="text-center pt-2">
          <Link
            href="/resume-ai"
            className="px-8 py-4 rounded-xl bg-[#111827] hover:bg-[#392A59] text-white text-sm font-bold transition-all inline-flex items-center gap-2.5 shadow-lg shadow-black/10 hover:shadow-xl hover:-translate-y-0.5"
          >
            <span>Build Your Interview-Winning Resume Now</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
