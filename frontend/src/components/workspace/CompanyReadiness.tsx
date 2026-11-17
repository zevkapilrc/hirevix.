"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, Search, ArrowRight, ShieldAlert, Award, Star, Zap } from "lucide-react";
import { useResume } from "@/src/context/ResumeContext";

const COMPANIES = [
  {
    name: "Google",
    tier: "faang",
    readiness: 65,
    missingSkills: ["Distributed Systems Architecture", "System Design Patterns"],
    salary: "₹32 LPA",
    actionPlan: "Focus on multi-threading execution details and large caching models."
  },
  {
    name: "Microsoft",
    tier: "faang",
    readiness: 72,
    missingSkills: ["C# Integration", "Distributed Event Sourcing"],
    salary: "₹28 LPA",
    actionPlan: "Review memory management rules and thread pooling structures."
  },
  {
    name: "Amazon",
    tier: "faang",
    readiness: 70,
    missingSkills: ["System Scalability", "Behavioral Leadership STAR"],
    salary: "₹30 LPA",
    actionPlan: "Study AWS storage tier variations and Amazon Leadership Principles."
  },
  {
    name: "Apple",
    tier: "faang",
    readiness: 68,
    missingSkills: ["Low Level Graphics", "Core C++ Optimization"],
    salary: "₹35 LPA",
    actionPlan: "Review rendering matrices, GPU pipelines, and memory structures."
  },
  {
    name: "Freshworks",
    tier: "product",
    readiness: 88,
    missingSkills: ["Micro-frontend configurations"],
    salary: "₹18 LPA",
    actionPlan: "Deploy dynamic module federation projects in your workspace."
  },
  {
    name: "Zoho",
    tier: "product",
    readiness: 90,
    missingSkills: ["Vanilla JS performance constraints"],
    salary: "₹15 LPA",
    actionPlan: "Review rendering lifecycles without framework libraries."
  },
  {
    name: "TCS",
    tier: "service",
    readiness: 96,
    missingSkills: [],
    salary: "₹9 LPA",
    actionPlan: "Profile is fully optimized for service screening filters."
  },
  {
    name: "Startups",
    tier: "startup",
    readiness: 85,
    missingSkills: ["Next.js App router validation", "Tailwind styling velocity"],
    salary: "₹22 LPA",
    actionPlan: "Build high-fidelity prototypes under strict velocity constraints."
  }
];

export function CompanyReadiness() {
  const { resumeData } = useResume();
  const [filter, setFilter] = useState<"all" | "faang" | "product" | "startup">("all");

  const companyMap = resumeData?.companyReadiness || COMPANIES;

  // Filter based on selected tier
  const filtered = companyMap.filter((c: any) => {
    if (filter === "all") return true;
    // Map existing structure or default fallback tiers
    const fallbackTier = COMPANIES.find(x => x.name.toLowerCase() === c.name.toLowerCase())?.tier || "product";
    return fallbackTier === filter;
  });

  return (
    <div className="p-8 max-w-[1720px] mx-auto flex flex-col gap-8">
      {/* Overview Ribbon */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6" style={{ borderBottom: "1px solid var(--border)" }}>
        <div>
          <span className="tag-burgundy text-[9px] font-black uppercase tracking-widest mb-1.5 inline-block">Matching Matrix</span>
          <h1 className="font-display font-black text-3xl mb-2 leading-none" style={{ color: "var(--text)" }}>Company Readiness Map</h1>
          <p className="text-xs text-text-muted">Target compatibility ratios, action roadmaps, missing skills checklist, and salary bounds.</p>
        </div>

        {/* Filter buttons */}
        <div className="flex p-1 rounded-xl gap-1.5 select-none" style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)" }}>
          {[
            { id: "all", label: "All Targets" },
            { id: "faang", label: "FAANG / Tier 1" },
            { id: "product", label: "Product Units" },
            { id: "startup", label: "Startups" }
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id as any)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border-none bg-transparent cursor-pointer transition-colors ${
                filter === btn.id ? "bg-burgundy text-white" : "text-text-muted hover:text-white"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Company cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((company: any) => {
          const size = 64;
          const r = 26;
          const strokeWidth = 3.5;
          const circumference = 2 * Math.PI * r;
          const offset = circumference * (1 - company.readiness / 100);

          return (
            <motion.div
              key={company.name}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl p-5 flex flex-col justify-between transition-all relative overflow-hidden group min-h-[260px]"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
            >
              {/* Top Row: Info + Circle readiness meter */}
              <div>
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div>
                    <h3 className="font-heading font-black text-[15px] leading-none mb-1" style={{ color: "var(--text)" }}>
                      {company.name}
                    </h3>
                    <span className="text-[9px] text-text-muted font-mono uppercase tracking-wider block">
                      Target Salary: {company.salaryEstimate || company.salary}
                    </span>
                  </div>

                  {/* Circular Arc meter */}
                  <div className="relative w-12 h-12 flex items-center justify-center shrink-0" aria-label={`${company.readiness}% readiness`}>
                    <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                      <circle cx="24" cy="24" r={r} fill="transparent" stroke="rgba(255,255,255,0.02)" strokeWidth={strokeWidth} />
                      <circle
                        cx="24"
                        cy="24"
                        r={r}
                        fill="transparent"
                        stroke={company.readiness >= 85 ? "#10B981" : "#3D66A8"}
                        strokeWidth={strokeWidth}
                        strokeDasharray={`${circumference}`}
                        strokeDashoffset={`${offset}`}
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                    </svg>
                    <span className="text-[10px] font-black" style={{ color: "var(--text)" }}>{company.readiness}%</span>
                  </div>
                </div>

                {/* Missing Skills Tags list */}
                <div className="space-y-3">
                  <div>
                    <span className="text-[9px] uppercase font-mono tracking-wider text-text-faint mb-1.5 block">Required Focus</span>
                    <div className="flex flex-wrap gap-1.5">
                      {company.missingSkills && company.missingSkills.length > 0 ? (
                        company.missingSkills.map((sk: string) => (
                          <span
                            key={sk}
                            className="px-2 py-0.5 rounded-lg bg-burgundy/10 border border-burgundy-light/15 text-burgundy-light text-[9.5px] font-medium leading-none"
                          >
                            {sk}
                          </span>
                        ))
                      ) : (
                        <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                          <Star size={10} className="fill-current" />
                          Ready for interview screening
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Row: Plan outline drawer details */}
              <div className="mt-5 pt-4 text-[10.5px] leading-relaxed transition-colors" style={{ borderTop: "1px solid var(--border)", color: "var(--text-muted)" }}>
                <span className="text-[8.5px] uppercase font-mono tracking-widest text-text-faint block mb-1">Helix Action</span>
                {company.actionPlan}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default CompanyReadiness;
