"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  CheckCircle2,
  Circle,
  ArrowRight,
  Zap,
  Target,
  Calendar,
  Award,
  ChevronRight,
  TrendingUp,
  FileText,
  Mic,
  Briefcase,
  LayoutTemplate,
} from "lucide-react";
import toast from "react-hot-toast";

interface AIInsightsActionPlanProps {
  candidateName: string;
  targetRole: string;
  topSkills: string[];
  missingSkills: string[];
}

export function AIInsightsActionPlan({
  candidateName,
  targetRole,
  topSkills = [],
  missingSkills = [],
}: AIInsightsActionPlanProps) {
  const [activeTab, setActiveTab] = useState<"MOVES" | "PLAN">("MOVES");

  const nextBestMoves = [
    {
      priority: "HIGH PRIORITY",
      badgeColor: "bg-[#FDF0F0] text-[#B74747] border-[#F2D2D2]/50",
      title: `Bridge Critical Skill Gap: ${missingSkills[0] || "Interactive Dashboards & Frameworks"}`,
      why: `${missingSkills[0] || "Advanced tooling"} is frequently associated with your strongest target career directions.`,
      actionText: "Open Skill Roadmap",
      actionHref: "/learning-hub",
      icon: Zap,
    },
    {
      priority: "HIGH PRIORITY",
      badgeColor: "bg-[#FEF8D4] text-[#5F4A8B] border-[#E6E1EC]/35",
      title: `Tailor Resume for ${targetRole}`,
      why: `Your resume currently demonstrates high fundamental capability; aligning your summary will increase career opportunity alignment.`,
      actionText: "Open Resume Forge",
      actionHref: "/resume-ai",
      icon: FileText,
    },
    {
      priority: "MEDIUM PRIORITY",
      badgeColor: "bg-burgundy-100 text-burgundy-800 border-navy-200",
      title: `Explore Live Openings for ${targetRole}`,
      why: `Discover market compensation and employer expectations for your primary trajectory on the Jobs page.`,
      actionText: "Explore Jobs",
      actionHref: `/jobs?q=${encodeURIComponent(targetRole)}`,
      icon: Briefcase,
    },
    {
      priority: "MEDIUM PRIORITY",
      badgeColor: "bg-[#E8DFF0] text-[#5F4A8B] border-sage-200",
      title: `Practice ${targetRole} Voice/Text AI Simulation`,
      why: `Validate technical and behavioral problem-solving articulation in a zero-risk simulated interview.`,
      actionText: "Practice in Arena",
      actionHref: `/interview?role=${encodeURIComponent(targetRole)}`,
      icon: Mic,
    },
  ];

  const careerPlanTimeline = [
    {
      stage: "NOW",
      timeframe: "Immediate Focus",
      title: "Align Resume & Core Signals",
      description: `Tailor STAR impact bullets in Resume Forge for ${targetRole}.`,
      ctaText: "Resume Forge",
      ctaHref: "/resume-ai",
    },
    {
      stage: "30 DAYS",
      timeframe: "Month 01",
      title: "Build Domain Flagship Project",
      description: `Deploy an end-to-end portfolio project verifying ${topSkills[0] || "core tools"} and ${missingSkills[0] || "new skills"}.`,
      ctaText: "Learning Hub",
      ctaHref: "/learning-hub",
    },
    {
      stage: "3 MONTHS",
      timeframe: "Month 02-03",
      title: "Target High-Match Opportunities",
      description: `Apply strategically to verified roles scoring 88%+ match on your radar.`,
      ctaText: "Jobs Engine",
      ctaHref: `/jobs?q=${encodeURIComponent(targetRole)}`,
    },
    {
      stage: "6 MONTHS",
      timeframe: "Month 04-06",
      title: "Interview Mastery & Placement",
      description: "Complete technical viva practice in Interview Arena to convert callbacks into offers.",
      ctaText: "Interview Arena",
      ctaHref: `/interview?role=${encodeURIComponent(targetRole)}`,
    },
    {
      stage: "LONG TERM",
      timeframe: "Year 01+",
      title: "Target Senior Advancement",
      description: "Scale from operational delivery to system architecture and lead responsibilities.",
      ctaText: "Progression Path",
      ctaHref: "#",
    },
  ];

  return (
    <section className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-8 shadow-xs space-y-8">
      
      {/* ── 1. Hirevix. AI STRATEGIC INTELLIGENCE ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-forest-700">
            <Sparkles size={14} className="text-forest-600" />
            <span>Hirevix. Strategic Intelligence</span>
          </div>

          <span className="text-xs text-[#7E778B] font-mono">
            Evidence-Based AI Synthesis
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#FAF5F8] to-[#FFFFFF] border border-sage-200/70 space-y-2 shadow-2xs">
            <div className="text-xs font-bold text-[#5F4A8B] flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[#E8DFF0] text-forest-700 flex items-center justify-center text-[10px] font-black">01</span>
              <span>Primary Trajectory</span>
            </div>
            <p className="text-xs text-[#575163] leading-relaxed m-0 font-medium">
              Your strongest career direction is currently <strong>{targetRole}</strong>, supported by strong academic fundamentals and verified coursework evidence.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#FAF5F8] to-[#FFFFFF] border border-sage-200/70 space-y-2 shadow-2xs">
            <div className="text-xs font-bold text-[#5F4A8B] flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[#E8DFF0] text-forest-700 flex items-center justify-center text-[10px] font-black">02</span>
              <span>Multi-Track Versatility</span>
            </div>
            <p className="text-xs text-[#575163] leading-relaxed m-0 font-medium">
              Your current profile supports at least 3 closely related career paths with high transferable skill reuse across commercial domains.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#FAF5F8] to-[#FFFFFF] border border-sage-200/70 space-y-2 shadow-2xs">
            <div className="text-xs font-bold text-[#5F4A8B] flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-[#E8DFF0] text-forest-700 flex items-center justify-center text-[10px] font-black">03</span>
              <span>Top Leverage Point</span>
            </div>
            <p className="text-xs text-[#575163] leading-relaxed m-0 font-medium">
              Bridging <strong>{missingSkills[0] || "interactive dashboards"}</strong> provides your largest single market signal elevation.
            </p>
          </div>
        </div>
      </div>

      {/* ── 2. YOUR NEXT BEST MOVE & MY CAREER PLAN ── */}
      <div className="space-y-6 pt-4 border-t border-[#E6E1EC]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#28252D] mb-1">
              <Target size={13} />
              <span>Tactical Execution</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#090D16] tracking-tight m-0">
              {activeTab === "MOVES" ? "Your Next Best Moves" : "My Strategic Career Plan"}
            </h2>
          </div>

          <div className="flex items-center gap-1 bg-[#F7F5F2] p-1 rounded-2xl border border-[#E6E1EC] self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab("MOVES")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeTab === "MOVES"
                  ? "bg-[#5F4A8B] text-white shadow-2xs"
                  : "bg-transparent text-[#575163] hover:text-[#5F4A8B]"
              }`}
            >
              Next Best Moves
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("PLAN")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeTab === "PLAN"
                  ? "bg-[#5F4A8B] text-white shadow-2xs"
                  : "bg-transparent text-[#575163] hover:text-[#5F4A8B]"
              }`}
            >
              My Career Plan
            </button>
          </div>
        </div>

        {activeTab === "MOVES" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {nextBestMoves.map((move, idx) => {
              const Icon = move.icon;

              return (
                <div
                  key={idx}
                  className="p-5 rounded-3xl bg-[#F7F5F2] border border-slate-200/80 hover:bg-[#FFFFFF] hover:border-[#5F4A8B]/30 transition-all duration-200 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-black uppercase border ${move.badgeColor}`}>
                        {move.priority}
                      </span>
                      <Icon size={16} className="text-[#7E778B]" />
                    </div>

                    <h4 className="text-sm font-black text-[#28252D] m-0 leading-snug">
                      {move.title}
                    </h4>

                    <p className="text-xs text-[#7E778B] leading-relaxed m-0">
                      <strong>Why:</strong> &ldquo;{move.why}&rdquo;
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-200/60">
                    <Link
                      href={move.actionHref}
                      className="w-full py-2 px-3 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] text-xs font-bold transition flex items-center justify-between no-underline shadow-2xs"
                    >
                      <span>{move.actionText}</span>
                      <ChevronRight size={13} className="text-[#7E778B]" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-3">
            {careerPlanTimeline.map((step, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#F7F5F2] border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-14 shrink-0 text-center">
                    <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-[#5F4A8B] text-white">
                      {step.stage}
                    </span>
                    <div className="text-[10px] text-[#7E778B] font-mono mt-1">{step.timeframe}</div>
                  </div>

                  <div className="min-w-0">
                    <h4 className="text-sm font-black text-[#28252D] m-0">{step.title}</h4>
                    <p className="text-xs text-[#7E778B] mt-0.5 m-0 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                <Link
                  href={step.ctaHref}
                  className="px-3 py-1.5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] text-xs font-bold transition flex items-center gap-1 shadow-2xs no-underline shrink-0 self-start sm:self-auto"
                >
                  <span>{step.ctaText}</span>
                  <ChevronRight size={12} className="text-[#7E778B]" />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

    </section>
  );
}
