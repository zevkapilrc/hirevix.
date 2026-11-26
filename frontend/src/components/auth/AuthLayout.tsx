"use client";

import React from "react";
import Link from "next/link";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";
import {
  ShieldCheck,
  ArrowLeft,
  FileCheck2,
  Compass,
  Mic2,
  Briefcase,
  GraduationCap,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen w-full flex bg-white text-[#17143F] font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      {/* ── LEFT: EDITORIAL BRAND & PRODUCT ECOSYSTEM PREVIEW PANEL (Desktop) ── */}
      <aside className="hidden lg:flex lg:w-[46%] xl:w-[45%] 2xl:w-[42%] flex-col justify-between p-8 xl:p-12 2xl:p-14 relative overflow-hidden bg-[#FAF8FF] border-r border-[#E9E2FF] shrink-0 text-left">
        {/* Subtle Luxury Gradient Overlay */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-radial from-[#6941F5]/[0.04] to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-radial from-[#8B5CF6]/[0.03] to-transparent rounded-full blur-2xl pointer-events-none" />

        {/* Top Brand Identity */}
        <div className="relative z-10">
          <HirevixLogo size="md" showText={true} showBadge={false} href="/" isDark={false} />
        </div>

        {/* Center: Editorial Proposition + Product Ecosystem Preview */}
        <div className="relative z-10 max-w-[480px] space-y-6 my-auto py-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#6941F5]" />
            <span>AI Career Operating System</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl xl:text-[34px] 2xl:text-[36px] font-bold text-[#17143F] tracking-tight leading-[1.15] m-0 font-satoshi">
              Your Next Chapter Starts Here.
            </h1>
            <p className="text-sm xl:text-base text-[#51607A] leading-relaxed m-0 font-sans">
              Build your profile, develop your skills and move towards your career goals with one connected platform.
            </p>
          </div>

          {/* Product Ecosystem Card: Five Connected Modules */}
          <div className="p-5 rounded-[22px] bg-white border border-[#E9E2FF] shadow-xs space-y-3.5">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#F0ECFF]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                <span className="text-xs font-bold text-[#17143F] tracking-wide uppercase font-mono">
                  Connected Intelligence
                </span>
              </div>
              <span className="text-[11px] font-mono font-semibold text-[#6941F5] bg-[#FAF8FF] px-2.5 py-0.5 rounded-full border border-[#E9E2FF]">
                5 Integrated Pillars
              </span>
            </div>

            <div className="space-y-2">
              {[
                {
                  icon: FileCheck2,
                  title: "Resume Intelligence",
                  metric: "28-Point Audit",
                  desc: "Deterministic ATS parsing, format checks, and keyword optimization.",
                  badge: "ATS 89%",
                  color: "text-[#6941F5]",
                },
                {
                  icon: Compass,
                  title: "Career Development",
                  metric: "Adaptive Path",
                  desc: "Dynamic milestone roadmaps calibrated against market benchmarks.",
                  badge: "Level 4",
                  color: "text-[#2563EB]",
                },
                {
                  icon: Mic2,
                  title: "Interview Preparation",
                  metric: "AI Mock Studio",
                  desc: "Behavioral STAR rehearsal and real-time defense evaluation.",
                  badge: "STAR Defense",
                  color: "text-[#059669]",
                },
                {
                  icon: Briefcase,
                  title: "Job Opportunities",
                  metric: "Live Telemetry",
                  desc: "Curated role recommendations aligned with your verified competencies.",
                  badge: "92% Fit",
                  color: "text-[#D97706]",
                },
                {
                  icon: GraduationCap,
                  title: "Learning Progress",
                  metric: "Skill Mastery",
                  desc: "Curated courses, real-world portfolio projects, and skill validation.",
                  badge: "14 Verified",
                  color: "text-[#7C3AED]",
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF8FF] hover:bg-[#F5F1FF] border border-[#E9E2FF]/70 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-white border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
                        <Icon className="w-4 h-4 text-[#6941F5]" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#17143F] truncate">
                          {item.title}
                        </div>
                        <p className="text-[11px] text-[#51607A] m-0 truncate leading-tight">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-medium text-[#6941F5] bg-white px-2 py-0.5 rounded-md border border-[#E9E2FF] shrink-0 ml-2">
                      {item.badge}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Bottom Real-Time Metric Strip */}
            <div className="pt-2 flex items-center justify-between text-[11px] text-[#51607A] border-t border-[#F0ECFF]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                Zero Mock Data in Production
              </span>
              <span className="font-mono text-[#6941F5] font-semibold">100% User-Owned Data</span>
            </div>
          </div>
        </div>

        {/* Bottom Trust & Privacy Strip */}
        <div className="relative z-10 pt-4 border-t border-[#E9E2FF] flex items-center gap-2.5 text-xs text-[#51607A]">
          <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0" />
          <span>AES-256 encrypted sessions · Never shares candidate data without explicit consent</span>
        </div>
      </aside>

      {/* ── RIGHT: AUTHENTICATION WORKSPACE ── */}
      <div className="flex-1 flex flex-col justify-between min-h-screen relative overflow-y-auto bg-white">
        {/* Top Header */}
        <header className="w-full px-6 sm:px-10 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="lg:hidden">
              <HirevixLogo size="md" showText={true} showBadge={false} href="/" isDark={false} />
            </div>
            <Link
              href="/"
              className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold text-[#51607A] hover:text-[#6941F5] transition-colors no-underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to home</span>
            </Link>
          </div>
        </header>

        {/* Main Centered Form Slot */}
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
          <div className="w-full max-w-[440px] mx-auto">
            {children}
          </div>
        </main>

        {/* Minimal Footer */}
        <footer className="w-full px-6 sm:px-10 py-5 flex flex-wrap items-center justify-center gap-3 text-xs text-[#51607A]">
          <span>© {new Date().getFullYear()} Hyrevix</span>
          <span className="opacity-40">·</span>
          <Link href="/privacy" className="hover:text-[#6941F5] transition-colors no-underline text-[#51607A]">
            Privacy Policy
          </Link>
          <span className="opacity-40">·</span>
          <Link href="/terms" className="hover:text-[#6941F5] transition-colors no-underline text-[#51607A]">
            Terms of Service
          </Link>
          <span className="opacity-40">·</span>
          <Link href="/contact" className="hover:text-[#6941F5] transition-colors no-underline text-[#51607A]">
            Contact Support
          </Link>
        </footer>
      </div>
    </div>
  );
}

export default AuthLayout;
