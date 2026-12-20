"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Target, FileText, CheckCircle2, AlertTriangle, ArrowRight, Layers, Sparkles } from "lucide-react";

const DEMO_TABS = [
  { id: "overview", label: "Diagnostic Overview" },
  { id: "ats", label: "ATS Geometry" },
  { id: "bullets", label: "Bullet XYZ Impact" },
  { id: "keywords", label: "Keyword Coverage" },
  { id: "recruiter", label: "Recruiter Readability" },
];

export default function InteractiveAnalysisDemo() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <section id="interactive-demo" className="py-20 lg:py-28 bg-[#FFFFFF] text-navy-900 select-none relative overflow-hidden border-y border-[#E6E1EC]">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3.5 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-50 border border-[#E6E1EC] text-xs font-mono font-semibold uppercase tracking-wider text-[#28252D] shadow-xs">
            <Sparkles size={13} className="text-[#E5457B]" />
            <span>Interactive Diagnostic Engine</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-navy-900 tracking-tight leading-[1.12] font-display">
            Inspect real resume telemetry{" "}
            <span className="italic font-serif font-medium text-[#28252D]">before you apply.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#7E778B] font-ui leading-relaxed">
            Hirevix. identifies parsing risks, missing metrics, and keyword gaps, then explains the reasoning and demonstrates the fix.
          </p>
        </div>

        {/* Tab Navigation Controls */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {DEMO_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold font-ui transition-all cursor-pointer whitespace-nowrap border ${
                  isActive
                    ? "bg-[#5F4A8B] text-white border-[#5F4A8B] shadow-xs font-semibold"
                    : "bg-[#FFFFFF] text-[#7E778B] hover:text-navy-900 border-[#E6E1EC] hover:bg-[#FFFFFF]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Console Workspace */}
        <div className="rounded-[22px] bg-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-9 shadow-md space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Sample Resume Target (6 Cols) */}
            <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E6E1EC] rounded-[16px] p-6 space-y-4 font-ui text-xs text-navy-900 shadow-xs">
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3 font-mono text-[11px]">
                <span className="text-navy-900 font-bold">Alex K. (Software Engineer)</span>
                <span className="text-[#E5457B] font-semibold">Live Audit Sample</span>
              </div>

              <div className="space-y-2.5">
                <div className="font-semibold text-navy-900 text-sm">Retail Payments Microservice</div>
                <p className="text-[#7E778B] leading-relaxed">
                  Engineered PostgreSQL data pipeline and Go microservice processing 42,000 monthly transactions, reducing report generation latency by 45%.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-1.5 font-mono text-[10px]">
                <span className="px-2 py-0.5 rounded bg-[#E8DFF0] border border-[#B4D8C1] text-[#246342] font-semibold">PostgreSQL</span>
                <span className="px-2 py-0.5 rounded bg-[#E8DFF0] border border-[#B4D8C1] text-[#246342] font-semibold">Go</span>
                <span className="px-2 py-0.5 rounded bg-[#E8DFF0] border border-[#B4D8C1] text-[#246342] font-semibold">Kafka</span>
                <span className="px-2 py-0.5 rounded bg-[#FCEAEA] border border-[#F5C2C2] text-[#A32F2F] font-semibold">Missing: Docker CI/CD</span>
              </div>
            </div>

            {/* Right Column: Tab Specific Output Panel (6 Cols) */}
            <div className="lg:col-span-6 space-y-4">
              <AnimatePresence mode="wait">
                {activeTab === "overview" && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="space-y-3 font-ui text-xs"
                  >
                    <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1 shadow-xs">
                      <div className="text-[10px] font-mono text-[#7E778B] uppercase font-bold">Mathematical ATS Score</div>
                      <div className="text-3xl font-mono font-bold text-navy-900">88 / 100</div>
                    </div>
                    <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1 shadow-xs">
                      <div className="text-[10px] font-mono text-[#246342] uppercase font-bold">Primary Finding</div>
                      <div className="text-xs text-navy-900">High impact metrics detected in 8 of 10 experience bullet points.</div>
                    </div>
                    <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1 shadow-xs">
                      <div className="text-[10px] font-mono text-[#80500D] uppercase font-bold">Recommended Calibration</div>
                      <div className="text-xs text-[#7E778B]">Pair Docker containerization workflow keywords with your existing microservices bullets.</div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "ats" && (
                  <motion.div
                    key="ats"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="space-y-3 font-ui text-xs"
                  >
                    <div className="p-4 rounded-xl bg-[#E8DFF0] border border-[#B4D8C1] space-y-1">
                      <div className="text-[10px] font-mono text-[#246342] font-bold uppercase">Geometry Check: 100% Pass</div>
                      <div className="text-xs text-[#246342]">Single-column optical structure verified for Workday, Greenhouse, and Taleo parsers.</div>
                    </div>
                    <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1 shadow-xs">
                      <div className="text-[10px] font-mono text-[#7E778B] uppercase font-bold">Metadata Discovery</div>
                      <div className="text-xs text-navy-900">Contact email, GitHub repository, and phone metadata indexed in primary document stream.</div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "bullets" && (
                  <motion.div
                    key="bullets"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="space-y-3 font-ui text-xs"
                  >
                    <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-2 shadow-xs">
                      <div className="text-xs font-semibold text-navy-900">Google XYZ Formula Verification</div>
                      <div className="text-xs text-[#246342]">Accomplished X: Engineered Go microservice</div>
                      <div className="text-xs text-[#246342]">Measured by Y: Reducing P99 tail latency by 45%</div>
                      <div className="text-xs text-[#246342]">Doing Z: Via PostgreSQL indexing and CDC pipeline</div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "keywords" && (
                  <motion.div
                    key="keywords"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="space-y-3 font-ui text-xs"
                  >
                    <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1.5 shadow-xs">
                      <div className="text-[10px] font-mono text-[#28252D] font-bold uppercase">Requisition Match Density: 92%</div>
                      <div className="text-xs text-[#7E778B]">Contextually matched 14 of 16 target skills required for Senior Backend roles.</div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "recruiter" && (
                  <motion.div
                    key="recruiter"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="space-y-3 font-ui text-xs"
                  >
                    <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-1.5 shadow-xs">
                      <div className="text-xs font-semibold text-navy-900">6-Second Recruiter Scan Pattern</div>
                      <p className="text-xs text-[#7E778B] leading-relaxed m-0">
                        Top third of document establishes core architectural competencies and business outcomes above the optical fold.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="pt-2">
                <Link
                  href="/resume-ai"
                  className="px-6 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#5F4A8B] hover:bg-[#49376F] active:bg-[#28252D] no-underline inline-flex items-center gap-2 shadow-xs transition-colors cursor-pointer border border-[#28252D]/25"
                >
                  <span>Run audit on your resume</span>
                  <ArrowRight size={14} className="text-white" />
                </Link>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
