"use client";

import React from "react";
import Link from "next/link";
import { School, Building2, ArrowRight, ShieldCheck, CheckCircle2, Users, FileCheck2, BarChart3 } from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";

export default function OrganizationsHubPage() {
  return (
    <div className="min-h-screen bg-white text-[#172B45] font-sans selection:bg-[#FAF8FF] selection:text-[#6941F5]">
      <MarketingNavbar />

      <main id="main-content" className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-10 pb-24 text-left">
        <section className="relative isolate overflow-hidden rounded-[28px] bg-white border border-[#E9E2FF] p-6 sm:p-10 shadow-xs mb-12">
          <HomeHeroBackdrop />
          <div className="relative z-10">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F6F9] border border-[#CFD7E2] text-[11px] font-mono font-medium text-[#17143F] mb-4">
              <span>INSTITUTIONAL &amp; CAMPUS SOLUTIONS</span>
            </div>

            {/* Header */}
            <div>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-[#172B45] tracking-tight leading-[1.08] max-w-3xl">
                Cohort intelligence for <span className="italic font-serif text-[#17143F]">campuses and recruiters.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#536174] mt-4 max-w-2xl leading-relaxed">
                Equip student batches with deterministic ATS pass rates before day-1 placement drives, and help talent acquisition teams verify candidate claims with zero resume fluff.
              </p>
            </div>
          </div>
        </section>

        {/* ── Asymmetric 7/5 Grid for Institutional Tracks ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* Universities & T&P Cells (7 cols) */}
          <div className="lg:col-span-7 bg-[#F4F6F9] rounded-2xl border border-[#CFD7E2] p-8 sm:p-10 flex flex-col justify-between shadow-xs corner-ticks">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E5EAF1] text-[#17143F] flex items-center justify-center shadow-xs">
                  <School className="w-5 h-5 stroke-[1.75]" />
                </div>
                <span className="text-[11px] font-mono uppercase text-[#17143F] font-semibold tracking-wider">
                  COLLEGES & UNIVERSITIES
                </span>
              </div>

              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#172B45] mb-3">
                Training & Placement Cell (T&P) Cohort Suite
              </h2>
              <p className="text-xs sm:text-sm text-[#536174] leading-relaxed mb-6">
                Most students don&apos;t fail campus placements on technical ability; their resumes fail corporate ATS screeners (TCS iON, Superset, Workday) before a human recruiter reads them. Hyrevix gives placement directors total cohort visibility.
              </p>

              {/* Realistic Feature Matrix */}
              <div className="space-y-3 pt-4 border-t border-[#E5EAF1] mb-6 text-xs text-[#172B45]">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#18794E] shrink-0 mt-0.5" />
                  <span><strong>Batch-wide ATS Readiness Audit:</strong> Upload 500+ student resumes; receive department-wise pass/fail rates in minutes.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#18794E] shrink-0 mt-0.5" />
                  <span><strong>Target Company Cutoff Matrices:</strong> Real CGPA & skill filter simulations for Tier-1 product vs. Day-1 mass recruiters.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#18794E] shrink-0 mt-0.5" />
                  <span><strong>Student Remediation Dashboards:</strong> Direct 1-click fixes for unparseable multi-column formatting and metric deficits.</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5EAF1] flex flex-col sm:flex-row items-center justify-between gap-4">
              <Link
                href="/organizations/universities"
                className="btn-crafted w-full sm:w-auto px-6 py-3 bg-[#6941F5] hover:bg-[#1B1535] active:bg-[#0B1D33] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-xs"
              >
                <span>Request Campus Pilot</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <span className="text-[11px] font-mono text-[#758196]">Cohort pricing from ₹2,499/batch</span>
            </div>
          </div>

          {/* Enterprise & Hiring Teams (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E5EAF1] p-8 flex flex-col justify-between shadow-xs corner-ticks">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#F4F6F9] border border-[#E5EAF1] text-[#17143F] flex items-center justify-center shadow-xs">
                  <Building2 className="w-5 h-5 stroke-[1.75]" />
                </div>
                <span className="text-[11px] font-mono uppercase text-[#758196] font-semibold tracking-wider">
                  EARLY-CAREER TALENT
                </span>
              </div>

              <h2 className="font-display font-bold text-2xl text-[#172B45] mb-3">
                Enterprise Talent Acquisition
              </h2>
              <p className="text-xs text-[#536174] leading-relaxed mb-6">
                Stop reviewing inflated resumes with fabricated stats. Filter inbound entry-level engineering pools with verified STAR metrics and direct project citations.
              </p>

              <div className="space-y-3 pt-4 border-t border-[#E5EAF1] mb-6 text-xs text-[#536174]">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#18794E] shrink-0 mt-0.5" />
                  <span>Deterministic 28-point qualification scoring</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#18794E] shrink-0 mt-0.5" />
                  <span>Instant job description semantic alignment</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#18794E] shrink-0 mt-0.5" />
                  <span>Candidate-owned data & zero recruiter cold-spam</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5EAF1]">
              <Link
                href="/organizations/enterprises"
                className="w-full py-3 px-4 rounded-xl border border-[#E5EAF1] hover:border-[#6941F5] hover:bg-[#F4F6F9] text-[#172B45] text-xs font-semibold flex items-center justify-center gap-2 transition-all"
              >
                <span>Enterprise Inquiries</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* ── Campus Placement Telemetry Simulation ── */}
        <div className="p-8 rounded-2xl bg-white border border-[#E5EAF1] shadow-xs w-full">
          <div className="flex items-center justify-between border-b border-[#E5EAF1] pb-4 mb-6">
            <div>
              <span className="text-[11px] font-mono uppercase text-[#758196] tracking-wider block">
                SAMPLE INSTITUTIONAL DASHBOARD
              </span>
              <h3 className="font-display font-bold text-xl text-[#172B45]">
                Anna University · CSE & IT 2026 Graduating Batch
              </h3>
            </div>
            <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded bg-[#F4F6F9] text-[#18794E] border border-[#CFD7E2]">
              540 Students Audited
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-[#F4F6F9] border border-[#CFD7E2]">
              <span className="font-mono text-[10px] text-[#758196] block uppercase">ATS First-Pass Rate</span>
              <span className="font-display font-semibold text-3xl text-[#172B45] mt-1 block">84.2%</span>
              <span className="text-[11px] text-[#18794E] font-mono mt-0.5 block">↑ 31% after single-column fix</span>
            </div>

            <div className="p-4 rounded-xl bg-[#F4F6F9] border border-[#CFD7E2]">
              <span className="font-mono text-[10px] text-[#758196] block uppercase">Commonest Deficit</span>
              <span className="font-medium text-sm text-[#17143F] mt-1 block">Multi-column table layout</span>
              <span className="text-[11px] text-[#758196] font-mono mt-0.5 block">142 resumes impacted</span>
            </div>

            <div className="p-4 rounded-xl bg-[#F4F6F9] border border-[#CFD7E2]">
              <span className="font-mono text-[10px] text-[#758196] block uppercase">Day-1 Readiness</span>
              <span className="font-display font-semibold text-3xl text-[#18794E] mt-1 block">412 / 540</span>
              <span className="text-[11px] text-[#758196] font-mono mt-0.5 block">Cleared tier-1 ATS thresholds</span>
            </div>
          </div>
        </div>
      </main>

      <HirevixFooter />
    </div>
  );
}
