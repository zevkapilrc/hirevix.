"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Compass01Icon,
  Mic01Icon,
  Shield01Icon,
  SparklesIcon,
  Target02Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { ScrollReveal, SpatialPerspectiveFrame } from "@/src/components/effects";

const AI_FEATURES = [
  {
    id: "bullets",
    label: "AI Bullet Rewriter",
    icon: SparklesIcon,
    accentHex: "#B07D3C",
    accentChip: "bg-[#FEF8D4] text-[#9A6B2F] border-[#E5D2B0]",
    title: "Evidence-First STAR Bullet Calibration",
    before: "Worked on backend APIs and helped improve speed for users.",
    after:
      "Architected high-throughput Node.js caching services, reducing P95 API latency by 38% across 120k daily requests.",
    metricBadge: "+24 Impact Score",
    points: [
      "Preserves exact technologies, dates, and authentic metrics",
      "Removes passive wording without inventing unverified achievements",
      "Renders side-by-side diff before you approve any edit",
    ],
    ctaHref: "/resume/builder",
    ctaLabel: "Open Resume Studio",
  },
  {
    id: "tailor",
    label: "JD Tailoring",
    icon: Target02Icon,
    accentHex: "#0F766E",
    accentChip: "bg-[#E5F4F2] text-[#0F766E] border-[#B5DFDA]",
    title: "Approve-First Job Description Alignment",
    before:
      "Managed database migration tasks and wrote deployment scripts for microservices.",
    after:
      "Executed zero-downtime PostgreSQL schema migrations and automated Terraform CI/CD rollouts across 14 production microservices.",
    metricBadge: "94% JD Match",
    points: [
      "Maps verified experience directly against target JD requirements",
      "Highlights missing keywords honestly without stuffing hidden text",
      "Saves a tailored snapshot without mutating your base resume",
    ],
    ctaHref: "/resume/tailor",
    ctaLabel: "Tailor to a Role",
  },
  {
    id: "twin",
    label: "Career Twin",
    icon: Compass01Icon,
    accentHex: "#2B5B84",
    accentChip: "bg-[#EAF1F8] text-[#2B5B84] border-[#BED4EB]",
    title: "Verified Skill & Capability Graph",
    before: "Listed Kubernetes and Distributed Systems without documented project context.",
    after:
      "Verified Distributed Systems & Kubernetes deployment proficiency backed by 3 production architecture projects and load-test evidence.",
    metricBadge: "Proof-Backed",
    points: [
      "Distinguishes proven experience from aspirational skill gaps",
      "Generates focused next missions to close priority role gaps",
      "Syncs cleanly with your shareable public Career Twin profile",
    ],
    ctaHref: "/career/twin",
    ctaLabel: "Explore Career Twin",
  },
  {
    id: "interview",
    label: "Interview Drills",
    icon: Mic01Icon,
    accentHex: "#B8563A",
    accentChip: "bg-[#FBEFEA] text-[#B8563A] border-[#EAC5B8]",
    title: "1-on-1 Contextual Mock Rounds",
    before:
      "I helped fix a database outage last year when traffic spiked during launch.",
    after:
      "Situation: Checkout latency spiked 4x. Action: Isolated unindexed read queries and deployed connection pooling. Result: Restored 99.98% SLA in 18 minutes.",
    metricBadge: "STAR Calibrated",
    points: [
      "Generates follow-ups directly from bullets on your active resume",
      "Scores technical clarity, ownership depth, and conciseness",
      "Converts strong practice answers back into crisp resume stories",
    ],
    ctaHref: "/interview/mock",
    ctaLabel: "Practice Mock Loop",
  },
] as const;

export function HomeCapabilities() {
  const [selectedId, setSelectedId] = useState<string>("bullets");
  const [approvedMap, setApprovedMap] = useState<Record<string, boolean>>({});
  const reduceMotion = useReducedMotion();
  const current = AI_FEATURES.find((f) => f.id === selectedId) || AI_FEATURES[0];
  const isApproved = Boolean(approvedMap[current.id]);

  return (
    <section
      id="capabilities"
      className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#E6E1EC] relative overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-10 space-y-4">
          <h2 className="font-display font-bold tracking-[-0.025em] text-[28px] sm:text-[40px] leading-[1.12] text-[#28252D] m-0">
            Context-aware AI built for factual precision
          </h2>
          <p className="text-base text-[#575163] leading-[1.55] max-w-2xl mx-auto m-0">
            Every rewrite renders an exact diff grounded in your verified history, with zero invented employers, titles, or metrics.
          </p>

          <div className="pt-2 flex justify-center">
            <div
              role="tablist"
              aria-label="Helix intelligence modes"
              className="inline-flex items-center gap-1 p-1.5 rounded-[12px] bg-[#F7F5F2] border border-[#E6E1EC] overflow-x-auto no-scrollbar max-w-full"
            >
              {AI_FEATURES.map((item) => {
                const active = item.id === current.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(item.id)}
                    className={`relative inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-[8px] text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border-none bg-transparent ${
                      active ? "text-white" : "text-[#575163] hover:text-[#28252D]"
                    }`}
                  >
                    {active && (
                      <motion.div
                        layoutId="helix-workbench-tab"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                        className="absolute inset-0 rounded-[8px] bg-[#5F4A8B] shadow-xs"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <HugeiconsIcon
                        icon={item.icon}
                        size={15}
                        strokeWidth={1.8}
                        style={{ color: active ? "#D4A964" : item.accentHex }}
                      />
                      <span>{item.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <SpatialPerspectiveFrame maxTilt={2} perspective={1400}>
          <motion.div
            key={current.id}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-[16px] bg-[#FFFFFF] border border-[#E6E1EC] shadow-[0_18px_44px_-16px_rgba(49,71,58,0.14)] overflow-hidden"
          >
            {/* Forest Pine Workbench Chrome with Brushed Brass & Verdigris Pills */}
            <div className="px-5 py-3.5 bg-gradient-to-r from-[#192920] via-[#5F4A8B] to-[#49376F] border-b border-[#49376F] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: current.accentHex }} />
                <span className="text-xs font-mono text-[#F7F5F2] font-medium">
                  {current.title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0F766E]/30 border border-[#5EEAD4]/30 text-[#99F6E4] text-[11px] font-semibold">
                  <HugeiconsIcon icon={Shield01Icon} size={13} strokeWidth={1.8} />
                  Zero Fabrication Guardrail
                </span>
                <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full bg-[#FEF8D4] border border-[#E5D2B0] text-[#7D5422] text-[11px] font-mono font-bold">
                  {current.metricBadge}
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch text-left bg-[#F7F5F2]">
              <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                <div className="rounded-[12px] bg-[#FBEFEA] border border-[#EAC5B8] p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#B8563A] font-semibold">
                    <span>- Input Draft</span>
                    <span>Unverified phrasing</span>
                  </div>
                  <p className="text-sm text-[#575163] leading-relaxed line-through decoration-[#B8563A]/55 m-0">
                    {current.before}
                  </p>
                </div>

                <div className="rounded-[12px] bg-[#FFFFFF] border border-[#E6E1EC] p-5 space-y-3">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#7E778B] font-semibold">
                    Verification Rules Applied
                  </div>
                  <ul className="space-y-2.5 m-0 p-0 list-none">
                    {current.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#28252D]">
                        <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2} className="text-[#1E7A55] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-[12px] bg-[#FFFFFF] text-[#28252D] p-6 sm:p-7 border border-[#D9CEE6] shadow-xs flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#E6E1EC]">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.08em] text-[#1E7A55]">
                      + Calibrated Output
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setApprovedMap((prev) => ({ ...prev, [current.id]: !prev[current.id] }))
                        }
                        className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold cursor-pointer transition-colors ${
                          isApproved
                            ? "bg-[#1E7A55] border-[#1E7A55] text-white"
                            : "bg-[#E3F4EC] border-[#D9CEE6] text-[#1E7A55] hover:bg-[#D1EDE0]"
                        }`}
                      >
                        {isApproved ? "Diff Approved" : "Approve Preview"}
                      </button>
                      <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-semibold ${current.accentChip}`}>
                        {current.metricBadge}
                      </span>
                    </div>
                  </div>

                  <p className="font-display font-semibold text-lg sm:text-xl text-[#28252D] leading-relaxed m-0">
                    &ldquo;{current.after}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-xs text-[#575163]">
                    Every edit stays side-by-side until you approve it.
                  </span>

                  <Link
                    href={current.ctaHref}
                    className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-[8px] bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs sm:text-sm font-semibold no-underline transition-colors shrink-0 whitespace-nowrap"
                  >
                    <span>{current.ctaLabel}</span>
                    <HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={1.8} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </SpatialPerspectiveFrame>
      </div>
    </section>
  );
}

export default HomeCapabilities;
