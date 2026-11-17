"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Target,
  ArrowRight,
  TrendingUp,
  Compass,
  DollarSign,
  Briefcase,
  Layers,
  ChevronRight,
} from "lucide-react";

const TRAJECTORY_ROLES = [
  { role: "Senior Backend Engineer", match: "94%", salary: "₹28 - 36 LPA", timeframe: "Immediate" },
  { role: "Staff Distributed Systems Engineer", match: "82%", salary: "₹45 - 60 LPA", timeframe: "18 Months" },
  { role: "Engineering Manager / Lead", match: "76%", salary: "₹40 - 55 LPA", timeframe: "2 Years" },
  { role: "Principal Architect", match: "68%", salary: "₹65 - 85 LPA", timeframe: "3 - 5 Years" },
];

export default function CareerIntelligenceSection() {
  return (
    <section className="py-24 sm:py-32 bg-slate-50 text-slate-900 relative overflow-hidden border-b border-slate-200">
      {/* Ambient background lighting */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-rose-100/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#120D2B] text-xs font-mono font-bold uppercase tracking-wider">
            <Target size={13} className="text-[#120D2B]" />
            <span>CORE MODULE 02 • CAREER RADAR</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 font-display leading-[1.12]">
            Know where you stand{" "}
            <span className="bg-gradient-to-r from-[#6941F5] via-[#1B1535] to-[#F59E0B] bg-clip-text text-transparent">
              before deciding where to go.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            Career transitions shouldn&apos;t be a blind gamble. Career Radar maps your verified competencies against industry hiring benchmarks to project realistic role readiness, promotion timelines, and compensation upside.
          </p>
        </div>

        {/* 5-YEAR TRAJECTORY & RADAR DASHBOARD MOCKUP */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT: TRAJECTORY MILESTONES */}
          <div className="lg:col-span-7 space-y-4">
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <span className="text-xs font-mono font-bold text-[#120D2B] uppercase">
                    5-Year Trajectory Projection
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                    Target Discipline: Distributed & Cloud Systems
                  </h3>
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#120D2B] font-bold">
                  4 Potential Paths
                </span>
              </div>

              <div className="space-y-3">
                {TRAJECTORY_ROLES.map((item) => (
                  <div
                    key={item.role}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-slate-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                        <span>{item.role}</span>
                      </div>
                      <div className="text-xs text-slate-500 font-mono flex items-center gap-3">
                        <span>Timeframe: <strong className="text-slate-700">{item.timeframe}</strong></span>
                        <span>•</span>
                        <span>Estimated: <strong className="text-emerald-700">{item.salary}</strong></span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-xs font-mono font-bold text-[#120D2B]">{item.match}</div>
                        <div className="text-[10px] text-slate-400 font-mono">Readiness</div>
                      </div>
                      <div className="w-16 h-2 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#6941F5] to-emerald-500 rounded-full"
                          style={{ width: item.match }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-mono text-slate-500">
                <Link
                  href="/career-path"
                  className="no-underline text-[#120D2B] hover:text-[#1B1535] flex items-center gap-1 font-bold"
                >
                  <span>Launch Career Radar Engine</span>
                  <ArrowRight size={14} />
                </Link>
                <span>Updated with live market data</span>
              </div>
            </div>
          </div>

          {/* RIGHT: 3 EVALUATION PILLARS */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
              <div className="text-xs font-mono font-bold text-[#120D2B] uppercase">
                01 • Market Demand Index
              </div>
              <h4 className="text-base font-bold text-slate-900">
                Live Macro Hiring Trends
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Analyzes open hiring pipelines to show which technologies are accelerating and which are depreciating in demand.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
              <div className="text-xs font-mono font-bold text-[#120D2B] uppercase">
                02 • Skill Gap Hierarchy
              </div>
              <h4 className="text-base font-bold text-slate-900">
                Exact Blocking Deficits
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Isolates the 2 to 4 critical competencies separating you from the next seniority pay band.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
              <div className="text-xs font-mono font-bold text-[#120D2B] uppercase">
                03 • Salary Intelligence
              </div>
              <h4 className="text-base font-bold text-slate-900">
                Geographic Compensation Bands
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Real-world compensation benchmarks calibrated for US remote, European tech hubs, and Indian tier-1 tech centers.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
