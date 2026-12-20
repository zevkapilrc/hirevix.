"use client";

import React from "react";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

export default function PricingTeaserSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-[#E6E1EC]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] text-xs font-semibold">
            <span>Transparent Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#28252D]">
            Start free. Upgrade when you&apos;re ready to interview.
          </h2>
          <p className="text-base text-[#7E778B] leading-relaxed">
            Audit your resume with our full 28-point engine at zero cost. Upgrade to Pro for unconstrained rewrites and recruiter interview simulations.
          </p>
        </div>

        {/* 2-Tier Comparison Grid */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Starter (Free) Card */}
          <div className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-7 sm:p-8 flex flex-col justify-between shadow-xs text-left">
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#7E778B]">
                  Starter Plan
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-[#28252D]">$0</span>
                  <span className="text-xs text-[#7E778B]">/ free forever</span>
                </div>
                <p className="text-xs text-[#7E778B] leading-relaxed">
                  Essential deterministic audit and baseline formatting for active job seekers.
                </p>
              </div>

              <div className="border-t border-[#F3F4F6] pt-5 space-y-3 text-xs">
                <div className="font-semibold text-[#28252D]">Includes:</div>
                <ul className="space-y-2.5">
                  <li className="flex items-center gap-2 text-[#374151]">
                    <Check size={14} className="text-[#16A34A] shrink-0" />
                    <span>28-Point Deterministic ATS Audit</span>
                  </li>
                  <li className="flex items-center gap-2 text-[#374151]">
                    <Check size={14} className="text-[#16A34A] shrink-0" />
                    <span>Single-Page Executive Resume Builder</span>
                  </li>
                  <li className="flex items-center gap-2 text-[#374151]">
                    <Check size={14} className="text-[#16A34A] shrink-0" />
                    <span>Standard PDF Export with OCR Guarantees</span>
                  </li>
                  <li className="flex items-center gap-2 text-[#374151]">
                    <Check size={14} className="text-[#16A34A] shrink-0" />
                    <span>Basic Section &amp; Skill Keyword Scores</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-8">
              <Link
                href="/resume-ai"
                className="w-full py-3 rounded-md border border-[#E6E1EC] hover:border-[#D1D5DB] bg-[#FFFFFF] hover:bg-[#F9FAFB] text-[#374151] text-xs font-semibold inline-flex items-center justify-center gap-2 no-underline transition-colors"
              >
                <span>Audit Resume Free</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Pro Card */}
          <div className="rounded-xl border-2 border-[#5F4A8B] bg-[#FFFFFF] p-7 sm:p-8 flex flex-col justify-between shadow-md relative text-left">
            <div className="absolute -top-3 right-6 bg-[#5F4A8B] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
              Full Platform
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#28252D]">
                  Hirevix. Pro
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-[#28252D]">$19</span>
                  <span className="text-xs text-[#7E778B]">/ month</span>
                </div>
                <p className="text-xs text-[#7E778B] leading-relaxed">
                  The complete career toolkit with evidence-grounded rewrites and recruiter rehearsals.
                </p>
              </div>

              <div className="border-t border-[#F3F4F6] pt-5 space-y-3 text-xs">
                <div className="font-semibold text-[#28252D]">Everything in Starter, plus:</div>
                <ul className="space-y-2.5">
                  <li className="flex items-center gap-2 text-[#374151]">
                    <Check size={14} className="text-[#16A34A] shrink-0" />
                    <span>Unlimited 28-Point ATS Scans</span>
                  </li>
                  <li className="flex items-center gap-2 text-[#374151]">
                    <Check size={14} className="text-[#16A34A] shrink-0" />
                    <span>Evidence-Grounded STAR Bullet Rewrites</span>
                  </li>
                  <li className="flex items-center gap-2 text-[#374151]">
                    <Check size={14} className="text-[#16A34A] shrink-0" />
                    <span>1:1 Job Description Semantic Tailoring</span>
                  </li>
                  <li className="flex items-center gap-2 text-[#374151]">
                    <Check size={14} className="text-[#16A34A] shrink-0" />
                    <span>15 Adaptive AI Interview Arenas (Speech &amp; Code)</span>
                  </li>
                  <li className="flex items-center gap-2 text-[#374151]">
                    <Check size={14} className="text-[#16A34A] shrink-0" />
                    <span>Career Radar Trajectory &amp; Skill Delta Mapping</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-8">
              <Link
                href="/pricing"
                className="w-full py-3 rounded-md bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 no-underline transition-colors shadow-xs"
              >
                <span>Unlock Pro Access</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>

        {/* Link to Full Pricing */}
        <div className="text-center mt-12">
          <Link
            href="/pricing"
            className="text-xs font-medium text-[#7E778B] hover:text-[#28252D] inline-flex items-center gap-1.5 no-underline group"
          >
            <span>Compare all features, team plans, and billing options</span>
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
