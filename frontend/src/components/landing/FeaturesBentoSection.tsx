"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FileSearch,
  Mic,
  Compass,
  Building2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const FEATURES = [
  {
    id: "resume",
    icon: FileSearch,
    title: "28-Point ATS Resume AI",
    tagline: "Deterministic Parser Engine",
    description:
      "Detect hidden layout traps, calculate ATS keyword density, and rewrite bullets into STAR achievements with verifiable metrics.",
    capabilities: [
      "28-point compliance audit across Workday, Taleo & Greenhouse",
      "STAR bullet quantification with revenue & latency metrics",
      "Anti-hallucination evidence mapping at sentence level",
    ],
    href: "/resume-ai",
    cta: "Launch Resume Forge",
    accent: "#102844",
    accentBg: "#F4F7FC",
  },
  {
    id: "interview",
    icon: Mic,
    title: "15 AI Interview Arenas",
    tagline: "Adaptive Multi-Turn Simulations",
    description:
      "Simulate live interviews where AI challenges weak assumptions, drills into trade-offs, and scores with explainable Rubric Evidence Maps.",
    capabilities: [
      "System Design, Behavioral, Coding & Leadership tracks",
      "Real-time audio input with live AI interlocutor turns",
      "Post-interview executive feedback & question replay",
    ],
    href: "/interview",
    cta: "Enter Interview Arena",
    accent: "#A9812F",
    accentBg: "#F7F2E9",
  },
  {
    id: "career",
    icon: Compass,
    title: "Career Radar & Growth Path",
    tagline: "Trajectory Intelligence",
    description:
      "Map your background into high-growth target roles with skill milestones, compensation velocity, and verified bridge modules.",
    capabilities: [
      "5-phase milestone roadmaps for any target position",
      "Skill DNA gap detector with curated bridge projects",
      "Compensation probability calculator & demand heatmaps",
    ],
    href: "/career-path",
    cta: "Explore Career Radar",
    accent: "#3F6B4A",
    accentBg: "#EDF5F0",
  },
  {
    id: "jobs",
    icon: Building2,
    title: "Semantic Job Matching",
    tagline: "Match % vs Interview Readiness",
    description:
      "Compare job postings against your verified resume data. Spot missing keywords and generate tailored applications instantly.",
    capabilities: [
      "Semantic Match % calibrated to industry standards",
      "Critical vs nice-to-have competency breakdown",
      "1-click job tailoring with ATS keyword optimization",
    ],
    href: "/job-matches",
    cta: "Explore Job Matches",
    accent: "#102844",
    accentBg: "#F4F7FC",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function FeaturesBentoSection() {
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
          <h2 className="font-serif text-[28px] sm:text-[40px] font-normal tracking-tight text-[#111827] leading-tight">
            One platform for{" "}
            <span className="italic text-[#17143F]">every stage</span>{" "}
            of your career.
          </h2>
          <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed">
            Deterministic parsing, adaptive AI interviews, and targeted career roadmaps - all working together.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                custom={idx}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="group p-7 sm:p-8 rounded-2xl bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] transition-all duration-500 hover:shadow-lg hover:shadow-black/[0.03] hover:-translate-y-1 flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-4">
                  {/* Icon + Tagline Row */}
                  <div className="flex items-start justify-between">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110"
                      style={{ backgroundColor: feature.accentBg, color: feature.accent }}
                    >
                      <Icon size={20} strokeWidth={1.5} />
                    </div>
                    <span
                      className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border"
                      style={{
                        color: feature.accent,
                        backgroundColor: feature.accentBg,
                        borderColor: `${feature.accent}20`,
                      }}
                    >
                      {feature.tagline}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#111827] tracking-tight leading-snug">
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B7280] mt-2 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Capabilities */}
                  <div className="flex flex-col gap-2 pt-1">
                    {feature.capabilities.map((cap, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-[#111827]">
                        <CheckCircle2
                          size={14}
                          className="shrink-0 mt-0.5"
                          style={{ color: feature.accent }}
                        />
                        <span className="leading-snug text-[#4B5563]">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <Link
                  href={feature.href}
                  className="inline-flex items-center gap-2 text-xs font-semibold no-underline group/link transition-colors"
                  style={{ color: feature.accent }}
                >
                  <span>{feature.cta}</span>
                  <ArrowRight
                    size={13}
                    className="group-hover/link:translate-x-0.5 transition-transform"
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
