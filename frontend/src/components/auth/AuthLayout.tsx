"use client";

import React from "react";
import Link from "next/link";
import { HirevixLogo } from "@/src/components/shared/HirevixLogo";
import {
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  FileCheck2,
  Target,
  Mic,
} from "lucide-react";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen w-full flex bg-white text-[#17143F] font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      {/* ── LEFT: EDITORIAL BRAND & PRODUCT PREVIEW PANEL ── */}
      <aside className="hidden lg:flex lg:w-[46%] xl:w-[44%] flex-col justify-between p-10 xl:p-14 relative overflow-hidden bg-[#FAF8FF] border-r border-[#E9E2FF] shrink-0 text-left">
        {/* Top Brand Identity */}
        <div className="relative z-10">
          <HirevixLogo size="md" showText={true} showBadge={false} href="/" isDark={false} />
        </div>

        {/* Center: Editorial Proposition + Product Preview */}
        <div className="relative z-10 max-w-md space-y-6 my-auto py-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5]" />
            <span>Career Operating Workspace</span>
          </div>

          <h2 className="text-3xl xl:text-[34px] font-bold text-[#17143F] tracking-tight leading-[1.15] m-0">
            Build a career that{" "}
            <span className="text-[#6941F5]">compounds.</span>
          </h2>

          <p className="text-sm text-[#51607A] leading-relaxed m-0">
            One unified workspace connecting deterministic ATS resume diagnostics, role readiness mapping, and structured interview preparation.
          </p>

          {/* Realistic Product Preview Card */}
          <div className="p-5 rounded-[20px] bg-white border border-[#E9E2FF] shadow-sm space-y-3.5">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#F0ECFF]">
              <span className="text-xs font-bold text-[#17143F]">
                Connected Candidate Workflow
              </span>
              <span className="text-[10px] font-mono font-semibold text-[#6941F5] bg-[#FAF8FF] px-2 py-0.5 rounded-full border border-[#E9E2FF]">
                Unified Profile
              </span>
            </div>

            <div className="space-y-2.5">
              {[
                {
                  icon: FileCheck2,
                  title: "28-Point ATS Audit & Resume Studio",
                  desc: "Verify single-column formatting, active verbs, and keyword alignment.",
                },
                {
                  icon: Target,
                  title: "Role Alignment & Skill Roadmaps",
                  desc: "Benchmark your skills against live requisitions and close gaps systematically.",
                },
                {
                  icon: Mic,
                  title: "Structured Interview Practice",
                  desc: "Rehearse behavioral STAR stories and technical architecture defenses.",
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-2.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF]/80"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#17143F]">
                        {item.title}
                      </div>
                      <p className="text-[11px] text-[#51607A] m-0 mt-0.5 leading-snug">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Trust & Privacy Strip */}
        <div className="relative z-10 pt-5 border-t border-[#E9E2FF] flex items-center gap-2 text-xs text-[#51607A]">
          <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0" />
          <span>Encrypted session handling · Your resume data belongs solely to you</span>
        </div>
      </aside>

      {/* ── RIGHT: AUTHENTICATION WORKSPACE ── */}
      <div className="flex-1 flex flex-col justify-between min-h-screen relative overflow-y-auto bg-white">
        {/* Top Bar */}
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
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-6 sm:py-10">
          <div className="w-full max-w-[460px] mx-auto">
            {children}
          </div>
        </main>

        {/* Minimal Footer */}
        <footer className="w-full px-6 sm:px-10 py-5 flex flex-wrap items-center justify-center gap-3 text-[11px] text-[#51607A]">
          <span>© {new Date().getFullYear()} Hirevix</span>
          <span className="opacity-40">·</span>
          <Link href="/privacy" className="hover:text-[#6941F5] transition-colors no-underline text-[#51607A]">
            Privacy Policy
          </Link>
          <span className="opacity-40">·</span>
          <Link href="/terms" className="hover:text-[#6941F5] transition-colors no-underline text-[#51607A]">
            Terms of Service
          </Link>
        </footer>
      </div>
    </div>
  );
}

export default AuthLayout;
