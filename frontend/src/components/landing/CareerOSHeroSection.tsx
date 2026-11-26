"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Star,
  Sparkles,
  Upload,
  BarChart3,
  Target,
  Mic,
  Shield,
} from "lucide-react";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

const HERO_STATS = [
  { label: "Resumes Analyzed", value: "2M+", icon: FileText },
  { label: "ATS Score Boost", value: "47%", icon: BarChart3 },
  { label: "User Rating", value: "4.9", icon: Star },
];

const TRUST_BADGES = [
  "AI-Powered Analysis",
  "ATS-Optimized Templates",
  "Free to Start",
];

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target]);
  return <>{count}{suffix}</>;
}

export default function CareerOSHeroSection() {
  return (
    <section className="relative pt-20 pb-24 lg:pt-28 lg:pb-36 overflow-hidden bg-[#FAFAF8]">
      {/* Calibrated 18% Black Trellis Architectural Pattern Overlay */}
      <HeroPatternOverlay opacity={0.18} />

      {/* Ambient gradient mesh background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#6941F5]/5 via-[#6366F1]/5 to-transparent blur-[80px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#6941F5]/5 via-[#E6ECF7]/30 to-transparent blur-[60px]" />
        <div className="absolute top-[40%] left-[30%] w-[300px] h-[300px] rounded-full bg-[#6941F5]/3 blur-[100px]" />
      </div>

      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #51607A 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Trust Pill */}
        <div className="flex items-center justify-center mb-8">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F4F7FC] border border-[#E6ECF7] text-[#17143F] text-sm font-medium shadow-xs">
            <Sparkles size={14} className="text-[#17143F]" />
            <span>AI-Powered Career Intelligence Platform</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </div>

        {/* Main Content */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          {/* Hero Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-extrabold tracking-[-0.035em] leading-[1.05] text-[#181818]">
            Build a Resume{" "}
            <span className="text-[#17143F] underline decoration-[#E6ECF7] decoration-wavy decoration-from-font">
              That Gets You Hired
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-[#5F5F5F] leading-relaxed max-w-2xl mx-auto font-normal">
            Upload your resume and get instant AI analysis, ATS optimization, and
            professional templates. Trusted by 2 million+ professionals worldwide.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
            <Link
              href="/resume-ai"
              className="px-8 py-4 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white text-base font-semibold transition-all inline-flex items-center justify-center gap-2.5 shadow-[0_4px_16px_rgba(45, 7, 21,0.25)] hover:shadow-[0_8px_24px_rgba(45, 7, 21,0.32)] active:scale-[0.98] no-underline group cursor-pointer"
            >
              <Upload size={18} />
              <span>Analyze My Resume Free</span>
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              href="/templates"
              className="px-7 py-4 rounded-xl bg-white hover:bg-[#F7F7F5] text-[#181818] text-base font-semibold border border-[#E6E4E0] hover:border-[#D5D2CC] transition-all inline-flex items-center justify-center gap-2 no-underline shadow-xs cursor-pointer"
            >
              <FileText size={17} className="text-[#858585]" />
              <span>Browse Templates</span>
            </Link>
          </div>

          {/* Trust Text */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-sm text-[#858585]">
            {TRUST_BADGES.map((badge) => (
              <div key={badge} className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-[#16A34A]" />
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Product Visual - Floating Resume Card */}
        <div className="mt-16 relative max-w-3xl mx-auto">
          {/* Main Resume Card */}
          <div className="relative bg-white rounded-2xl border border-[#E6E4E0] shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08)] p-6 sm:p-8">
            {/* Window Chrome */}
            <div className="flex items-center gap-2 pb-4 border-b border-[#F1F1EE] mb-6">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <div className="flex-1 text-center">
                <span className="text-xs text-[#858585] font-medium">Resume Analysis - Hyrevix AI</span>
              </div>
            </div>

            {/* Analysis Preview Content */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Left: Score */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-2xl bg-[#6941F5] flex items-center justify-center text-white font-bold text-2xl shadow-md shadow-[#6941F5]/10/25">
                    92
                  </div>
                  <div>
                    <div className="text-lg font-bold text-[#181818]">ATS Score</div>
                    <div className="text-sm text-[#16A34A] font-medium flex items-center gap-1">
                      <CheckCircle2 size={13} />
                      Verified Elite
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {[
                    { label: "Content Quality", value: 95, color: "bg-[#16A34A]" },
                    { label: "Keywords Match", value: 88, color: "bg-[#6941F5]" },
                    { label: "Formatting", value: 92, color: "bg-[#6941F5]" },
                    { label: "Impact Score", value: 85, color: "bg-[#6366F1]" },
                  ].map((item) => (
                    <div key={item.label} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#5F5F5F] font-medium">{item.label}</span>
                        <span className="text-[#181818] font-semibold">{item.value}%</span>
                      </div>
                      <div className="h-1.5 bg-[#F1F1EE] rounded-full overflow-hidden">
                        <div
                          className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                          style={{ width: `${item.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Insights */}
              <div className="space-y-3">
                <div className="text-xs font-semibold text-[#858585] uppercase tracking-wider">
                  AI Insights
                </div>
                {[
                  { icon: Target, label: "Strong action verbs detected", status: "pass" },
                  { icon: Shield, label: "ATS-compatible formatting", status: "pass" },
                  { icon: BarChart3, label: "Quantified achievements found", status: "pass" },
                  { icon: Mic, label: "Interview readiness: High", status: "pass" },
                ].map((insight, idx) => {
                  const Icon = insight.icon;
                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-[#FAFAF8] border border-[#E6E4E0]"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#16A34A] flex items-center justify-center shrink-0">
                        <Icon size={15} />
                      </div>
                      <span className="text-sm text-[#5F5F5F] font-medium">{insight.label}</span>
                      <CheckCircle2 size={14} className="text-[#16A34A] ml-auto shrink-0" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Floating Badge - Score */}
          <div className="absolute -top-4 -right-4 sm:-right-8 bg-white rounded-xl border border-[#E6E4E0] shadow-md px-4 py-3 flex items-center gap-2.5 animate-[float_6s_ease-in-out_infinite]">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-[#16A34A] border border-emerald-100 flex items-center justify-center">
              <BarChart3 size={16} />
            </div>
            <div>
              <div className="text-xs text-[#858585] font-medium">ATS Improvement</div>
              <div className="text-base font-bold text-[#16A34A]">+47%</div>
            </div>
          </div>

          {/* Floating Badge - AI */}
          <div className="absolute -bottom-3 -left-4 sm:-left-8 bg-white rounded-xl border border-[#E6E4E0] shadow-md px-4 py-3 flex items-center gap-2.5 animate-[float_7s_ease-in-out_infinite_0.5s]">
            <div className="w-9 h-9 rounded-lg bg-indigo-50 text-[#6366F1] border border-indigo-100 flex items-center justify-center">
              <Sparkles size={16} />
            </div>
            <div>
              <div className="text-xs text-[#858585] font-medium">AI Suggestions</div>
              <div className="text-base font-bold text-[#6366F1]">12 Ready</div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
          {HERO_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="text-center space-y-1.5">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 text-slate-400 mx-auto">
                  <Icon size={18} />
                </div>
                <div className="text-2xl font-extrabold text-slate-900 tracking-tight">{stat.value}</div>
                <div className="text-sm text-slate-400 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
