"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ChevronDown,
  FileText,
  Brain,
  Target,
  Globe,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Cpu,
} from "lucide-react";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

interface NodeItem {
  id: string;
  label: string;
  sub: string;
  icon: any;
  status: string;
}

const GRAPH_NODES: NodeItem[] = [
  { id: "resume", label: "01 RESUME", sub: "Unstructured Data", icon: FileText, status: "Ingested" },
  { id: "intelligence", label: "02 INTELLIGENCE", sub: "Deterministic Rules + AI", icon: Brain, status: "Validated" },
  { id: "skills", label: "03 SKILL DNA", sub: "Verified Competencies", icon: Target, status: "Mapped" },
  { id: "opportunities", label: "04 OPPORTUNITIES", sub: "Target Roles & Gaps", icon: Globe, status: "Matched" },
  { id: "growth", label: "05 CAREER GROWTH", sub: "Milestones & Placement", icon: TrendingUp, status: "Active" },
];

export default function AboutHero() {
  const [activeNode, setActiveNode] = useState<string>("intelligence");

  return (
    <section className="relative py-10 sm:py-14 bg-[#FFFFFF] text-navy-900 overflow-hidden border-b border-[#E6E1EC]">
      <HomeHeroBackdrop mode="mesh" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: HERO NARRATIVE */}
          <div className="lg:col-span-6 space-y-8 text-left">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-navy-50 border border-[#E6E1EC] text-[#28252D] text-xs font-ui font-bold tracking-wider uppercase shadow-xs"
            >
              <span className="w-2 h-2 rounded-full bg-[#5F4A8B] animate-pulse" />
              <span>ABOUT Hirevix.</span>
              <span className="text-[#7E778B]">•</span>
              <span className="text-[#7E778B] font-ui normal-case tracking-normal">Career Intelligence System</span>
            </motion.div>

            {/* Primary Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold text-navy-900 leading-[1.1]"
            >
              Your career deserves{" "}
              <span className="text-[#28252D]">
                more than a resume.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-[#7E778B] font-body leading-relaxed max-w-xl"
            >
              Hirevix. connects your resume, verified skills, target market direction, and interview readiness into one coherent career intelligence system designed for lifelong progression.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                href="/features"
                className="no-underline px-7 py-3.5 rounded-lg text-sm font-ui font-semibold text-white bg-[#5F4A8B] hover:bg-[#49376F] shadow-xs transition-colors flex items-center gap-2.5 cursor-pointer border-none"
              >
                <span>Explore Hirevix.</span>
                <ArrowRight size={16} />
              </Link>

              <a
                href="#how-it-works"
                className="no-underline px-6 py-3.5 rounded-lg text-sm font-ui font-semibold text-navy-900 bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E6E1EC] transition-colors flex items-center gap-2 cursor-pointer shadow-xs"
              >
                <span>See How It Works</span>
                <ChevronDown size={15} className="text-[#7E778B]" />
              </a>
            </motion.div>

            {/* Trust Signal Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-6 pt-4 border-t border-[#E6E1EC] text-xs font-ui text-[#7E778B]"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-[#10B981]" />
                <span>Deterministic ATS Audits</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#28252D]" />
                <span>Zero AI Hallucination Grounding</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: ABSTRACT CAREER INTELLIGENCE GRAPH VISUALIZATION */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-8 shadow-xs overflow-hidden">
              {/* Visual Header */}
              <div className="flex items-center justify-between pb-6 border-b border-[#E6E1EC] mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#5F4A8B] animate-pulse" />
                  <span className="text-xs font-ui font-bold tracking-wider text-navy-900 uppercase">
                    Hirevix. Career Graph Model
                  </span>
                </div>
                <span className="text-[11px] font-ui px-2.5 py-1 rounded-full bg-[#E8DFF0] border border-[#16A34A]/20 text-[#16A34A] font-bold">
                  SYSTEM ONLINE
                </span>
              </div>

              {/* Vertical Interactive Pipeline Nodes */}
              <div className="space-y-3 relative">
                {/* Connecting line */}
                <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-[#E6E1EC] -z-0" />

                {GRAPH_NODES.map((node, idx) => {
                  const Icon = node.icon;
                  const isActive = activeNode === node.id;

                  return (
                    <motion.div
                      key={node.id}
                      onClick={() => setActiveNode(node.id)}
                      whileHover={{ scale: 1.01 }}
                      className={`relative z-10 p-4 rounded-xl border transition-all duration-300 cursor-pointer flex items-center justify-between ${
                        isActive
                          ? "bg-navy-50 border-[#5F4A8B]/40 shadow-xs ring-1 ring-[#5F4A8B]/20"
                          : "bg-[#FFFFFF] border-[#E6E1EC] hover:bg-[#FFFFFF]"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center border transition-all ${
                            isActive
                              ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs"
                              : "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC]"
                          }`}
                        >
                          <Icon size={18} />
                        </div>
                        <div>
                          <div className="text-xs font-ui font-bold text-[#28252D] tracking-wider">
                            {node.label}
                          </div>
                          <div className="text-sm font-ui font-bold text-navy-900">
                            {node.sub}
                          </div>
                        </div>
                      </div>

                      <div className="text-right flex flex-col items-end">
                        <span
                          className={`text-[10px] font-ui font-bold px-2 py-0.5 rounded-full border ${
                            isActive
                              ? "bg-[#E8DFF0] text-[#16A34A] border-[#16A34A]/20"
                              : "bg-[#FFFFFF] text-[#7E778B] border-[#E6E1EC]"
                          }`}
                        >
                          {node.status}
                        </span>
                        <span className="text-[10px] text-[#7E778B] font-data mt-1">
                          Signal #{idx + 1}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom Insight Feed */}
              <div className="mt-6 pt-5 border-t border-[#E6E1EC] flex items-center justify-between text-xs font-ui text-[#7E778B]">
                <span>Pipeline State: Continuous Sync</span>
                <span className="text-[#28252D] font-bold flex items-center gap-1.5">
                  <Cpu size={13} />
                  <span>5 Signals Grounded</span>
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
