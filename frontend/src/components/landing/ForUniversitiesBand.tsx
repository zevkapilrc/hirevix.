"use client";

import React from "react";
import Link from "next/link";
import { School, ArrowRight, BarChart3, Users, CheckCircle2 } from "lucide-react";

export default function ForUniversitiesBand() {
  return (
    <section className="py-20 sm:py-28 bg-[var(--surface-alt)] border-y border-[var(--hairline)] select-none">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Institutional Value Prop */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--wine-50)] border border-[var(--hairline)] text-xs font-mono text-[var(--wine-800)] font-medium tracking-wide mb-5">
              <School size={16} strokeWidth={1.5} className="text-[var(--wine-600)]" />
              <span>For universities &amp; placement cells</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[var(--text-1)] leading-[1.12] tracking-tight mb-5">
              Empower campus placement cells with{" "}
              <span className="italic font-serif font-normal text-[var(--wine-600)]">cohort-level ATS intelligence.</span>
            </h2>

            <p className="text-base text-[var(--text-2)] leading-relaxed max-w-xl mb-8">
              Enable placement directors and training officers to monitor cohort-wide readiness, automate bulk 28-point resume compliance audits, and close skill gaps before visiting recruiters arrive.
            </p>

            {/* Institutional Capabilities Row */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[var(--hairline)] mb-8">
              <div>
                <span className="font-mono text-2xl sm:text-3xl font-semibold text-[var(--text-1)] block">
                  100%
                </span>
                <span className="text-xs text-[var(--text-3)] font-medium">Cohort audit coverage</span>
              </div>
              <div className="border-l border-[var(--hairline)] pl-4">
                <span className="font-mono text-2xl sm:text-3xl font-semibold text-[var(--text-1)] block">
                  Bulk
                </span>
                <span className="text-xs text-[var(--text-3)] font-medium">PDF batch export</span>
              </div>
              <div className="border-l border-[var(--hairline)] pl-4">
                <span className="font-mono text-2xl sm:text-3xl font-semibold text-[var(--text-1)] block">
                  &lt; 24h
                </span>
                <span className="text-xs text-[var(--text-3)] font-medium">Campus setup</span>
              </div>
            </div>

            {/* CTAs (Apple Pill Buttons) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link href="/organizations" className="no-underline">
                <button
                  type="button"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[var(--wine-600)] hover:bg-[var(--wine-700)] active:bg-[var(--wine-800)] text-white text-sm font-medium transition-all duration-200 shadow-soft cursor-pointer border-none min-h-[44px]"
                >
                  <span>Explore university portal</span>
                  <ArrowRight size={15} strokeWidth={1.5} />
                </button>
              </Link>

              <Link href="/contact" className="no-underline">
                <button
                  type="button"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full border border-[var(--hairline)] bg-[var(--surface)] hover:bg-[var(--surface-alt)] text-[var(--text-1)] text-sm font-medium transition-all duration-200 cursor-pointer shadow-soft min-h-[44px]"
                >
                  Contact placement team
                </button>
              </Link>
            </div>
          </div>

          {/* Right Column: Institutional Cohort Card */}
          <div className="lg:col-span-5 relative">
            {/* Institutional Summary Card in Deep Wine & Apple Style */}
            <div className="rounded-[28px] bg-[var(--surface)] border border-[var(--hairline)] p-6 sm:p-7 shadow-soft text-left text-[var(--text-1)] relative z-10">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--hairline)]">
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-1)] m-0">
                    Campus Placement Dashboard
                  </h3>
                  <p className="text-xs text-[var(--text-3)] mt-0.5 m-0">
                    Batch cohort overview &bull; Verified ATS readiness
                  </p>
                </div>
                <span className="font-mono text-xs font-medium text-[var(--status-success)] bg-[var(--status-success-bg)] px-2.5 py-1 rounded-full border border-[var(--status-success)]/20">
                  Placement ready
                </span>
              </div>

              {/* Progress Rows */}
              <div className="space-y-4 mb-5">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-[var(--text-2)]">Single-column compliance</span>
                    <span className="font-mono font-medium text-[var(--status-success)]">98% Pass</span>
                  </div>
                  <div className="h-2 w-full bg-[var(--hairline)] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--status-success)] rounded-full w-[98%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-[var(--text-2)]">Keyword density to enterprise roles</span>
                    <span className="font-mono font-medium text-[var(--wine-600)]">89% Calibrated</span>
                  </div>
                  <div className="h-2 w-full bg-[var(--hairline)] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--wine-600)] rounded-full w-[89%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-[var(--text-2)]">STAR interview readiness</span>
                    <span className="font-mono font-medium text-[var(--wine-700)]">82% Prepared</span>
                  </div>
                  <div className="h-2 w-full bg-[var(--hairline)] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--wine-500)] rounded-full w-[82%]" />
                  </div>
                </div>
              </div>

              {/* Feature Checklist */}
              <div className="pt-3 border-t border-[var(--hairline)] space-y-2">
                <div className="flex items-center gap-2 text-xs text-[var(--text-1)]">
                  <CheckCircle2 size={15} strokeWidth={1.5} className="text-[var(--status-success)] shrink-0" />
                  <span>Automated batch PDF export for visiting recruiters</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[var(--text-1)]">
                  <CheckCircle2 size={15} strokeWidth={1.5} className="text-[var(--status-success)] shrink-0" />
                  <span>Real-time alerts for candidates below 70 ATS score</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
