"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Sparkles,
  TrendingUp,
  Target,
  Award,
  Zap,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Activity,
  Layers,
  ShieldCheck,
  User,
  GraduationCap,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { HeroMesh } from "@/src/components/backgrounds/HeroMesh";

interface CareerOpportunityScoreBreakdown {
  careerFit: number;
  skillStrength: number;
  experience: number;
  marketDemand: number;
  profileCompleteness: number;
}

interface CareerRadarHeroProps {
  candidateName: string;
  targetRole: string;
  domainStream: string;
  careerLevel: string;
  opportunityScore: number;
  careerReadiness: number;
  profileStrength: number;
  marketPositionText: string;
  breakdown: CareerOpportunityScoreBreakdown;
  onExploreClick?: () => void;
  onUpdateGoalsClick?: () => void;
}

export function CareerRadarHero({
  candidateName,
  targetRole,
  domainStream,
  careerLevel,
  opportunityScore = 84,
  careerReadiness = 82,
  profileStrength = 88,
  marketPositionText = "Strong",
  breakdown = {
    careerFit: 91,
    skillStrength: 79,
    experience: 72,
    marketDemand: 88,
    profileCompleteness: 94,
  },
  onExploreClick,
  onUpdateGoalsClick,
}: CareerRadarHeroProps) {
  const [showBreakdown, setShowBreakdown] = useState(false);

  return (
    <HeroMesh
      variant="hero"
      showBottomTransition={false}
      className="relative pt-8 pb-12 px-4 sm:px-6 lg:px-8 border-b border-slate-200 overflow-hidden"
    >
      <div className="max-w-[1680px] w-full mx-auto relative z-10 space-y-8">
        
        {/* Eyebrow, Main Headline & CTAs */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-50 border border-slate-200 text-[#17143F] text-xs font-mono shadow-xs">
              <Compass size={13} className="text-[#17143F]" />
              <span>Career Path</span>
              <span className="text-slate-300">•</span>
              <span className="text-[#17143F] font-semibold">{domainStream}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight leading-[1.15] m-0">
              See where your career can go. <span className="italic font-serif font-medium text-[#17143F]">Own your trajectory.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#6B6585] leading-relaxed max-w-2xl m-0">
              Understand the skills and steps between where you are and where you want to be.
            </p>
          </div>

          {/* Primary & Secondary Hero CTAs */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onExploreClick}
              className="px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] active:bg-[#0B1D33] text-white text-xs font-semibold transition-all duration-200 flex items-center gap-2 shadow-xs border-none cursor-pointer active:scale-[0.98]"
            >
              <Compass size={14} className="text-white" />
              <span>Explore Path</span>
            </button>

            <button
              type="button"
              onClick={onUpdateGoalsClick}
              className="px-4 py-2.5 rounded-xl bg-[#FFFFFF] hover:bg-navy-50 border border-slate-200 text-navy-900 text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 cursor-pointer shadow-2xs active:scale-[0.98]"
            >
              <Target size={14} className="text-[#17143F]" />
              <span>Set Career Goal</span>
            </button>
          </div>
        </div>

        {/* ── 2 PANELS: PERSONAL CAREER POSITION & CAREER OPPORTUNITY SCORE ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Panel: Your Career Position (7 Cols) */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-[#FFFFFF] border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-[#17143F]" />
                <h3 className="text-sm font-bold text-navy-900 m-0">
                  Career Progress
                </h3>
              </div>
              <span className="text-xs font-bold text-[#246342] bg-[#E8F3EA] px-2.5 py-0.5 rounded-md border border-[#246342]/20">
                {marketPositionText}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              <div className="p-3 bg-[#FFFFFF] rounded-xl border border-slate-200 space-y-1">
                <div className="text-[10px] font-medium text-[#6B6585]">Current role</div>
                <div className="text-sm font-bold text-navy-900 truncate">{domainStream}</div>
                <div className="text-[10px] text-[#6B6585]">Verified background</div>
              </div>

              <div className="p-3 bg-[#FFFFFF] rounded-xl border border-slate-200 space-y-1">
                <div className="text-[10px] font-medium text-[#6B6585]">Experience level</div>
                <div className="text-sm font-bold text-navy-900 truncate">{careerLevel}</div>
                <div className="text-[10px] text-[#6B6585]">Based on profile</div>
              </div>

              <div className="p-3 bg-[#FFFFFF] rounded-xl border border-slate-200 space-y-1 col-span-2 sm:col-span-1">
                <div className="text-[10px] font-medium text-[#6B6585]">Target role</div>
                <div className="text-sm font-bold text-[#17143F] truncate">{targetRole}</div>
                <div className="text-[10px] text-[#6B6585]">Primary goal</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5 pt-1">
              <div className="p-3.5 bg-[#FFFFFF] rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-medium text-[#6B6585]">Career readiness</div>
                  <div className="text-xl font-extrabold text-navy-900">{careerReadiness} / 100</div>
                </div>
                <Activity size={20} className="text-[#246342]" />
              </div>

              <div className="p-3.5 bg-[#FFFFFF] rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-medium text-[#6B6585]">Profile strength</div>
                  <div className="text-xl font-extrabold text-[#17143F]">{profileStrength} / 100</div>
                </div>
                <Award size={20} className="text-[#17143F]" />
              </div>
            </div>
          </div>

          {/* Right Panel: Career Opportunity Score (5 Cols) */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-[#FFFFFF] border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <span className="text-[10px] font-bold text-[#17143F] uppercase tracking-wider">
                  Overview
                </span>
                <h3 className="text-sm font-bold text-navy-900 m-0">
                  Career Readiness
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowBreakdown(!showBreakdown)}
                className="text-xs text-[#17143F] font-bold flex items-center gap-1 hover:underline cursor-pointer border-none bg-transparent p-0 transition-colors"
              >
                <span>{showBreakdown ? "Hide" : "Details"}</span>
                {showBreakdown ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              </button>
            </div>

            <div>
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-extrabold text-navy-900 tracking-tight">
                  {opportunityScore}
                </span>
                <span className="text-sm font-bold text-[#6B6585]">/ 100</span>
              </div>
              <div className="h-[2px] w-16 bg-[#6941F5] mt-2 mb-3" />
              <p className="text-xs text-[#6B6585] leading-tight m-0">
                How well your current profile aligns with your target role.
              </p>
            </div>

            <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden border border-[#D9CDD6] p-[1px]">
              <div
                className="h-full bg-[#6941F5] rounded-full transition-all duration-700"
                style={{ width: `${Math.min(opportunityScore, 100)}%` }}
              />
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 text-center text-xs pt-2 border-t border-slate-200">
              <div className="p-2 rounded-xl bg-[#FFFFFF] border border-slate-200">
                <div className="text-[9px] text-[#6B6585] font-medium">Fit</div>
                <div className="font-bold text-navy-900 text-sm">{breakdown.careerFit}</div>
              </div>
              <div className="p-2 rounded-xl bg-[#FFFFFF] border border-slate-200">
                <div className="text-[9px] text-[#6B6585] font-medium">Skills</div>
                <div className="font-bold text-navy-900 text-sm">{breakdown.skillStrength}</div>
              </div>
              <div className="p-2 rounded-xl bg-[#FFFFFF] border border-slate-200">
                <div className="text-[9px] text-[#6B6585] font-medium">Experience</div>
                <div className="font-bold text-navy-900 text-sm">{breakdown.experience}</div>
              </div>
              <div className="p-2 rounded-xl bg-[#FFFFFF] border border-slate-200">
                <div className="text-[9px] text-[#6B6585] font-medium">Market</div>
                <div className="font-bold text-navy-900 text-sm">{breakdown.marketDemand}</div>
              </div>
              <div className="p-2 rounded-xl bg-[#FFFFFF] border border-slate-200 col-span-3 sm:col-span-1">
                <div className="text-[9px] text-[#6B6585] font-medium">Profile</div>
                <div className="font-bold text-navy-900 text-sm">{breakdown.profileCompleteness}</div>
              </div>
            </div>
          </div>

        </div>

        {/* Expandable Diagnostics Matrix */}
        <AnimatePresence>
          {showBreakdown && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="p-5 rounded-2xl bg-[#FFFFFF] border border-slate-200 shadow-md space-y-3"
            >
              <div className="text-xs font-bold text-[#17143F]">
                Why this matters
              </div>
              <p className="text-xs text-[#6B6585] leading-relaxed m-0">
                Career readiness evaluates your overall progress, transferable skill strength, experience alignment, and current market hiring demand for your target role.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </HeroMesh>
  );
}

